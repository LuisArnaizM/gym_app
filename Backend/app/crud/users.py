from sqlalchemy.orm import Session
from app import models, schemas
from app.utils.security import hash_password
from app.models import User
from app.schemas import UserCreate, UserUpdate
from sqlalchemy.orm.exc import NoResultFound

def get_user_by_email(db: Session, email: str):
    return db.query(models.User).filter(models.User.user_email == email).first()

def create_user(db: Session, user: UserCreate):
    hashed_pw = hash_password(user.password)
    db_user = User(
        user_name=user.user_name,
        user_email=user.user_email,
        user_phone=user.user_phone,
        hashed_password=hashed_pw,
        role=user.role,
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def get_user_by_id(db: Session, user_id: int):
    return db.query(User).filter(User.user_id == user_id).first()

def update_user(db: Session, user_id: int, user_update: UserUpdate):
    user = db.query(User).filter(User.user_id == user_id).first()
    if not user:
        raise NoResultFound
    for key, value in user_update.dict(exclude_unset=True).items():
        setattr(user, key, value)
    db.commit()
    db.refresh(user)
    return user

def delete_user(db: Session, user_id: int):
    user = db.query(User).filter(User.user_id == user_id).first()
    if not user:
        return False
    db.delete(user)
    db.commit()
    return True

def get_all_users(db: Session):
    return db.query(User).all()