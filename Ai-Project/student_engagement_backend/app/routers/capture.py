from fastapi import APIRouter
import cv2

router = APIRouter(prefix="/capture", tags=["Capture"])

@router.get("/")
def capture_frame():
    cap = cv2.VideoCapture(0)
    ret, frame = cap.read()
    cap.release()
    if not ret:
        return {"status": "error", "message": "Unable to capture frame"}
    return {"status": "success", "message": "Frame captured"}