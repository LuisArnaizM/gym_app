from sqlalchemy.orm import Session
from app import models, schemas
import json
from sqlalchemy.orm import Session
from app.models import Booking, Appointment, Service, Timetable
from app.schemas import BookingCreate, BookingUpdate
from sqlalchemy.orm.exc import NoResultFound
from sqlalchemy import func
from fastapi import HTTPException

def get_booking_by_id(db: Session, id: int, user_id: int):
    return db.query(Booking).filter(Booking.id == id, Booking.user_id == user_id).first()

def update_booking(db: Session, id: int, booking_update: BookingUpdate, user_id: int):
    booking = db.query(Booking).filter(Booking.id == id, Booking.user_id == user_id).first()
    if not booking:
        raise NoResultFound
    for key, value in booking_update.dict(exclude_unset=True).items():
        setattr(booking, key, value)
    db.commit()
    db.refresh(booking)
    return booking

def delete_booking(db: Session, id: int, user_id: int):
    booking = db.query(Booking).filter(Booking.id == id, Booking.user_id == user_id).first()
    if not booking:
        return False
    db.delete(booking)
    db.commit()
    return True

def get_user_bookings(db: Session, user_id: int):
    return db.query(models.Booking).filter(models.Booking.user_id == user_id).all()

def is_capacity_available(db: Session, appointment_id: int, num_attendees: int) -> bool:
    # Obtener la cita y el servicio asociado
    appointment = db.query(models.Appointment).filter(models.Appointment.id == appointment_id).first()
    if not appointment:
        raise ValueError("Appointment not found")

    service = db.query(models.Service).filter(models.Service.id == appointment.service_id).first()
    if not service:
        raise ValueError("Service not found")

    # Calcular el número total de asistentes ya reservados para esta cita
    total_attendees = db.query(models.Booking).filter(models.Booking.appointment_id == appointment_id).with_entities(
        func.sum(models.Booking.num_attendees)
    ).scalar() or 0

    # Verificar si la capacidad se excede
    return total_attendees + num_attendees <= service.capacity
from datetime import datetime, timedelta

def create_booking(db: Session, booking: schemas.BookingCreate, user_id: int):
    # Validar que el horario existe
    timetable = db.query(models.Timetable).filter(models.Timetable.id == booking.appointment_id).first()
    if not timetable:
        raise ValueError("Timetable not found")

    # Validar que la hora solicitada está dentro del horario permitido
    start_time = datetime.strptime(timetable.start_time, "%H:%M").time()
    end_time = datetime.strptime(timetable.end_time, "%H:%M").time()
    booking_start_time = booking.start.time()

    if not (start_time <= booking_start_time <= end_time):
        raise ValueError("The booking time is outside the allowed timetable")

    # Crear el Appointment si no existe uno en el mismo horario
    existing_appointment = db.query(models.Appointment).filter(
        models.Appointment.service_id == timetable.service_id,
        models.Appointment.start == booking.start,
        models.Appointment.end == booking.start + timedelta(hours=1)  # Suponiendo duración de 1 hora
    ).first()

    if not existing_appointment:
        new_appointment = models.Appointment(
            service_id=timetable.service_id,
            start=booking.start,
            end=booking.start + timedelta(hours=1)  # Ajustar según la duración del servicio
        )
        db.add(new_appointment)
        db.commit()
        db.refresh(new_appointment)
        appointment_id = new_appointment.id
    else:
        appointment_id = existing_appointment.id

    # Validar la capacidad del servicio
    service = db.query(models.Service).filter(models.Service.id == timetable.service_id).first()
    if not service:
        raise ValueError("Service not found")

    # Calcular asistentes actuales
    total_attendees = db.query(models.Booking).filter(models.Booking.appointment_id == appointment_id).with_entities(
        func.sum(models.Booking.num_attendees)
    ).scalar() or 0

    if total_attendees + booking.num_attendees > service.capacity:
        raise ValueError("The total number of attendees exceeds the service capacity")

    # Crear la reserva
    db_booking = models.Booking(
        appointment_id=appointment_id,
        user_id=user_id,
        num_attendees=booking.num_attendees    
        )
    db.add(db_booking)
    db.commit()
    db.refresh(db_booking)
    return db_booking

def create_booking(db: Session, booking: schemas.BookingCreate, user_id: int):
    # Validar que el horario existe
    timetable = db.query(models.Timetable).filter(models.Timetable.id == booking.appointment_id).first()
    if not timetable:
        raise ValueError("Timetable not found")

    # Validar que el horario solicitado coincide con un horario del Timetable
    booking_day = booking.start.weekday() + 1  # 1 = Lunes, 7 = Domingo
    booking_time = booking.start.strftime("%H:%M")

    if booking_day != timetable.day_of_week or booking_time != timetable.start_time:
        raise ValueError("The booking time does not match the timetable")

    # Calcular el end_time usando la duración del servicio
    service = db.query(models.Service).filter(models.Service.id == timetable.service_id).first()
    if not service:
        raise ValueError("Service not found")

    end_time = booking.start + timedelta(hours=service.duration_hours)

    # Crear el Appointment si no existe uno en el mismo horario
    existing_appointment = db.query(models.Appointment).filter(
        models.Appointment.service_id == timetable.service_id,
        models.Appointment.start == booking.start,
        models.Appointment.end == end_time
    ).first()

    if not existing_appointment:
        new_appointment = models.Appointment(
            service_id=timetable.service_id,
            start=booking.start,
            end=end_time
        )
        db.add(new_appointment)
        db.commit()
        db.refresh(new_appointment)
        appointment_id = new_appointment.id
    else:
        appointment_id = existing_appointment.id

    # Validar la capacidad del servicio
    total_attendees = db.query(models.Booking).filter(models.Booking.appointment_id == appointment_id).with_entities(
        func.sum(models.Booking.num_attendees)
    ).scalar() or 0

    if total_attendees + booking.num_attendees > service.capacity:
        raise ValueError("The total number of attendees exceeds the service capacity")

    # Crear la reserva
    db_booking = models.Booking(
        appointment_id=appointment_id,
        user_id=user_id,
        num_attendees=booking.num_attendees
    )
    db.add(db_booking)
    db.commit()
    db.refresh(db_booking)
    return db_booking

def get_bookings_by_appointment_id(db: Session, appointment_id: int):
    """
    Obtiene todos los bookings asociados a un appointment_id.
    """
    return db.query(models.Booking).filter(models.Booking.appointment_id == appointment_id).all()