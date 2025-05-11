from sqlalchemy.orm import Session
from app import models, schemas
from sqlalchemy import and_
from datetime import datetime, timedelta
from decouple import config

GYM_OPENING_HOUR = config("GYM_OPENING_HOUR", cast=int, default=8)
GYM_CLOSING_HOUR = config("GYM_CLOSING_HOUR", cast=int, default=22)

def create_timetable(db: Session, timetable: schemas.TimetableCreate):
    # Obtener la duración del servicio asociado
    service = db.query(models.Service).filter(models.Service.id == timetable.service_id).first()
    if not service:
        raise ValueError("Service not found")

    # Calcular el end_time del nuevo horario
    new_start_time = datetime.strptime(timetable.start_time, "%H:%M").time()
    new_end_time = (datetime.combine(datetime.today(), new_start_time) + timedelta(hours=service.duration_hours)).time()


    # Validar que el horario esté dentro del rango permitido
    if new_start_time.hour < GYM_OPENING_HOUR or new_end_time.hour > GYM_CLOSING_HOUR:
        raise ValueError(f"Timetable must be within gym hours ({GYM_OPENING_HOUR}:00 - {GYM_CLOSING_HOUR}:00)")

    # Verificar si hay solapamientos con horarios existentes
    overlapping_timetable = db.query(models.Timetable).join(models.Service).filter(
        models.Timetable.day_of_week == timetable.day_of_week,
        and_(
            models.Timetable.start_time < new_end_time.strftime("%H:%M"),
            (datetime.strptime(models.Timetable.start_time, "%H:%M") + timedelta(hours=models.Service.duration_hours)).time() > new_start_time
        )
    ).first()

    if overlapping_timetable:
        raise ValueError("The new timetable overlaps with an existing timetable")

    # Crear el nuevo horario
    db_timetable = models.Timetable(
        service_id=timetable.service_id,
        day_of_week=timetable.day_of_week,
        start_time=timetable.start_time,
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