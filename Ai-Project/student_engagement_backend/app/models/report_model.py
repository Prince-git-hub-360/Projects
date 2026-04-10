import pandas as pd
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter

def generate_report(student_names, session_data):
    """
    Generates a PDF report for the students in the session.
    session_data: list of dicts { 'time': str, 'emotion': str, 'score': int, 'faces': int }
    """
    report_path = f"engagement_report_{int(pd.Timestamp.now().timestamp())}.pdf"
    c = canvas.Canvas(report_path)
    
    # Title
    c.setFont("Helvetica-Bold", 16)
    c.drawString(100, 800, "Student Engagement Session Report")
    
    # Names
    c.setFont("Helvetica", 12)
    c.drawString(100, 770, f"Students: {', '.join(student_names)}")
    c.drawString(100, 750, f"Date: {pd.Timestamp.now().strftime('%Y-%m-%d %H:%M:%S')}")
    
    # Table Header
    c.setFont("Helvetica-Bold", 10)
    c.drawString(100, 710, "Time (s)")
    c.drawString(180, 710, "Emotion")
    c.drawString(280, 710, "Score (1-10)")
    c.drawString(380, 710, "Faces Detected")
    
    # Data Rows
    c.setFont("Helvetica", 9)
    y = 690
    for i, entry in enumerate(session_data):
        c.drawString(100, y, f"{i*5}")
        c.drawString(180, y, entry['emotion'])
        c.drawString(280, y, str(entry['score']))
        c.drawString(380, y, str(entry['faces']))
        y -= 20
        if y < 50: # Page break logic simplified
            c.showPage()
            y = 750

    # Summary
    if session_data:
        avg_score = sum(e['score'] for e in session_data) / len(session_data)
        c.setFont("Helvetica-Bold", 12)
        c.drawString(100, y - 30, f"Average Engagement Score: {avg_score:.2f} / 10")

    c.save()
    return report_path

from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base

class Report(Base):
    __tablename__ = "reports"

    id = Column(Integer, primary_key=True, index=True)
    student_name = Column(String)
    engagement_score = Column(Integer)
    emotion = Column(String)
    user_id = Column(Integer, ForeignKey("users.id"))

    user = relationship("User")