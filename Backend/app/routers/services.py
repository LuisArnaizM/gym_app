from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app import crud, schemas
from app.database import SessionLocal
from fastapi.exceptions import HTTPException
from sqlalchemy.orm.exc import NoResultFound
from app.utils.auth import get_current_user
from app.models import User

router = APIRouter(prefix="/services", tags=["services"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/", response_model=list[schemas.Service])
def read_services(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return crud.get_services(db, skip=skip, limit=limit)

@router.post("/", response_model=schemas.Service)
def create_service(
    service: schemas.ServiceCreate, 
    db: Session = Depends(get_db)):
    current_user: User = Depends(get_current_user),

    return crud.create_service(db=db, service=service)

# Ruta para actualizar un servicio
@router.put("/{service_id}", response_model=schemas.Service)
def update_service(
    service_id: int,
    service_update: schemas.ServiceCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    try:
        updated_service = crud.update_service(db, service_id=service_id, service_update=service_update)
        return updated_service
    except NoResultFound:
        raise HTTPException(status_code=404, detail="Service not found")

# Ruta para eliminar un servicio
@router.delete("/{service_id}", response_model=dict)
def delete_service(service_id: int, db: Session = Depends(get_db)):
    success = crud.delete_service(db, service_id=service_id)
    if not success:
        raise HTTPException(status_code=404, detail="Service not found")
    return {"message": "Service deleted successfully"}