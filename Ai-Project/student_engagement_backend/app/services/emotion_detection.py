from deepface import DeepFace

def detect_emotion():
    try:
        analysis = DeepFace.analyze(img_path=0, actions=['emotion'], enforce_detection=False)
        return analysis[0]['dominant_emotion']
    except Exception:
        return "unknown"