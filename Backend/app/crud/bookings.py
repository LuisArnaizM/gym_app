from sqlalchemy.orm import Session
from app import models, schemas
import json
from sqlalchemy.orm import Session
from app.models import Booking
from app.schemas import BookingCreate, BookingUpdate
from sqlalchemy.orm.exc import NoResultFound

def get_booking_by_id(db: Session, booking_id: int, user_id: int):
    return db.query(Booking).filter(Booking.booking_id == booking_id, Booking.user_id == user_id).first()

def update_booking(db: Session, booking_id: int, booking_update: BookingUpdate, user_id: int):
    booking = db.query(Booking).filter(Booking.booking_id == booking_id, Booking.user_id == user_id).first()
    if not booking:
        raise NoResultFound
    for key, value in booking_update.dict(exclude_unset=True).items():
        setattr(booking, key, value)
    db.commit()
    db.refresh(booking)
    return booking

def delete_booking(db: Session, booking_id: int, user_id: int):
    booking = db.query(Booking).filter(Booking.booking_id == booking_id, Booking.user_id == user_id).first()
    if not booking:
        return False
    db.delete(booking)
    db.commit()
    return True

def get_active_bookings(db: Session, user_id: int):
    return db.query(Booking).filter(Booking.user_id == user_id, Booking.booking_status == "Active").all()

def create_booking(db: Session, booking: schemas.BookingCreate, user_id: int):
    db_booking = models.Booking(
        appointment_id=booking.appointment_id,
        user_id=user_id,
        booking_status=models.BookingStatus.Pendiente,
        num_attendees=booking.num_attendees,
        custom_fields=json.dumps(booking.custom_fields) if booking.custom_fields else None,
    )
    db.add(db_booking)
    db.commit()
    db.refresh(db_booking)
    return db_booking

def get_user_bookings(db: Session, user_id: int):
    return db.query(models.Booking).filter(models.Booking.user_id == user_id).all()
