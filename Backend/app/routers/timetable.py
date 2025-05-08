from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app import schemas, models
from app.crud.timetable import create_timetable, get_timetables_by_service, update_timetable, delete_timetable
from app.database import SessionLocal
from app.utils.auth import require_role
from app.models import UserRole

router = APIRouter(prefix="/timetables", tags=["timetables"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/", response_model=schemas.Timetable)
def create(
    timetable: schemas.TimetableCreate,
    db: Session = Depends(get_db),
    _: models.User = Depends(require_role(UserRole.ADMIN, UserRole.MANAGER)),
):
    return create_timetable(db, timetable)

@router.get("/service/{service_id}", response_model=list[schemas.Timetable])
def get_by_service(
    service_id: int,
    db: Session = Depends(get_db),
):
    return get_timetables_by_service(db, service_id)

@router.put("/{timetable_id}", response_model=schemas.Timetable)
def update(
    timetable_id: int,
    timetable_update: schemas.TimetableUpdate,
    db: Session = Depends(get_db),
    _: models.User = Depends(require_role(UserRole.ADMIN, UserRole.MANAGER)),
):
    updated_timetable = update_timetable(db, timetable_id, timetable_update)
    if not updated_timetable:
        raise HTTPException(status_code=404, detail="Timetable not found")
    return updated_timetable

@router.delete("/{timetable_id}", response_model=dict)
def delete(
    timetable_id: int,
    db: Session = Depends(get_db),
    _: models.User = Depends(require_role(UserRole.ADMIN, UserRole.MANAGER)),
):
    success = delete_timetable(db, timetable_id)
    if not success:
        raise HTTPException(status_code=404, detail="Timetable not found")
    return {"message": "Timetable deleted successfully"}