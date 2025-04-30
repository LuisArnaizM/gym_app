from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app import schemas
from app.crud.services import get_services, create_service, update_service, delete_service
from app.database import SessionLocal
from fastapi.exceptions import HTTPException
from sqlalchemy.orm.exc import NoResultFound
from app.utils.auth import get_current_user, require_role
from app.models import User
from app.utils.enums import UserRole

router = APIRouter(prefix="/services", tags=["services"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/", response_model=list[schemas.Service])
def read_services(db: Session = Depends(get_db)):
    return get_services(db)

@router.post("/", response_model=schemas.Service)
def post_service(
    service: schemas.ServiceCreate, 
    db: Session = Depends(get_db)):
    current_user: User = Depends(require_role(UserRole.ADMIN, UserRole.MANAGER)),

    return create_service(db=db, service=service)

# Ruta para actualizar un servicio
@router.put("/{service_id}", response_model=schemas.Service)
def update(
    service_id: int,
    service_update: schemas.ServiceCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.ADMIN, UserRole.MANAGER)),
):
    try:
        updated_service = update_service(db, service_id=service_id, service_update=service_update)
        return updated_service
    except NoResultFound:
        raise HTTPException(status_code=404, detail="Service not found")

# Ruta para eliminar un servicio
@router.delete("/{service_id}", response_model=dict)
def delete(
    service_id: int, 
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.ADMIN, UserRole.MANAGER)),
):
    success = delete_service(db, service_id=service_id)
    if not success:
        raise HTTPException(status_code=404, detail="Service not found")
    return {"message": "Service deleted successfully"}