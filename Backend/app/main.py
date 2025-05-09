from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routers import services, users, bookings, appointments, timetable
from app.database import engine
from app.models import Base
from app.init_db import create_superuser

app = FastAPI(
    title="Gym API",
    description="API para gestión de un gimnasio",
    version="1.0.0"
)

# --- Configuración CORS ---
origins = [
    "http://localhost:5173",    # cliente React en dev
    # "https://tu-dominio.com", # producción
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,           # or ["*"] para permitir todos
    allow_credentials=True,          # si envías cookies o auth headers
    allow_methods=["*"],             # GET, POST, PUT, DELETE, OPTIONS...
    allow_headers=["*"],             # Content-Type, Authorization, etc.
)
# -----------------------------

# Luego, registra tus routers
app.include_router(services.router)
app.include_router(users.router)
app.include_router(bookings.router)
app.include_router(appointments.router)
app.include_router(timetable.router)

# Inicializa la base de datos y usuario admin
Base.metadata.create_all(bind=engine)
create_superuser()
