from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import task, analyze, capture, report
from app.database import Base, engine

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Student Engagement Backend",
    description="APIs for analysis, face detection, emotion detection, and reports",
    version="1.0.0"
)

# Enable CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify the actual frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers (auth removed)
app.include_router(task.router)
app.include_router(analyze.router)
app.include_router(capture.router)
app.include_router(report.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to Student Engagement API", "docs": "/docs"}