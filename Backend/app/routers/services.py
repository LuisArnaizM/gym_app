from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app import schemas
from app.crud.services import get_services, create_service, update_service, delete_service, calculate_remaining_capacity
from app.database import SessionLocal
from fastapi.exceptions import HTTPException
from sqlalchemy.orm.exc import NoResultFound
from app.utils.auth import get_current_user, require_role
from app.models import User
from app.utils.enums import UserRole
from fastapi import Query
from app import models, schemas
from app.schemas import PaginatedResponse, Service
from datetime import datetime, timedelta
from decouple import config

# Cargar las constantes desde el .env
GYM_OPENING_HOUR = config("GYM_OPENING_HOUR", cast=int, default=8)
GYM_CLOSING_HOUR = config("GYM_CLOSING_HOUR", cast=int, default=22)

router = APIRouter(prefix="/services", tags=["services"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/", response_model=PaginatedResponse[Service])
def read_services(
    db: Session = Depends(get_db),
    page_num: int = Query(1, ge=1),  
    page_size: int = Query(10, ge=1, le=100),  
):
    total_services = db.query(models.Service).count()
    offset = (page_num - 1) * page_size
    services = db.query(models.Service).offset(offset).limit(page_size).all()
    return PaginatedResponse(
        total=total_services,
        page_num=page_num,
        page_size=page_size,
        results=services,
    )
@router.get("/{id}/availability", response_model=dict)
def get_service_availability(
    id: int,
    db: Session = Depends(get_db),
):
    # Obtener el servicio
    service = db.query(models.Service).filter(models.Service.id == id).first()
    if not service:
        raise HTTPException(status_code=404, detail="Service not found")

    # Obtener todas las citas existentes para el servicio
    appointments = db.query(models.Appointment).filter(models.Appointment.service_id == id).all()

    # Determinar la fecha más tardía de los appointments
    if appointments:
        last_appointment_date = max(
            (appointment.start + timedelta(hours=service.duration_hours)).date()
            for appointment in appointments
        )
    else:
        # Si no hay citas, calcular disponibilidad para los próximos 30 días
        last_appointment_date = (datetime.now() + timedelta(days=30)).date()

    # Crear un diccionario para almacenar la disponibilidad
    availability = {}
    start_time = datetime.now()
    end_time = datetime.combine(last_appointment_date, datetime.max.time())

    # Calcular las franjas horarias disponibles
    current_time = start_time
    while current_time <= end_time:
        date_str = current_time.strftime("%Y-%m-%d")
        if date_str not in availability:
            availability[date_str] = []

        # Calcular las franjas horarias del día
        day_start = datetime.combine(current_time.date(), datetime.min.time())
        day_end = datetime.combine(current_time.date(), datetime.max.time())
        slot_start = day_start
        while slot_start + timedelta(hours=service.duration_hours) <= day_end:
            slot_end = slot_start + timedelta(hours=service.duration_hours)

            # Verificar si la franja está ocupada
            is_available = True
            for appointment in appointments:
                appointment_end = appointment.start + timedelta(hours=service.duration_hours)
                if not (slot_end <= appointment.start or slot_start >= appointment_end):
                    is_available = False
                    break

            if is_available:
                availability[date_str].append({
                    "start": slot_start.strftime("%H:%M"),
                    "end": slot_end.strftime("%H:%M"),
                })

            slot_start = slot_end

        current_time += timedelta(days=1)

    return {"service_id": id, "availability": availability}

@router.get("/{id}/remaining-capacity", response_model=dict)
def get_remaining_capacity(
    id: int,
    date: datetime = Query(..., description="Fecha para calcular la capacidad restante (YYYY-MM-DD)"),
    db: Session = Depends(get_db),
):
    try:
        remaining_capacity = calculate_remaining_capacity(db, service_id=id, date=date)
        return {"service_id": id, "date": date.strftime("%Y-%m-%d"), "remaining_capacity": remaining_capacity}
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
@router.post("/", response_model=schemas.Service)
def post_service(
    service: schemas.ServiceCreate, 
    db: Session = Depends(get_db)):
    _: User = Depends(require_role(UserRole.ADMIN, UserRole.MANAGER)),

    return create_service(db=db, service=service)

# Ruta para actualizar un servicio
@router.put("/{id}", response_model=schemas.Service)
def update(
    id: int,
    service_update: schemas.ServiceCreate,
    db: Session = Depends(get_db),
    _: User = Depends(require_role(UserRole.ADMIN, UserRole.MANAGER)),
):
    try:
        updated_service = update_service(db, id=id, service_update=service_update)
        return updated_service
    except NoResultFound:
        raise HTTPException(status_code=404, detail="Service not found")

# Ruta para eliminar un servicio
@router.delete("/{id}", response_model=dict)
def delete(
    id: int, 
    db: Session = Depends(get_db),
    _: User = Depends(require_role(UserRole.ADMIN, UserRole.MANAGER)),
):
    success = delete_service(db, id=id)
    if not success:
        raise HTTPException(status_code=404, detail="Service not found")
    return {"message": "Service deleted successfully"}