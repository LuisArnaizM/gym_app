from sqlalchemy.orm import Session
from app import models, schemas
from app.models import Service
from app.schemas import ServiceCreate
from sqlalchemy.orm.exc import NoResultFound

def get_services(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Service).offset(skip).limit(limit).all()

def create_service(db: Session, service: schemas.ServiceCreate):
    db_service = models.Service(**service.dict())
    db.add(db_service)
    db.commit()
    db.refresh(db_service)
    return db_service

def get_service_by_id(db: Session, service_id: int):
    return db.query(Service).filter(Service.service_id == service_id).first()

def update_service(db: Session, service_id: int, service_update: ServiceCreate):
    service = db.query(Service).filter(Service.service_id == service_id).first()
    if not service:
        raise NoResultFound
    for key, value in service_update.dict(exclude_unset=True).items():
        setattr(service, key, value)
    db.commit()
    db.refresh(service)
    return service

def delete_service(db: Session, service_id: int):
    service = db.query(Service).filter(Service.service_id == service_id).first()
    if not service:
        return False
    db.delete(service)
    db.commit()
    return True