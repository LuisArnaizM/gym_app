from sqlalchemy.orm import Session
from app import models, schemas
from app.models import Service
from app.schemas import ServiceCreate
from sqlalchemy.orm.exc import NoResultFound
from decouple import config

GYM_OPENING_HOUR = config("GYM_OPENING_HOUR", cast=int, default=8)
GYM_CLOSING_HOUR = config("GYM_CLOSING_HOUR", cast=int, default=22)

def get_services(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Service).offset(skip).limit(limit).all()

def create_service(db: Session, service: schemas.ServiceCreate):
    db_service = models.Service(**service.dict())
    db.add(db_service)
    db.commit()
    db.refresh(db_service)
    return db_service

def get_service_by_id(db: Session, id: int):
    return db.query(Service).filter(Service.id == id).first()

def update_service(db: Session, id: int, service_update: ServiceCreate):
    service = db.query(Service).filter(Service.id == id).first()
    if not service:
        raise NoResultFound
    for key, value in service_update.dict(exclude_unset=True).items():
        setattr(service, key, value)
    db.commit()
    db.refresh(service)
    return service

def delete_service(db: Session, id: int):
    service = db.query(Service).filter(Service.id == id).first()
    if not service:
        return False
    db.delete(service)
    db.commit()
    return True
from datetime import datetime, timedelta

def calculate_remaining_capacity(db: Session, service_id: int, date: datetime):
    # Obtener el servicio
    service = db.query(models.Service).filter(models.Service.id == service_id).first()
    if not service:
        raise ValueError("Service not found")

    # Obtener el horario del servicio
    day_of_week = date.isoweekday()
    timetable = db.query(models.Timetable).filter(
        models.Timetable.service_id == service_id,
        models.Timetable.day_of_week == day_of_week
    ).first()
    if not timetable:
        raise ValueError("No timetable defined for this service on the given day")

    start_time = datetime.strptime(timetable.start_time, "%H:%M").time()
    end_time = datetime.strptime(timetable.end_time, "%H:%M").time()

    # Obtener todas las reservas para las citas del servicio en la fecha especificada
    appointments = db.query(models.Appointment).filter(
        models.Appointment.service_id == service_id,
        models.Appointment.start >= datetime.combine(date, start_time),
        models.Appointment.start < datetime.combine(date, end_time)
    ).all()

    # Crear un diccionario para almacenar la capacidad restante por franja horaria
    remaining_capacity = {}

    # Iterar por cada franja horaria del día
    current_time = datetime.combine(date, start_time)
    closing_time = datetime.combine(date, end_time)

    while current_time < closing_time:
        slot_end = current_time + timedelta(hours=service.duration_hours)

        # Calcular el número total de asistentes en esta franja horaria
        total_attendees = 0
        for appointment in appointments:
            appointment_end = appointment.start + timedelta(hours=service.duration_hours)
            if not (slot_end <= appointment.start or current_time >= appointment_end):
                bookings = db.query(models.Booking).filter(
                    models.Booking.appointment_id == appointment.id
                ).all()
                total_attendees += sum(booking.num_attendees for booking in bookings)

        # Calcular la capacidad restante
        remaining_capacity[current_time.strftime("%H:%M")] = max(0, service.capacity - total_attendees)

        # Avanzar a la siguiente franja horaria
        current_time = slot_end

    return remaining_capacity