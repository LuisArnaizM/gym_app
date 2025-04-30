from app.database import SessionLocal
from app.models import User
from app.utils.security import hash_password
from app.utils.enums import UserRole
from decouple import config

def create_superuser():
    db = SessionLocal()
    try:
        # Verificar si ya existe un usuario con rol admin
        existing_admin = db.query(User).filter(User.role == UserRole.ADMIN).first()
        if not existing_admin:
            # Crear el superusuario por defecto
            superuser = User(
                user_name=config("SUPERUSER_NAME"),
                user_email=config("SUPERUSER_EMAIL"),
                hashed_password=hash_password(config("SUPERUSER_PASSWORD")),
                user_phone=config("SUPERUSER_PHONE"),
                role=UserRole.ADMIN,
            )
            db.add(superuser)
            db.commit()
            print("Superuser created successfully!")
        else:
            print("Superuser already exists.")
    except Exception as e:
        print(f"Error creating superuser: {e}")
    finally:
        db.close()