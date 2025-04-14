from sqlalchemy.orm import Session
from app import models, schemas
from app.utils.auth import hash_password

def get_user_by_email(db: Session, email: str):
    return db.query(models.User).filter(models.User.user_email == email).first()

def create_user(db: Session, user: schemas.UserCreate):
    hashed_pw = hash_password(user.password)
    db_user = models.User(
        user_name=user.user_name,
        user_email=user.user_email,
        user_phone=user.user_phone,
        hashed_password=hashed_pw,
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

