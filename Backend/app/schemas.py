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
    price: float
    capacity: Optional[int]
    duration_hours: int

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
    num_attendees: int

class BookingCreate(BookingBase):
    service_id: int  # ID del servicio
    start: datetime  # Fecha y hora de inicio de la reserva
    num_attendees: int  # Número de asistentes
    user_id: Optional[int] = None 

class BookingUpdate(BaseModel):
    num_attendees: Optional[int] = None

class Booking(BookingBase):
    id: int
    user_id: int
    create_time: datetime
    user: User

    class Config:
        from_attributes = True
# class Appointment

class AppointmentBase(BaseModel):
    service_id: int
    start: datetime
    end: datetime
    service: Service
    bookings: list[Booking] = []
    remaining_capacity: Optional[int] = None

class AppointmentCreate(AppointmentBase):
    pass

class AppointmentUpdate(BaseModel):
    start: datetime | None = None

class Appointment(AppointmentBase):
    id: int

    class Config:
        from_attributes = True

# class Timetable

class TimetableBase(BaseModel):
    day_of_week: int  # Día de la semana (1 = Lunes, 7 = Domingo)
    start_time: str  # Hora de inicio en formato HH:MM
    end_time: str  # Hora de fin en formato HH:MM

class TimetableCreate(TimetableBase):
    service_id: int  # ID del servicio

class TimetableUpdate(BaseModel):
    day_of_week: Optional[int] = None
    start_time: Optional[str] = None
    end_time: Optional[str] = None

class Timetable(TimetableBase):
    id: int
    service_id: int

    class Config:
        from_attributes = True