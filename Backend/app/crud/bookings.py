from sqlalchemy.orm import Session
from app import models, schemas
import json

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
