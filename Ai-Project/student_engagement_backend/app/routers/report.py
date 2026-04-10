from fastapi import APIRouter, Depends, Body
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.report_model import Report, generate_report
from typing import List, Dict
import os

router = APIRouter(prefix="/report", tags=["Report"])

@router.post("/generate")
def create_session_report(
    student_names: List[str] = Body(...),
    session_data: List[Dict] = Body(...)
):
    """
    Takes session data and names, generates a PDF, and returns the file.
    """
    report_path = generate_report(student_names, session_data)
    return FileResponse(
        path=report_path, 
        filename=os.path.basename(report_path),
        media_type='application/pdf'
    )

@router.post("/")
def create_report(student_name: str, engagement_score: int, emotion: str, db: Session = Depends(get_db)):
    # Assign to a dummy user ID or leave null if model allows
    report = Report(
        student_name=student_name, 
        engagement_score=engagement_score, 
        emotion=emotion, 
        user_id=1  # Default to first user if exists, or just a placeholder
    )
    db.add(report)
    db.commit()
    db.refresh(report)
    return {"status": "success", "report_id": report.id}

@router.get("/")
def get_reports(db: Session = Depends(get_db)):
    reports = db.query(Report).all()
    return reports