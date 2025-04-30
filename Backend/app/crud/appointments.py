from sqlalchemy.orm import Session
from app import models, schemas

def get_appointment_by_id(db: Session, appointment_id: int):
    return db.query(models.Appointment).filter(models.Appointment.id == appointment_id).first()

def get_all_appointments(db: Session):
    return db.query(models.Appointment).all()

def create_appointment(db: Session, appointment: schemas.AppointmentCreate):
    db_appointment = models.Appointment(
        service_id=appointment.service_id,
        start=appointment.start,
        end=appointment.end,
    )
    db.add(db_appointment)
    db.commit()
    db.refresh(db_appointment)
    return db_appointment

def update_appointment(db: Session, appointment_id: int, appointment_update: schemas.AppointmentUpdate):
    db_appointment = get_appointment_by_id(db, appointment_id)
    if not db_appointment:
        return None
    if appointment_update.start:
        db_appointment.start = appointment_update.start
    if appointment_update.end:
        db_appointment.end = appointment_update.end
    db.commit()
    db.refresh(db_appointment)
    return db_appointment

def delete_appointment(db: Session, appointment_id: int):
    db_appointment = get_appointment_by_id(db, appointment_id)
    if not db_appointment:
        return False
    db.delete(db_appointment)
    db.commit()
    return True