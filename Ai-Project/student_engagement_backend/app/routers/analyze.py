from fastapi import APIRouter
from pydantic import BaseModel
from app.services import processing_service

router = APIRouter(prefix="/analyze", tags=["Analyze"])

class FrameData(BaseModel):
    image: str  # Base64 string

@router.post("/frame")
def analyze_frame_endpoint(data: FrameData):
    frame = processing_service.decode_base64_image(data.image)
    result = processing_service.analyze_frame(frame)
    return result

@router.get("/face")
def detect_face():
    return {"message": "Use /analyze/frame"}

@router.get("/emotion")
def detect_emotion():
    return {"message": "Use /analyze/frame"}

@router.get("/engagement")
def calculate_engagement():
    return {"message": "Use /analyze/frame"}