import { useEffect, useRef, useCallback } from 'react';

export const useFaceDetection = (webcamRef, canvasRef, onFrameUpdate, currentEmotion = "Focus", currentScore = 10) => {
  const faceDetectionRef = useRef(null);
  const requestIdRef = useRef(null);
  
  // Use refs to avoid stale closures in the FaceDetection callback
  const emotionRef = useRef(currentEmotion);
  const scoreRef = useRef(currentScore);

  // Sync refs with props
  useEffect(() => {
    emotionRef.current = currentEmotion;
    scoreRef.current = currentScore;
  }, [currentEmotion, currentScore]);

  const initDetection = useCallback(async () => {
    try {
      const FaceDetectionConstructor = window.FaceDetection;
      
      if (!FaceDetectionConstructor) return;

      const faceDetection = new FaceDetectionConstructor({
        locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/face_detection/${file}`,
      });

      faceDetection.setOptions({
        model: 'short',
        minDetectionConfidence: 0.5,
      });

      faceDetection.onResults((results) => {
        try {
          if (!canvasRef.current || !webcamRef.current) return;
          
          const canvas = canvasRef.current;
          const ctx = canvas.getContext('2d');
          const video = webcamRef.current.video;
          
          if (video && video.readyState === 4) {
            if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
              canvas.width = video.videoWidth;
              canvas.height = video.videoHeight;
            }

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            if (results.detections) {
              onFrameUpdate && onFrameUpdate(results.detections.length);

              results.detections.forEach((detection) => {
                const bbox = detection.boundingBox;
                const x = bbox.xCenter * canvas.width - (bbox.width * canvas.width) / 2;
                const y = bbox.yCenter * canvas.height - (bbox.height * canvas.height) / 2;
                const w = bbox.width * canvas.width;
                const h = bbox.height * canvas.height;

                // COLOR LOGIC BASED ON SCORE (Using Refs)
                let color = '#ef4444'; // Default Red
                if (scoreRef.current >= 8) color = '#10b981'; // Green
                else if (scoreRef.current >= 5) color = '#fbbf24'; // Yellow

                // Draw Rect
                ctx.strokeStyle = color;
                ctx.lineWidth = 4;
                ctx.lineJoin = "round";
                ctx.strokeRect(x, y, w, h);

                // Draw Label Above (Using Refs)
                ctx.fillStyle = color;
                ctx.font = "bold 18px Outfit, sans-serif";
                
                // Shadow for text readability
                ctx.shadowBlur = 4;
                ctx.shadowColor = "rgba(0,0,0,0.5)";
                ctx.fillText(`${emotionRef.current} [Score: ${scoreRef.current}/10]`, x, y - 12);
                ctx.shadowBlur = 0; // Reset
              });
            }
          }
        } catch (e) {
          console.error("Frame draw error:", e);
        }
      });

      faceDetectionRef.current = faceDetection;
    } catch (e) {
      console.error("MediaPipe initialization error:", e);
    }
  }, [webcamRef, canvasRef, onFrameUpdate]);

  useEffect(() => {
    initDetection();

    const processLoop = async () => {
      if (webcamRef.current && webcamRef.current.video && faceDetectionRef.current) {
        const video = webcamRef.current.video;
        if (video.readyState === 4) {
          await faceDetectionRef.current.send({ image: video });
        }
      }
      requestIdRef.current = requestAnimationFrame(processLoop);
    };

    requestIdRef.current = requestAnimationFrame(processLoop);

    return () => {
      if (requestIdRef.current) cancelAnimationFrame(requestIdRef.current);
      if (faceDetectionRef.current) faceDetectionRef.current.close();
    };
  }, [initDetection, webcamRef]);

  return faceDetectionRef.current;
};
