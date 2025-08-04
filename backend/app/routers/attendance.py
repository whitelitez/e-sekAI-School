# backend/app/routers/attendance.py
from fastapi import APIRouter, Depends, HTTPException, Path, status
from sqlalchemy.orm import Session
from datetime import datetime
from typing import List

from app import models, schemas
from app.dependencies import get_db, get_current_user

router = APIRouter()

@router.post(
    "/lesson/{lesson_id}",
    response_model=List[schemas.AttendanceOut],
    summary="Staff: mark attendance for a lesson",
)
def mark_attendance(
    bulk: schemas.AttendanceBulk,
    lesson_id: int = Path(..., ge=1),
    db: Session = Depends(get_db),
    user=Depends(get_current_user),
):
    if user.role != "staff":
        raise HTTPException(status.HTTP_403_FORBIDDEN, detail="Only staff may mark attendance")
    lesson = db.query(models.Lesson).get(lesson_id)
    if not lesson:
        raise HTTPException(status.HTTP_404_NOT_FOUND, detail="Lesson not found")
    records: List[models.Attendance] = []
    for rec in bulk.records:
        obj = (
            db.query(models.Attendance)
              .filter_by(lesson_id=lesson_id, user_id=rec.user_id)
              .first()
            or models.Attendance(lesson_id=lesson_id, user_id=rec.user_id)
        )
        obj.status = rec.status
        obj.timestamp = datetime.utcnow()
        db.add(obj)
        records.append(obj)
    db.commit()
    return records

@router.get(
    "/lesson/{lesson_id}",
    response_model=List[schemas.AttendanceOut],
    summary="Staff: get attendance for a lesson",
)
def get_lesson_attendance(
    lesson_id: int = Path(..., ge=1),
    db: Session = Depends(get_db),
    user=Depends(get_current_user),
):
    if user.role != "staff":
        raise HTTPException(status.HTTP_403_FORBIDDEN, detail="Only staff may view attendance")
    return db.query(models.Attendance).filter_by(lesson_id=lesson_id).all()

@router.post(
    "/checkin/{lesson_id}",
    response_model=schemas.AttendanceOut,
    summary="Student: check in for a lesson",
)
def student_checkin(
    lesson_id: int = Path(..., ge=1),
    db: Session = Depends(get_db),
    user=Depends(get_current_user),
):
    if user.role != "student":
        raise HTTPException(status.HTTP_403_FORBIDDEN, detail="Only students may check in")

    lesson = db.query(models.Lesson).get(lesson_id)
    now = datetime.utcnow()
    if not lesson or lesson.release_datetime > now:
        raise HTTPException(status.HTTP_400_BAD_REQUEST, detail="Lesson not available for check-in")

    att = (
        db.query(models.Attendance)
          .filter_by(lesson_id=lesson_id, user_id=user.id)
          .first()
        or models.Attendance(lesson_id=lesson_id, user_id=user.id)
    )
    att.status = "pending"
    att.timestamp = now
    db.add(att)
    db.commit()
    db.refresh(att)
    return att

@router.get(
    "/mine",
    response_model=List[schemas.AttendanceOut],
    summary="Student: get your attendance history",
)
def get_my_attendance(
    db: Session = Depends(get_db),
    user=Depends(get_current_user),
):
    return db.query(models.Attendance).filter_by(user_id=user.id).all()