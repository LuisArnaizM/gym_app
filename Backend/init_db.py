from app.database import Base, engine
from app import models  # importa tus modelos aquí

print("Creando tablas en la base de datos...")
Base.metadata.create_all(bind=engine)
print("¡Tablas creadas!")
