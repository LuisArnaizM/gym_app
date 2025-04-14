from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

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

class UserBase(BaseModel):
    user_name: str
    user_email: EmailStr
    user_phone: str

class UserCreate(UserBase):
    password: str

class User(UserBase):
    user_id: int

    class Config:
        from_attributes = True



class BookingBase(BaseModel):
    appointment_id: int
    num_attendees: int
    custom_fields: Optional[dict] = None

class BookingCreate(BookingBase):
    pass

class Booking(BookingBase):
    booking_id: int
    user_id: int
    booking_status: str
    create_time: datetime

    class Config:
        from_attributes = True
