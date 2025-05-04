from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware  # ← Importa CORS
from app.routers import services, users, bookings, appointments
from app.database import engine
from app.models import Base
from app.init_db import create_superuser

app = FastAPI(
    title="Gym API",
    description="API para gestión de un gimnasio",
    version="1.0.0"
)

# ← Agrega esta configuración antes de incluir los routers
origins = [
    "http://localhost:5173",  # React dev server
    "http://127.0.0.1:5173",  # Algunas veces React usa esta IP
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,  # Usa ["*"] solo en desarrollo si es necesario
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Incluye tus routers
app.include_router(services.router)
app.include_router(users.router)
app.include_router(bookings.router)
app.include_router(appointments.router)

# Crea la base de datos y superusuario
Base.metadata.create_all(bind=engine)
create_superuser()
