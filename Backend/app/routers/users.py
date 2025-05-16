from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from fastapi.security import OAuth2PasswordRequestForm
from app import schemas, models
from app.crud.users import get_user_by_identifier, create_user, update_user, delete_user
from app.crud import users as crud_users
from app.database import SessionLocal
from app.utils.auth import create_access_token
from app.utils.security import verify_password
from datetime import timedelta
from sqlalchemy.orm.exc import NoResultFound
from fastapi import Query

from app.schemas import PaginatedResponse, User
from app.models import UserRole
from app.utils.auth import require_role, get_current_user

router = APIRouter(prefix="/users", tags=["users"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
        
@router.get("/me")
def read_users_me(current_user: User = Depends(get_current_user)):
    return {
        "id": current_user.id,
        "username": current_user.name,
        "email": current_user.email, 
    }

@router.get("/by-email/{email}", response_model=User)
def get_user_by_email(email: str, db: Session = Depends(get_db)):
    user = crud_users.get_user_by_email(db, email)
    if not user:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")
    return user

@router.post("/register", response_model=schemas.User, description="Registra un nuevo usuario.")
def register_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = get_user_by_identifier(db, user.email)
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    return create_user(db, user)

@router.post("/login", description="Inicia sesión y devuelve un token de acceso.")
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.query(models.User).filter(
        (models.User.email == form_data.username) | (models.User.name == form_data.username)
    ).first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    if not verify_password(form_data.password, user.password):
        raise HTTPException(status_code=401, detail="Incorrect password")

    access_token = create_access_token(
        data={"sub": user.email, "role": user.role.value},
        expires_delta=timedelta(minutes=60)
    )
    return {"access_token": access_token, "token_type": "bearer"}

@router.get("/", response_model=PaginatedResponse[User], description="Obtiene una lista paginada de usuarios registrados.")
def list_users(
    db: Session = Depends(get_db),
    page_num: int = Query(1, ge=1),  
    page_size: int = Query(10, ge=1, le=100),
    _: User = Depends(require_role(UserRole.ADMIN, UserRole.MANAGER)),
):
    total_users = db.query(models.User).count()
    offset = (page_num - 1) * page_size
    users = db.query(models.User).offset(offset).limit(page_size).all()
    return PaginatedResponse(
        total=total_users,
        page_num=page_num,
        page_size=page_size,
        results=users,
    )
# Ruta para obtener un usuario por ID
@router.get("/{id}", response_model=schemas.User, description="Obtiene un usuario por ID.")
def get_user_by_id_route(id: int, db: Session = Depends(get_db)):
    user = get_user_by_identifier(db, id=id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user

# Ruta para actualizar un usuario
@router.put("/{id}", response_model=schemas.User, description="Actualiza un usuario existente por ID.")
def update(
    id: int,
    user_update: schemas.UserUpdate,
    db: Session = Depends(get_db),
):
    try:
        updated_user = update_user(db, user_id=id, user_update=user_update)
        return updated_user
    except NoResultFound:
        raise HTTPException(status_code=404, detail="User not found")

# Ruta para eliminar un usuario
@router.delete("/{id}", response_model=dict, description="Elimina un usuario existente por ID.")
def delete(id: int, db: Session = Depends(get_db)):
    success = delete_user(db, id=id)
    if not success:
        raise HTTPException(status_code=404, detail="User not found")
    return {"message": "User deleted successfully"}

