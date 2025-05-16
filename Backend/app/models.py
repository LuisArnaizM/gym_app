from sqlalchemy import Column, Integer, String, Text, DECIMAL, Boolean, ForeignKey, Enum, DateTime
from .database import Base
from sqlalchemy.dialects.mysql import LONGTEXT
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from datetime import datetime
from app.utils.enums import UserRole
import enum

class Service(Base):
    __tablename__ = "services"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200), nullable=False)
    desc = Column(Text)
    price = Column(DECIMAL(10, 2), nullable=False)
    capacity = Column(Integer)
    duration_hours = Column(Integer, nullable=False)
    url_profile = Column(Text)

    # appointments = relationship("Appointment", back_populates="service")
    appointments = relationship("Appointment", back_populates="service", cascade="all, delete-orphan")
    timetable = relationship("Timetable", back_populates="service", cascade="all, delete-orphan")

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(100), unique=True, nullable=False, index=True)
    phone = Column(String(20), nullable=False)
    password = Column(String(255), nullable=False)
    role = Column(Enum(UserRole), default=UserRole.USER, nullable=False)
    create_time = Column(DateTime, default=datetime.now)

    bookings = relationship("Booking", back_populates="user")

class Appointment(Base):
    __tablename__ = "appointments"

    id = Column(Integer, primary_key=True, index=True)
    service_id = Column(Integer, ForeignKey("services.id", ondelete="CASCADE"), nullable=False)
    start = Column(DateTime, nullable=False)
    end = Column(DateTime, nullable=False)

    service = relationship("Service", back_populates="appointments")
    bookings = relationship("Booking", back_populates="appointment", cascade="all, delete-orphan", passive_deletes=True)


class Booking(Base):
    __tablename__ = "booking"

    id = Column(Integer, primary_key=True, index=True)
    appointment_id = Column(Integer, ForeignKey("appointments.id", ondelete="CASCADE"), nullable=False)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    create_time = Column(DateTime(timezone=True), server_default=func.now())
    num_attendees = Column(Integer, nullable=False)

    appointment = relationship("Appointment", back_populates="bookings")
    user = relationship("User", back_populates="bookings")



class Timetable(Base):
    __tablename__ = "timetable"

    id = Column(Integer, primary_key=True, index=True)
    service_id = Column(Integer, ForeignKey("services.id"), nullable=False)
    day_of_week = Column(Integer, nullable=False) 
    start_time = Column(String(5), nullable=False)  # Hora de inicio en formato HH:MM
    end_time = Column(String(5), nullable=False)  # Hora de fin en formato HH:MM

    service = relationship("Service", back_populates="timetable")