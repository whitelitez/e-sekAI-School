from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional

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
    title: str
    content_url: str
    release_datetime: datetime

    class Config:
        from_attributes = True

class CourseCreate(BaseModel):
    title: str
    description: str | None = None

class CourseOut(BaseModel):
    id: int
    title: str
    description: str | None
    lessons: list[LessonOut] = []

    class Config:
        from_attributes = True    