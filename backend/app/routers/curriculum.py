# backend/app/routers/curriculum.py
from fastapi import APIRouter, Depends, HTTPException, Path, status
from sqlalchemy.orm import Session
from datetime import datetime
from typing import List

from app import models, schemas
from app.dependencies import get_db, get_current_user

router = APIRouter()

# --- Create ---
@router.post("/courses", response_model=schemas.CourseOut)
def create_course(
    course_in: schemas.CourseCreate,
    db: Session = Depends(get_db),
    user = Depends(get_current_user),
):
    if user.role != "staff":
        raise HTTPException(status.HTTP_403_FORBIDDEN, detail="Only staff may create courses")
    new = models.Course(**course_in.dict())
    db.add(new)
    db.commit()
    db.refresh(new)
    return new

@router.post("/lessons", response_model=schemas.LessonOut)
def create_lesson(
    lesson_in: schemas.LessonCreate,
    db: Session = Depends(get_db),
    user = Depends(get_current_user),
):
    if user.role != "staff":
        raise HTTPException(status.HTTP_403_FORBIDDEN, detail="Only staff may create lessons")
    new = models.Lesson(**lesson_in.dict())
    db.add(new)
    db.commit()
    db.refresh(new)
    return new

# --- List all ---
@router.get("/courses", response_model=List[schemas.CourseOut])
def list_courses(
    db: Session = Depends(get_db),
    user = Depends(get_current_user),
):
    return db.query(models.Course).all()

@router.get("/my-lessons", response_model=List[schemas.LessonOut])
def read_available_lessons(
    db: Session = Depends(get_db),
    user = Depends(get_current_user),
):
    now = datetime.utcnow()
    return (
        db.query(models.Lesson)
          .filter(models.Lesson.release_datetime <= now)
          .order_by(models.Lesson.release_datetime)
          .all()
    )

# --- Read single ---
@router.get("/courses/{course_id}", response_model=schemas.CourseOut)
def get_course(
    course_id: int = Path(..., ge=1),
    db: Session = Depends(get_db),
    user = Depends(get_current_user),
):
    course = db.query(models.Course).get(course_id)
    if not course:
        raise HTTPException(status.HTTP_404_NOT_FOUND, detail="Course not found")
    return course

@router.get("/lessons/{lesson_id}", response_model=schemas.LessonOut)
def get_lesson(
    lesson_id: int = Path(..., ge=1),
    db: Session = Depends(get_db),
    user = Depends(get_current_user),
):
    lesson = db.query(models.Lesson).get(lesson_id)
    if not lesson:
        raise HTTPException(status.HTTP_404_NOT_FOUND, detail="Lesson not found")
    return lesson

# --- Update ---
@router.put("/courses/{course_id}", response_model=schemas.CourseOut)
def update_course(
    course_in: schemas.CourseCreate,
    course_id: int = Path(..., ge=1),
    db: Session = Depends(get_db),
    user = Depends(get_current_user),
):
    if user.role != "staff":
        raise HTTPException(status.HTTP_403_FORBIDDEN, detail="Only staff may edit courses")
    course = db.query(models.Course).get(course_id)
    if not course:
        raise HTTPException(status.HTTP_404_NOT_FOUND, detail="Course not found")
    course.title = course_in.title
    course.description = course_in.description
    db.commit()
    db.refresh(course)
    return course

@router.put("/lessons/{lesson_id}", response_model=schemas.LessonOut)
def update_lesson(
    lesson_in: schemas.LessonCreate,
    lesson_id: int = Path(..., ge=1),
    db: Session = Depends(get_db),
    user = Depends(get_current_user),
):
    if user.role != "staff":
        raise HTTPException(status.HTTP_403_FORBIDDEN, detail="Only staff may edit lessons")
    lesson = db.query(models.Lesson).get(lesson_id)
    if not lesson:
        raise HTTPException(status.HTTP_404_NOT_FOUND, detail="Lesson not found")
    lesson.course_id = lesson_in.course_id
    lesson.title = lesson_in.title
    lesson.content_url = lesson_in.content_url
    lesson.release_datetime = lesson_in.release_datetime
    db.commit()
    db.refresh(lesson)
    return lesson