from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app import schemas
from app.crud.services import create_service, update_service, delete_service, calculate_remaining_capacity
from app.database import SessionLocal
from fastapi.exceptions import HTTPException
from sqlalchemy.orm.exc import NoResultFound
from app.utils.auth import require_role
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

@router.get("/", response_model=PaginatedResponse[Service], description="Obtiene una lista paginada de usuarios registrados.")
def read_services(
    db: Session = Depends(get_db),
    page_num: int = Query(1, ge=1,  description="Número de página (por defecto 1)"),  
    page_size: int = Query(10, ge=1, le=100, description="Tamaño de página (por defecto 10, máximo 100)"),  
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

@router.get("/{id}", response_model=schemas.Service, description="Obtiene los datos de un servicio por ID.")
def get_service_by_id(
    id: int,
    db: Session = Depends(get_db)
):
    service = db.query(models.Service).filter(models.Service.id == id).first()
    if not service:
        raise HTTPException(status_code=404, detail="Service not found")
    return service


@router.post("/", response_model=schemas.Service, description="Crea un nuevo servicio. Solo accesible para administradores o managers.")
def post_service(
    service: schemas.ServiceCreate, 
    db: Session = Depends(get_db),
     _: models.User = Depends(require_role(UserRole.ADMIN, UserRole.MANAGER)),  # Validación de roles
):
    try:
        return create_service(db, service)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


# Ruta para actualizar un servicio
@router.put("/{id}", response_model=schemas.Service, description="Actualiza un servicio existente por ID. Solo accesible para administradores o managers.")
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
@router.delete("/{id}", response_model=dict, description="Elimina un servicio existente por ID. Solo accesible para administradores o managers.")
def delete(
    id: int, 
    db: Session = Depends(get_db),
    _: User = Depends(require_role(UserRole.ADMIN, UserRole.MANAGER)),
):
    success = delete_service(db, id=id)
    if not success:
        raise HTTPException(status_code=404, detail="Service not found")
    return {"message": "Service deleted successfully"}
@router.get("/{id}/availability", response_model=dict, description="Obtiene las franjas horarias disponibles para un servicio en un día específico.")
def get_service_availability(
    id: int,
    date: datetime = Query(..., description="Fecha para calcular la disponibilidad (YYYY-MM-DD)"),
    db: Session = Depends(get_db),
):
    # Obtener el servicio
    service = db.query(models.Service).filter(models.Service.id == id).first()
    if not service:
        raise HTTPException(status_code=404, detail="Service not found")

    # Obtener el horario del servicio para el día de la semana
    day_of_week = date.isoweekday()
    timetable = db.query(models.Timetable).filter(
        models.Timetable.service_id == id,
        models.Timetable.day_of_week == day_of_week
    ).all()
    if not timetable:
        raise HTTPException(status_code=404, detail="No timetable defined for this service on the given day")

    # Crear un diccionario para almacenar la disponibilidad
    availability = {}

    for entry in timetable:
        start_time = datetime.strptime(entry.start_time, "%H:%M").time()
        end_time = datetime.strptime(entry.end_time, "%H:%M").time()

        # Iterar por cada franja horaria
        current_time = datetime.combine(date, start_time)
        closing_time = datetime.combine(date, end_time)

        while current_time < closing_time:
            slot_end = current_time + timedelta(hours=service.duration_hours)

            # Verificar si la franja está ocupada
            is_available = True
            appointments = db.query(models.Appointment).filter(
                models.Appointment.service_id == id,
                models.Appointment.start < slot_end,
                models.Appointment.end > current_time
            ).all()

            if appointments:
                is_available = False

            if is_available:
                date_str = current_time.strftime("%Y-%m-%d")
                if date_str not in availability:
                    availability[date_str] = []
                availability[date_str].append({
                    "start": current_time.strftime("%H:%M"),
                    "end": slot_end.strftime("%H:%M"),
                })

            # Avanzar a la siguiente franja horaria
            current_time = slot_end

    return {"service_id": id, "date": date.strftime("%Y-%m-%d"), "availability": availability}
@router.get("/{id}/available-days", response_model=dict, description="Obtiene los días disponibles para crear un servicio hasta la fecha del appointment más tardío.")
def get_available_days(
    id: int,
    db: Session = Depends(get_db),
):
    # Obtener el servicio
    service = db.query(models.Service).filter(models.Service.id == id).first()
    if not service:
        raise HTTPException(status_code=404, detail="Service not found")

    # Obtener el appointment más tardío registrado
    last_appointment = db.query(models.Appointment).filter(
        models.Appointment.service_id == id
    ).order_by(models.Appointment.end.desc()).first()

    if not last_appointment:
        # Si no hay citas, calcular disponibilidad para los próximos 30 días
        end_date = datetime.now().date() + timedelta(days=30)
    else:
        # Si hay citas, usar la fecha del último appointment
        end_date = last_appointment.end.date()

    # Crear un rango de fechas desde hoy hasta el último día con citas
    start_date = datetime.now().date()
    available_days = []

    while start_date <= end_date:
        # Obtener el día de la semana (1 = Lunes, 7 = Domingo)
        day_of_week = start_date.isoweekday()

        # Verificar si hay un horario definido para este día
        timetable = db.query(models.Timetable).filter(
            models.Timetable.service_id == id,
            models.Timetable.day_of_week == day_of_week
        ).all()

        if not timetable:
            # Si no hay horario definido, pasar al siguiente día
            start_date += timedelta(days=1)
            continue

        # Verificar si hay disponibilidad en este día
        is_day_available = False
        for entry in timetable:
            start_time = datetime.strptime(entry.start_time, "%H:%M").time()
            end_time = datetime.strptime(entry.end_time, "%H:%M").time()

            # Iterar por cada franja horaria
            current_time = datetime.combine(start_date, start_time)
            closing_time = datetime.combine(start_date, end_time)

            while current_time < closing_time:
                slot_end = current_time + timedelta(hours=service.duration_hours)

                # Verificar si la franja está ocupada
                appointments = db.query(models.Appointment).filter(
                    models.Appointment.service_id == id,
                    models.Appointment.start < slot_end,
                    models.Appointment.end > current_time
                ).all()

                if not appointments:
                    # Si hay al menos una franja disponible, marcar el día como disponible
                    is_day_available = True
                    break

                # Avanzar a la siguiente franja horaria
                current_time = slot_end

            if is_day_available:
                break

        if is_day_available:
            available_days.append(start_date.strftime("%Y-%m-%d"))

        # Avanzar al siguiente día
        start_date += timedelta(days=1)

    return {"service_id": id, "available_days": available_days}
@router.get("/{id}/remaining-capacity", response_model=dict, description="Calcula la capacidad restante para un servicio en un día específico.")
def get_remaining_capacity(
    id: int,
    date: datetime = Query(..., description="Fecha para calcular la capacidad restante (YYYY-MM-DD)"),
    db: Session = Depends(get_db),
):
    # Obtener el servicio
    service = db.query(models.Service).filter(models.Service.id == id).first()
    if not service:
        raise HTTPException(status_code=404, detail="Service not found")

    # Obtener el horario del servicio para el día de la semana
    day_of_week = date.isoweekday()
    timetable = db.query(models.Timetable).filter(
        models.Timetable.service_id == id,
        models.Timetable.day_of_week == day_of_week
    ).all()
    if not timetable:
        raise HTTPException(status_code=404, detail="No timetable defined for this service on the given day")

    # Crear un diccionario para almacenar la capacidad restante por franja horaria
    remaining_capacity = {}

    for entry in timetable:
        start_time = datetime.strptime(entry.start_time, "%H:%M").time()
        end_time = datetime.strptime(entry.end_time, "%H:%M").time()

        # Iterar por cada franja horaria
        current_time = datetime.combine(date, start_time)
        closing_time = datetime.combine(date, end_time)

        while current_time < closing_time:
            slot_end = current_time + timedelta(hours=service.duration_hours)

            # Calcular el número total de asistentes en esta franja horaria
            total_attendees = 0
            appointments = db.query(models.Appointment).filter(
                models.Appointment.service_id == id,
                models.Appointment.start < slot_end,
                models.Appointment.end > current_time
            ).all()

            for appointment in appointments:
                bookings = db.query(models.Booking).filter(
                    models.Booking.appointment_id == appointment.id
                ).all()
                total_attendees += sum(booking.num_attendees for booking in bookings)

            # Calcular la capacidad restante
            remaining_capacity[current_time.strftime("%H:%M")] = max(0, service.capacity - total_attendees)

            # Avanzar a la siguiente franja horaria
            current_time = slot_end

    return {"service_id": id, "date": date.strftime("%Y-%m-%d"), "remaining_capacity": remaining_capacity}