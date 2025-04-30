from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app import schemas
from app.crud.appointments import (
    get_appointment_by_id,
    get_all_appointments,
    create_appointment,
    update_appointment,
    delete_appointment,
)
from app.database import SessionLocal

router = APIRouter(prefix="/appointments", tags=["appointments"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/", response_model=list[schemas.Appointment])
def list_appointments(db: Session = Depends(get_db)):
    return get_all_appointments(db)

@router.get("/{appointment_id}", response_model=schemas.Appointment)
def read_appointment(appointment_id: int, db: Session = Depends(get_db)):
    appointment = get_appointment_by_id(db, appointment_id)
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    return appointment

@router.post("/", response_model=schemas.Appointment)
def create_new_appointment(appointment: schemas.AppointmentCreate, db: Session = Depends(get_db)):
    return create_appointment(db, appointment)

@router.put("/{appointment_id}", response_model=schemas.Appointment)
def update_existing_appointment(
    appointment_id: int, appointment_update: schemas.AppointmentUpdate, db: Session = Depends(get_db)
):
    updated_appointment = update_appointment(db, appointment_id, appointment_update)
    if not updated_appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    return updated_appointment

@router.delete("/{appointment_id}", response_model=dict)
def delete_existing_appointment(appointment_id: int, db: Session = Depends(get_db)):
    success = delete_appointment(db, appointment_id)
    if not success:
        raise HTTPException(status_code=404, detail="Appointment not found")
    return {"message": "Appointment deleted successfully"}