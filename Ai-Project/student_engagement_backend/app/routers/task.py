from fastapi import APIRouter

router = APIRouter(prefix="/task", tags=["Task"])

@router.post("/")
def create_task(task_name: str, username: str = "Anonymous"):
    return {
        "status": "success",
        "message": f"Task '{task_name}' created by {username}",
        "role": "guest"
    }