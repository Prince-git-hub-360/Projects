from pydantic import BaseModel

class SignupRequest(BaseModel):
    username: str
    email: str
    phone_number: str
    password: str
    role: str

class LoginRequest(BaseModel):
    email: str
    password: str