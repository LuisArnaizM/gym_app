from pydantic import BaseModel, EmailStr
from typing import Optional, Generic, List, TypeVar, Dict
from datetime import datetime
from app.utils.enums import UserRole


T = TypeVar("T")  # Tipo genérico para los resultados paginados

class PaginatedResponse(BaseModel, Generic[T]):
    total: int  # Total de elementos en la base de datos
    page_num: int  # Número de la página actual
    page_size: int  # Tamaño de la página
    results: List[T] 
# Services

class ServiceBase(BaseModel):
    name: str
    desc: Optional[str]
    status: bool
    price: float
    capacity: Optional[int]
    duration_seg: int
    url_image: Optional[str]
    url_profile: Optional[str]

class ServiceCreate(ServiceBase):
    pass

class Service(ServiceBase):
    id: int

    class Config:
        from_attributes = True

# Users

class UserBase(BaseModel):
    name: str
    email: EmailStr
    phone: str
    role: UserRole = UserRole.USER

class UserCreate(UserBase):
    password: str

class UserUpdate(BaseModel):
    name: Optional[str] = None
    password: Optional[str] = None
    role: Optional[UserRole] = None

class User(UserBase):
    id: int
    create_time: datetime

    class Config:
        from_attributes = True

# Bookings

class BookingBase(BaseModel):
    appointment_id: int
    num_attendees: int
    custom_fields: Optional[Dict[str, str]] = None

class BookingCreate(BookingBase):
    pass

class BookingUpdate(BaseModel):
    booking_status: Optional[str] = None
    num_attendees: Optional[int] = None

class Booking(BookingBase):
    id: int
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