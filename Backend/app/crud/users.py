from sqlalchemy.orm import Session
from app import models
from app.utils.security import hash_password
from app.models import User
from app.schemas import UserCreate, UserUpdate
from sqlalchemy.orm.exc import NoResultFound
from fastapi import Depends, HTTPException
from fastapi.security import OAuth2PasswordBearer

def get_user_by_identifier(db: Session, identifier: str):
    return db.query(User).filter((User.email == identifier) | (User.name == identifier)).first()

def get_user_by_email(db: Session, email: str):
    return db.query(User).filter(User.email == email).first()

def create_user(db: Session, user: UserCreate):
    hashed_pw = hash_password(user.password)
    db_user = User(
        id=user.id,
        name=user.name,
        email=user.email,
        phone=user.phone,
        password=hashed_pw,
        role=user.role,
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def get_user_by_id(db: Session, id: int):
    return db.query(User).filter(User.id == id).first()

def update_user(db: Session, id: int, user_update: UserUpdate):
    user = db.query(User).filter(User.id == id).first()
    if not user:
        raise NoResultFound
    for key, value in user_update.dict(exclude_unset=True).items():
        setattr(user, key, value)
    db.commit()
    db.refresh(user)
    return user

def delete_user(db: Session, id: int):
    user = db.query(User).filter(User.id == id).first()
    if not user:
        return False
    db.delete(user)
    db.commit()
    return True

def get_all_users(db: Session):
    return db.query(User).all()