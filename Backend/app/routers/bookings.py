from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app import schemas, crud
from app.database import SessionLocal
from app.utils.auth import get_current_user
from app.models import User
from sqlalchemy.orm.exc import NoResultFound
from fastapi.exceptions import HTTPException


router = APIRouter(prefix="/bookings", tags=["bookings"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/", response_model=schemas.Booking)
def create_booking(
    booking: schemas.BookingCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return crud.create_booking(db, booking, user_id=current_user.user_id)

@router.get("/", response_model=list[schemas.Booking])
def list_user_bookings(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return crud.get_user_bookings(db, user_id=current_user.user_id)


# Ruta para obtener un booking por ID
@router.get("/{booking_id}", response_model=schemas.Booking)
def get_booking_by_id(
    booking_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    booking = crud.get_booking_by_id(db, booking_id=booking_id, user_id=current_user.user_id)
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    return booking

# Ruta para actualizar un booking
@router.put("/{booking_id}", response_model=schemas.Booking)
def update_booking(
    booking_id: int,
    booking_update: schemas.BookingUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    try:
        updated_booking = crud.update_booking(db, booking_id=booking_id, booking_update=booking_update, user_id=current_user.user_id)
        return updated_booking
    except NoResultFound:
        raise HTTPException(status_code=404, detail="Booking not found")

# Ruta para eliminar un booking
@router.delete("/{booking_id}", response_model=dict)
def delete_booking(
    booking_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    success = crud.delete_booking(db, booking_id=booking_id, user_id=current_user.user_id)
    if not success:
        raise HTTPException(status_code=404, detail="Booking not found")
    return {"message": "Booking deleted successfully"}

# Ruta útil: Obtener todas las citas activas de un usuario
@router.get("/active", response_model=list[schemas.Booking])
def get_active_bookings(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    active_bookings = crud.get_active_bookings(db, user_id=current_user.user_id)
    return active_bookings