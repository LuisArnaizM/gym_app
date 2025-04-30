from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from fastapi.security import OAuth2PasswordRequestForm
from app import schemas, models
from app.crud.users import get_user_by_email, create_user, get_user_by_id, update_user, delete_user, get_all_users
from app.database import SessionLocal
from app.utils.auth import create_access_token
from app.utils.security import verify_password
from datetime import timedelta
from sqlalchemy.orm.exc import NoResultFound

router = APIRouter(prefix="/users", tags=["users"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/register", response_model=schemas.User)
def register_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = get_user_by_email(db, user.user_email)
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    return create_user(db, user)

@router.post("/login")
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = get_user_by_email(db, form_data.username)
    if not user or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    access_token = create_access_token(
        data={"sub": user.user_email},
        expires_delta=timedelta(minutes=60)
    )
    return {"access_token": access_token, "token_type": "bearer"}

# Ruta para obtener un usuario por ID
@router.get("/{user_id}", response_model=schemas.User)
def get_user_by_id_route(user_id: int, db: Session = Depends(get_db)):
    user = get_user_by_id(db, user_id=user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user

# Ruta para actualizar un usuario
@router.put("/{user_id}", response_model=schemas.User)
def update(
    user_id: int,
    user_update: schemas.UserUpdate,
    db: Session = Depends(get_db),
):
    try:
        updated_user = update_user(db, user_id=user_id, user_update=user_update)
        return updated_user
    except NoResultFound:
        raise HTTPException(status_code=404, detail="User not found")

# Ruta para eliminar un usuario
@router.delete("/{user_id}", response_model=dict)
def delete(user_id: int, db: Session = Depends(get_db)):
    success = delete_user(db, user_id=user_id)
    if not success:
        raise HTTPException(status_code=404, detail="User not found")
    return {"message": "User deleted successfully"}

# Ruta útil: Obtener todos los usuarios registrados
@router.get("/", response_model=list[schemas.User])
def list_users(db: Session = Depends(get_db)):
    return get_all_users(db)