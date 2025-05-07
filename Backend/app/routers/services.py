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
from fastapi import Query
from app import models, schemas
from app.schemas import PaginatedResponse, Service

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