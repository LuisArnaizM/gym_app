from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app import schemas
from datetime import datetime
from app.crud.appointments import (
    update_appointment,
    delete_appointment,
)
from sqlalchemy.orm import joinedload
from app import models
from app.database import SessionLocal
from fastapi import Query

router = APIRouter(prefix="/appointments", tags=["appointments"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()



@router.get("/", response_model=dict, description="Obtiene todas las citas registradas con paginación y búsqueda.")
def list_appointments(
    db: Session = Depends(get_db),
    page_num: int = Query(1, ge=1, description="Número de página (por defecto 1)"),
    page_size: int = Query(10, ge=1, le=100, description="Tamaño de página (por defecto 10, máximo 100)"),
    search: str = Query(None, description="Nombre del servicio para buscar citas"),
):
    # Construir la consulta base
    query = db.query(models.Appointment).join(models.Service).options(
        joinedload(models.Appointment.service),
        joinedload(models.Appointment.bookings)
    )

    # Filtrar por nombre del servicio si se proporciona el parámetro `search`
    if search:
        query = query.filter(models.Service.name.ilike(f"%{search}%"))

    # Obtener el total de resultados antes de la paginación
    total = query.count()

    # Aplicar paginación
    appointments = query.offset((page_num - 1) * page_size).limit(page_size).all()

    return {
        "total": total,
        "page_num": page_num,
        "page_size": page_size,
        "results": [schemas.Appointment.from_orm(appointment) for appointment in appointments],
    }
@router.get("/{service_id}", response_model=list[schemas.Appointment], description="Obtiene todas las citas asociadas a un servicio por ID, incluyendo la capacidad restante.")
def get_appointments_by_service(
    service_id: int,
    db: Session = Depends(get_db),
):
    # Obtener el servicio
    service = db.query(models.Service).filter(models.Service.id == service_id).first()
    if not service:
        raise HTTPException(status_code=404, detail="Service not found")

    # Obtener los appointments asociados al servicio
    appointments = db.query(models.Appointment).filter(models.Appointment.service_id == service_id).options(
        joinedload(models.Appointment.service),
        joinedload(models.Appointment.bookings)
    ).all()

    if not appointments:
        raise HTTPException(status_code=404, detail="No appointments found for the given service ID")

    # Añadir la capacidad restante a cada appointment
    results = []
    for appointment in appointments:
        total_attendees = sum(booking.num_attendees for booking in appointment.bookings)
        remaining_capacity = max(0, service.capacity - total_attendees)

        # Convertir el appointment a un diccionario y añadir la capacidad restante
        appointment_data = schemas.Appointment.from_orm(appointment).dict()
        appointment_data["remaining_capacity"] = remaining_capacity
        results.append(appointment_data)

    return results
@router.get("/{id}", response_model=schemas.Appointment, description="Obtiene una cita por ID.")
def read_appointment(id: int, db: Session = Depends(get_db)):

    appointment = db.query(models.Appointment).options(
        joinedload(models.Appointment.service),
        joinedload(models.Appointment.bookings)  # Cargar los bookings asociados
    ).filter(models.Appointment.id == id).first()

    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    return appointment

@router.put("/{id}", response_model=schemas.Appointment, description="Actualiza una cita existente por ID.")
def update_existing_appointment(
    id: int, new_start: datetime, db: Session = Depends(get_db)
):
    try:
        return update_appointment(db, appointment_id=id, new_start=new_start)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.delete("/{id}", response_model=dict, description="Elimina una cita existente por ID.")
def delete_existing_appointment(id: int, db: Session = Depends(get_db)):
    success = delete_appointment(db, id)
    if not success:
        raise HTTPException(status_code=404, detail="Appointment not found")
    return {"message": "Appointment deleted successfully"}

