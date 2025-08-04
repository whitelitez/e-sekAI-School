# backend/app/schemas.py
from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional, Literal, List

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    full_name: Optional[str] = None

class UserOut(BaseModel):
    id: int
    email: EmailStr
    full_name: Optional[str] = None
    is_active: int
    role: str

    class Config:
        orm_mode = True

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"

class LessonCreate(BaseModel):
    course_id: int
    title: str
    content_url: str
    release_datetime: datetime

class LessonOut(BaseModel):
    id: int
    course_id: int
    title: str
    content_url: str
    release_datetime: datetime

    class Config:
        from_attributes = True

class CourseCreate(BaseModel):
    title: str
    description: Optional[str] = None

class CourseOut(BaseModel):
    id: int
    title: str
    description: Optional[str]
    lessons: List[LessonOut] = []

    class Config:
        from_attributes = True

class AttendanceRecord(BaseModel):
    user_id: int
    status: Literal["pending","present", "absent", "late"]

class AttendanceBulk(BaseModel):
    records: List[AttendanceRecord]

class AttendanceOut(BaseModel):
    id: int
    lesson_id: int
    user_id: int
    status: str
    timestamp: datetime

    class Config:
        orm_mode = True