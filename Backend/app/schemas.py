from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime
from app.utils.enums import UserRole

# Services

class ServiceBase(BaseModel):
    service_name: str
    service_desc: Optional[str]
    service_status: bool
    price: float
    capacity: Optional[int]
    duration_seg: int
    url_image: Optional[str]
    url_profile: Optional[str]
    has_tickets: bool

class ServiceCreate(ServiceBase):
    pass

class Service(ServiceBase):
    service_id: int

    class Config:
        from_attributes = True

# Users

class UserBase(BaseModel):
    user_name: str
    user_email: EmailStr
    user_phone: str
    role: UserRole = UserRole.USER

class UserCreate(UserBase):
    password: str

class UserUpdate(BaseModel):
    user_name: Optional[str] = None
    password: Optional[str] = None
    role: Optional[UserRole] = None

class User(UserBase):
    user_id: int
    create_time: datetime

    class Config:
        from_attributes = True

# Bookings

class BookingBase(BaseModel):
    appointment_id: int
    num_attendees: int

class BookingCreate(BookingBase):
    appointment_id: int
    user_id: int          
    booking_status: Optional[str] = None
    custom_fields: Optional[str] = None
    num_attendees: int

class BookingUpdate(BaseModel):
    booking_status: Optional[str] = None
    num_attendees: Optional[int] = None

class Booking(BookingBase):
    booking_id: int
    user_id: int
    booking_status: str
    create_time: datetime

    class Config:
        from_attributes = True

# class Appointment

class AppointmentBase(BaseModel):
    service_id: int
    start: datetime
    end: datetime

class AppointmentCreate(AppointmentBase):
    pass

class AppointmentUpdate(BaseModel):
    start: datetime | None = None
    end: datetime | None = None

class Appointment(AppointmentBase):
    id: int

    class Config:
        from_attributes = True