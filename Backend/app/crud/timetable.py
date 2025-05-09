from sqlalchemy.orm import Session
from app import models, schemas

def create_timetable(db: Session, timetable: schemas.TimetableCreate):
    db_timetable = models.Timetable(
        service_id=timetable.service_id,
        day_of_week=timetable.day_of_week,
        start_time=timetable.start_time,
        end_time=timetable.end_time,
    )
    db.add(db_timetable)
    db.commit()
    db.refresh(db_timetable)
    return db_timetable

def get_timetables_by_service(db: Session, service_id: int):
    return db.query(models.Timetable).filter(models.Timetable.service_id == service_id).all()

def update_timetable(db: Session, timetable_id: int, timetable_update: schemas.TimetableUpdate):
    db_timetable = db.query(models.Timetable).filter(models.Timetable.id == timetable_id).first()
    if not db_timetable:
        return None
    for key, value in timetable_update.dict(exclude_unset=True).items():
        setattr(db_timetable, key, value)
    db.commit()
    db.refresh(db_timetable)
    return db_timetable

def delete_timetable(db: Session, timetable_id: int):
    db_timetable = db.query(models.Timetable).filter(models.Timetable.id == timetable_id).first()
    if not db_timetable:
        return False
    db.delete(db_timetable)
    db.commit()
    return True