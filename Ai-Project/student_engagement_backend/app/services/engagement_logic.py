from app.services import face_detection, emotion_detection

def calculate_engagement():
    faces = face_detection.detect_faces()
    emotion = emotion_detection.detect_emotion()
    
    if faces == 0:
        return 0  # No student detected
    
    # Simple logic: attentive if face detected + positive emotion
    if emotion in ["happy", "neutral"]:
        return 80
    elif emotion in ["sad", "angry", "disgust"]:
        return 40
    else:
        return 20