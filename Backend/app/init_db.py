from app.database import SessionLocal
from app.models import User
from app.utils.security import hash_password
from app.utils.enums import UserRole
from decouple import config
from app.database import SessionLocal, Base, engine
from app.seed_data import seed_data

def create_superuser():
    db = SessionLocal()
    try:
        # Verificar si ya existe un usuario con rol admin
        existing_admin = db.query(User).filter(User.role == UserRole.ADMIN).first()
        if not existing_admin:
            # Crear el superusuario por defecto
            superuser = User(
                name=config("SUPERUSER_NAME"),
                email=config("SUPERUSER_EMAIL"),
                password=hash_password(config("SUPERUSER_PASSWORD")),
                phone=config("SUPERUSER_PHONE"),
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



print("Creando tablas en la base de datos...")
Base.metadata.create_all(bind=engine)
print("¡Tablas creadas!")

# Insertar datos de ejemplo
db = SessionLocal()
try:
    seed_data(db)
finally:
    db.close()