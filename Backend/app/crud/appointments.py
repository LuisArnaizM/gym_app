from sqlalchemy.orm import Session
from app import models, schemas
from app.models import Appointment, Service
from datetime import timedelta, datetime

def get_appointment_by_id(db: Session,id: int):
    return db.query(models.Appointment).filter(models.Appointment.id == id).first()

def get_all_appointments(db: Session):
    return db.query(models.Appointment).all()

def create_appointment(db: Session, service_id: int, start: datetime):
    # Verificar que el horario coincide con un Timetable
    day_of_week = start.weekday() + 1  # 1 = Lunes, 7 = Domingo
    start_time = start.strftime("%H:%M")

    timetable = db.query(models.Timetable).filter(
        models.Timetable.service_id == service_id,
        models.Timetable.day_of_week == day_of_week,
        models.Timetable.start_time == start_time
    ).first()

    if not timetable:
        raise ValueError("The selected time slot does not match any timetable")

    # Crear el appointment
    end = start + timedelta(hours=db.query(models.Service).filter(models.Service.id == service_id).first().duration_hours)
    appointment = models.Appointment(
        service_id=service_id,
        start=start,
        end=end
    )
    db.add(appointment)
    db.commit()
    db.refresh(appointment)
    return appointment
    
def update_appointment(db: Session, id: int, appointment_update: schemas.AppointmentUpdate):
    db_appointment = get_appointment_by_id(db, id)
    if not db_appointment:
        return None
    if appointment_update.start:
        db_appointment.start = appointment_update.start
    if appointment_update.end:
        db_appointment.end = appointment_update.end
    db.commit()
    db.refresh(db_appointment)
    return db_appointment

def delete_appointment(db: Session, id: int):
    db_appointment = get_appointment_by_id(db, id)
    if not db_appointment:
        return False
    db.delete(db_appointment)
    db.commit()
    return True
def is_time_slot_available(db: Session, service_id: int, start: datetime):
    # Obtener la duración del servicio
    service = db.query(Service).filter(Service.id == service_id).first()
    if not service:
        raise ValueError("Service not found")

    # Calcular el final del appointment
    end = start + timedelta(hours=service.duration_hours)

    # Verificar si hay solapamientos
    overlapping_appointments = db.query(Appointment).filter(
        Appointment.service_id == service_id,
        Appointment.start < end,  # Empieza antes de que termine el nuevo appointment
        (Appointment.start + timedelta(hours=service.duration_hours)) > start  # Termina después de que empiece el nuevo appointment
    ).first()

    return overlapping_appointments is None

def create_appointment(db: Session, service_id: int, start: datetime):
    # Verificar disponibilidad
    if not is_time_slot_available(db, service_id, start):
        raise ValueError("The selected time slot is not available")

    # Crear el appointment
    appointment = Appointment(
        service_id=service_id,
        start=start,
    )
    db.add(appointment)
    db.commit()
    db.refresh(appointment)
    return appointment

def update_appointment(db: Session, appointment_id: int, new_start: datetime):
    # Obtener el appointment existente
    appointment = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    if not appointment:
        raise ValueError("Appointment not found")

    # Verificar disponibilidad para la nueva franja horaria
    if not is_time_slot_available(db, appointment.service_id, new_start):
        raise ValueError("The selected time slot is not available")

    # Actualizar el appointment
    appointment.start = new_start
    db.commit()
    db.refresh(appointment)
    return appointment