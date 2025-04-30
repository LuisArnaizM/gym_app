from sqlalchemy import Column, Integer, String, Text, DECIMAL, Boolean, ForeignKey, Enum, DateTime
from .database import Base
from sqlalchemy.dialects.mysql import LONGTEXT
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from datetime import datetime
from app.utils.enums import UserRole
import enum
import json

class Service(Base):
    __tablename__ = "fv_services"

    service_id = Column(Integer, primary_key=True, index=True)
    service_name = Column(String(200), nullable=False)
    service_desc = Column(Text)
    service_status = Column(Boolean, default=False)
    price = Column(DECIMAL(10, 2), nullable=False)
    capacity = Column(Integer)
    duration_seg = Column(Integer, nullable=False)
    url_image = Column(Text)
    url_profile = Column(Text)
    has_tickets = Column(Boolean, default=False)
    appointments = relationship("Appointment", back_populates="service")

class User(Base):
    __tablename__ = "fv_users"

    user_id = Column(Integer, primary_key=True, index=True)
    user_name = Column(String(100), nullable=False)
    user_email = Column(String(100), unique=True, nullable=False, index=True)
    user_phone = Column(String(20), nullable=False)
    hashed_password = Column(String(255), nullable=False)
    role = Column(Enum(UserRole), default=UserRole.USER)
    create_time = Column(DateTime, default=datetime.now)
class BookingStatus(enum.Enum):
    Aprobada = "Aprobada"
    Pendiente = "Pendiente"
    Cancelada = "Cancelada"

class Booking(Base):
    __tablename__ = "fv_booking"

    booking_id = Column(Integer, primary_key=True, index=True)
    appointment_id = Column(Integer, nullable=False)
    user_id = Column(Integer, ForeignKey("fv_users.user_id"), nullable=False)
    booking_status = Column(Enum(BookingStatus), default=BookingStatus.Pendiente)
    create_time = Column(DateTime(timezone=True), server_default=func.now())
    custom_fields = Column(LONGTEXT)
    num_attendees = Column(Integer, nullable=False)

class Appointment(Base):
    __tablename__ = "fv_appointments"

    id = Column(Integer, primary_key=True, index=True)
    service_id = Column(Integer, ForeignKey("fv_services.service_id"), nullable=False)
    start = Column(DateTime, nullable=False)
    end = Column(DateTime, nullable=False)

    # Relación opcional con la tabla `services`
    service = relationship("Service", back_populates="appointments")