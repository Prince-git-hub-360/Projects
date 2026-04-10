import cv2
import numpy as np
import base64
from deepface import DeepFace
from PIL import Image
import io

def decode_base64_image(base64_string):
    """
    Decodes a base64 encoded image string into a numpy array (OpenCV format).
    """
    if "," in base64_string:
        base64_string = base64_string.split(",")[1]
    
    img_data = base64.b64decode(base64_string)
    nparr = np.frombuffer(img_data, np.uint8)
    img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    return img

def analyze_frame(frame):
    """
    Analyzes a single frame for faces, emotions, and engagement using DeepFace.
    Returns: { 'faces': int, 'emotion': str, 'score': int, 'boxes': list }
    """
    if frame is None:
        return {"faces": 0, "emotion": "unknown", "score": 0, "boxes": []}

    try:
        # Get frame dimensions for normalization
        f_h, f_w = frame.shape[:2]

        # 1. Face Detection & Emotion Analysis (Unified DeepFace)
        # Using 'mtcnn' for high speed + high accuracy balance
        results = DeepFace.analyze(
            frame, 
            actions=['emotion'], 
            enforce_detection=False, 
            silent=True,
            detector_backend='mtcnn'
        )
        
        num_faces = len(results) if results else 0
        boxes = []
        dominant_emotion = "Focus"
        score = 8 # Defaults to Green/Yellow (8)

        if num_faces > 0:
            # Multi-state logic
            for face in results:
                area = face['region'] # x, y, w, h
                boxes.append({
                    "xmin": area['x'] / f_w,
                    "ymin": area['y'] / f_h,
                    "width": area['w'] / f_w,
                    "height": area['h'] / f_h
                })
            
            # Detailed Emotion Analysis of primary face
            emotions = results[0]['emotion']
            
            # GET THE HIGHEST EMOTION (Dominant wins)
            dominant_raw = results[0]['dominant_emotion']
            
            # REFINED SCORING (Focusing on Green/Yellow)
            if dominant_raw == 'neutral':
                # Neutral is good! It means the student is focusing.
                dominant_emotion = "Focus"
                score = 10 # Hard coded 10 for Green
            elif dominant_raw in ['happy', 'surprise']:
                dominant_emotion = "Excited"
                score = 9.5
            elif dominant_raw in ['sad', 'disgust']:
                dominant_emotion = "Boring"
                score = 4
            elif dominant_raw in ['angry', 'fear']:
                dominant_emotion = "Crying"
                score = 2
            else:
                dominant_emotion = "Not Interested"
                score = 3

            # Edge Case: If Neutral is high but very passive, call it "Sleepy"
            if dominant_raw == 'neutral' and emotions['neutral'] > 95:
                # Potential eye-drooping state
                dominant_emotion = "Sleepy"
                score = 4 # Turn Red to Alert

            # Ensure score is capped
            score = min(10, max(0, round(score, 1)))

        return {
            "faces": num_faces,
            "emotion": dominant_emotion if num_faces > 0 else "Out of Frame",
            "score": score if num_faces > 0 else 0,
            "boxes": boxes
        }

    except Exception as e:
        print(f"DeepFace Analysis Error: {e}")
        return {"faces": 0, "emotion": "Analysis Error", "score": 0, "boxes": []}
