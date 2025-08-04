# backend/app/models.py
from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from .database import Base

class User(Base):
    __tablename__ = "users"

    id              = Column(Integer, primary_key=True, index=True)
    email           = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    full_name       = Column(String, nullable=True)
    is_active       = Column(Integer, default=1)      # 1 = active, 0 = disabled
    role            = Column(String, default="student")  # or "staff"

class Course(Base):
    __tablename__ = "courses"

    id          = Column(Integer, primary_key=True, index=True)
    title       = Column(String, nullable=False)
    description = Column(Text)

    lessons = relationship("Lesson", back_populates="course")

class Lesson(Base):
    __tablename__ = "lessons"

    id               = Column(Integer, primary_key=True, index=True)
    course_id        = Column(Integer, ForeignKey("courses.id"), nullable=False)
    title            = Column(String, nullable=False)
    content_url      = Column(String)             # e.g. PDF or video link
    release_datetime = Column(DateTime, nullable=False)

    course = relationship("Course", back_populates="lessons")

class Attendance(Base):
    __tablename__ = "attendance"

    id         = Column(Integer, primary_key=True, index=True)
    lesson_id  = Column(Integer, ForeignKey("lessons.id"), nullable=False)
    user_id    = Column(Integer, ForeignKey("users.id"), nullable=False)
    status     = Column(String, nullable=False, default="present")  # present|absent|late
    timestamp  = Column(DateTime, default=datetime.utcnow)

    lesson = relationship("Lesson")
    user   = relationship("User")