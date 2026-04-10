import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import axios from 'axios';

const SessionContext = createContext();

const API_BASE = "http://127.0.0.1:8000";

export const SessionProvider = ({ children }) => {
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [stats, setStats] = useState({
    engagement: 0,
    emotion: "Awaiting Session...",
    faces: 0,
    score: 0,
    timeMetrics: { Focus: 0, Sleepy: 0, Excited: 0, Boring: 0, Confused: 0, Crying: 0, "Not Interested": 0 }
  });
  const [sessionLog, setSessionLog] = useState([]);
  const [showNameModal, setShowNameModal] = useState(false);
  const [studentNames, setStudentNames] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);
  
  // Use a ref for the log to avoid closure issues and excess re-renders
  const fullLogRef = useRef([]);

  const startSession = useCallback(() => {
    fullLogRef.current = [];
    setSessionLog([]);
    setIsSessionActive(true);
    setStats({ 
      engagement: 0, 
      emotion: "Initializing...", 
      faces: 0,
      score: 0,
      timeMetrics: { Focus: 0, Sleepy: 0, Excited: 0, Boring: 0, Confused: 0, Crying: 0, "Not Interested": 0, "Out of Frame": 0 }
    });
  }, []);

  const stopSession = useCallback(() => {
    setIsSessionActive(false);
    setShowNameModal(true);
  }, []);

  const updateAnalysis = useCallback(async (imageSrc) => {
    if (!isSessionActive) return;
    try {
      const res = await axios.post(`${API_BASE}/analyze/frame`, { image: imageSrc });
      const { faces, emotion, score } = res.data;
      
      const newEntry = { faces, emotion, score, time: new Date().toLocaleTimeString() };
      
      setStats(prev => {
        const updatedMetrics = { ...prev.timeMetrics };
        if (emotion && updatedMetrics) {
          // If key doesn't exist, initialize it
          if (updatedMetrics[emotion] === undefined) {
            updatedMetrics[emotion] = 0;
          }
          updatedMetrics[emotion] += 5; 
        }
        
        return {
          ...prev,
          faces,
          emotion,
          score,
          engagement: score * 10,
          timeMetrics: updatedMetrics
        };
      });
      
      setSessionLog(prev => [newEntry, ...prev].slice(0, 15));
      fullLogRef.current.push(newEntry);
      
    } catch (err) {
      console.error("Analysis API Error:", err);
    }
  }, [isSessionActive]);

  const downloadReport = useCallback(async () => {
    if (!studentNames) return;
    setIsDownloading(true);
    try {
      const names = studentNames.split(",").map(n => n.trim());
      const response = await axios.post(`${API_BASE}/report/generate`, {
        student_names: names,
        session_data: fullLogRef.current
      }, {
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `Session_Report_${Date.now()}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      setShowNameModal(false);
    } catch (err) {
      console.error("Download Error:", err);
    } finally {
      setIsDownloading(false);
    }
  }, [studentNames]);

  return (
    <SessionContext.Provider value={{
      isSessionActive,
      stats,
      sessionLog,
      showNameModal,
      studentNames,
      isDownloading,
      setStudentNames,
      setShowNameModal,
      startSession,
      stopSession,
      updateAnalysis,
      downloadReport
    }}>
      {children}
    </SessionContext.Provider>
  );
};

export const useSession = () => useContext(SessionContext);
