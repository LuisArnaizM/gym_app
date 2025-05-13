from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app import schemas
from datetime import datetime
from app.crud.appointments import (
    get_appointment_by_id,
    get_all_appointments,
    create_appointment,
    update_appointment,
    delete_appointment,
)
from sqlalchemy.orm import joinedload
from app import models
from app.database import SessionLocal

router = APIRouter(prefix="/appointments", tags=["appointments"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/", response_model=list[schemas.Appointment], description="Obtiene todas las citas registradas.")
def list_appointments(db: Session = Depends(get_db)):
    return get_all_appointments(db)

@router.get("/{id}", response_model=schemas.Appointment, description="Obtiene una cita por ID.")
def read_appointment(id: int, db: Session = Depends(get_db)):
    # Cargar la cita junto con el servicio asociado
    appointment = db.query(models.Appointment).options(joinedload(models.Appointment.service)).filter(models.Appointment.id == id).first()
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    return appointment
@router.post("/", response_model=schemas.Appointment, description="Crea una nueva cita.")
def create_new_appointment(
    appointment: schemas.AppointmentCreate, db: Session = Depends(get_db)
):
    try:
        return create_appointment(db, service_id=appointment.service_id, start=appointment.start)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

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