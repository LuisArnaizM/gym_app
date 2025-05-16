from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app import schemas
from app.crud.bookings import create_booking, get_booking_by_id, update_booking, delete_booking
from app.database import SessionLocal
from app.utils.auth import get_current_user
from app.models import User
from sqlalchemy.orm.exc import NoResultFound
from fastapi.exceptions import HTTPException
from app.models import UserRole
from app.utils.auth import require_role
from app.utils.auth import get_current_user
from app import models
from fastapi import Query
from sqlalchemy.orm import joinedload
router = APIRouter(prefix="/bookings", tags=["bookings"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
@router.post("/", response_model=schemas.Booking, description="Crea una nueva reserva (admin puede elegir usuario).")
def create(
    booking: schemas.BookingCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    # Si es admin o manager, permitir usar booking.user_id
    user_id = current_user.id
    if current_user.role in [UserRole.ADMIN, UserRole.MANAGER] and hasattr(booking, 'user_id') and booking.user_id:
        user_id = booking.user_id

    try:
        return create_booking(db, booking, user_id=user_id)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


# Ruta para obtener todos los bookings (solo para administradores)


@router.get("/", response_model=list[schemas.Booking], description="Obtiene todas las reservas. Solo accesible para administradores o managers.")
def get_all_bookings(
    db: Session = Depends(get_db),
    _: User = Depends(require_role(UserRole.ADMIN, UserRole.MANAGER)),
):
    # Obtener todos los bookings con la información del usuario
    bookings = db.query(models.Booking).options(
        joinedload(models.Booking.user)  # Cargar la relación con el usuario
    ).all()
    return bookings

# Ruta para obtener los bookings del usuario actual
@router.get("/currentuserbookings", response_model=list[schemas.Booking], description="Obtiene todas las reservas del usuario autenticado.")
def get_user_bookings(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    # Obtener los bookings del usuario actual
    user_bookings = db.query(models.Booking).filter(models.Booking.user_id == current_user.id).all()
    return user_bookings

# Ruta para obtener un booking por ID
@router.get("/{id}", response_model=schemas.Booking, description="Obtiene una reserva por ID para el usuario autenticado.")
def get_booking(
    id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    booking = get_booking_by_id(db, id=id, user_id=current_user.id)
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    return booking

# Ruta para actualizar un booking
@router.put("/{id}", response_model=schemas.Booking,  description="Actualiza una reserva existente por ID para el usuario autenticado.")
def update(
    id: int,
    booking_update: schemas.BookingUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    try:
        updated_booking = update_booking(db, id=id, booking_update=booking_update, user_id=current_user.id)
        return updated_booking
    except NoResultFound:
        raise HTTPException(status_code=404, detail="Booking not found")

# Ruta para eliminar un booking
@router.delete("/{id}", response_model=dict, description="Elimina una reserva existente por ID para el usuario autenticado.")
def delete(
    id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    success = delete_booking(db, id=id, user_id=current_user.id)

    # Permitir acceso a ADMIN y MANAGER
    if not success and current_user.role in [UserRole.ADMIN, UserRole.MANAGER]:
        booking = db.query(models.Booking).filter(models.Booking.id == id).first()
        if booking:
            db.delete(booking)
            db.commit()
            success = True

    if not success:
        raise HTTPException(status_code=404, detail="Booking not found")
    return {"message": "Booking deleted successfully"}
@router.get("/{appointment_id}", response_model=dict, description="Obtiene todos los bookings para un appointment_id con búsqueda y paginación.")
def get_bookings_for_appointment(
    appointment_id: int,
    page: int = Query(1, ge=1, description="Número de página (por defecto 1)"),
    page_size: int = Query(10, ge=1, le=100, description="Tamaño de página (por defecto 10, máximo 100)"),
    db: Session = Depends(get_db),
    _: User = Depends(require_role(UserRole.ADMIN, UserRole.MANAGER)),  # Solo accesible para ADMIN o MANAGER
):
    # Obtener todos los bookings asociados al appointment_id
    query = db.query(models.Booking).filter(models.Booking.appointment_id == appointment_id)

    # Paginación
    total = query.count()
    bookings = query.offset((page - 1) * page_size).limit(page_size).all()

    if not bookings:
        raise HTTPException(status_code=404, detail="No bookings found for the given appointment ID")

    # Serializar los resultados utilizando el esquema Pydantic
    serialized_bookings = [schemas.Booking.from_orm(booking) for booking in bookings]

    return {
        "total": total,
        "page": page,
        "page_size": page_size,
        "results": serialized_bookings,
    }