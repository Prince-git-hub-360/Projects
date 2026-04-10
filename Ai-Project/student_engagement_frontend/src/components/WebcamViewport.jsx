import React, { useRef, useEffect, useState } from 'react';
import Webcam from 'react-webcam';
import { Camera, AlertCircle, Info } from 'lucide-react';
import { useSession } from '../context/SessionContext';
import { useFaceDetection } from '../hooks/useFaceDetection';

const WebcamViewport = () => {
  const { isSessionActive, updateAnalysis, stats } = useSession();
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);
  const [cameraError, setCameraError] = useState(null);

  // Initialize real-time face tracking with score-based color logic
  useFaceDetection(webcamRef, canvasRef, null, stats.emotion, stats.score);

  // Handle periodic backend analysis
  useEffect(() => {
    let interval;
    if (isSessionActive && !cameraError) {
      interval = setInterval(() => {
        if (webcamRef.current) {
          const imageSrc = webcamRef.current.getScreenshot();
          if (imageSrc) updateAnalysis(imageSrc);
        }
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isSessionActive, cameraError, updateAnalysis]);

  const handleCameraError = (err) => {
    console.error("Webcam Error:", err);
    setCameraError(err.toString());
  };

  return (
    <div className="viewport-container card">
      <div className="viewport-header">
        <h2 className="section-title"><Camera size={20} /> AI Analysis Feed</h2>
        {isSessionActive && !cameraError && (
          <div className="live-indicator">
            <span className="dot"></span> LIVE
          </div>
        )}
      </div>

      <div className="monitor-glass">
        {!isSessionActive ? (
          <div className="monitor-placeholder">
            <Camera size={48} className="icon-muted" />
            <h3>Camera Standby</h3>
            <p>Ready to initialize neural tracking</p>
          </div>
        ) : cameraError ? (
          <div className="monitor-placeholder error">
            <AlertCircle size={48} color="#ef4444" />
            <h3>Camera Failure</h3>
            <p>{cameraError}</p>
            <button onClick={() => window.location.reload()} className="btn-retry">
              Resolve & Refresh
            </button>
          </div>
        ) : (
          <div className="webcam-wrapper">
            <Webcam
              audio={false}
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              onUserMediaError={handleCameraError}
              videoConstraints={{
                facingMode: "user",
                width: { ideal: 1280 },
                height: { ideal: 720 }
              }}
              className="webcam-feed"
            />
            <canvas ref={canvasRef} className="overlay-canvas" />
            
            <div className="viewport-overlay-info">
              <Info size={14} />
              <span>MediaPipe Real-time Tracking Active</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WebcamViewport;
