from fastapi import FastAPI
from .routers import services
from .routers import users
from .routers import bookings
from .routers import appointments
from .routers import timetable
from app.database import engine
from app.models import Base
from app.init_db import create_superuser
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI(
    title="Gym API",
    description="API para gestión de un gimnasio",
    version="1.0.0"
)
# Configuración de CORS
origins = [
    "http://localhost:5173",  # Origen del frontend
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,  # Permitir estos orígenes
    allow_credentials=True,  # Permitir cookies y credenciales
    allow_methods=["*"],  # Permitir todos los métodos HTTP
    allow_headers=["*"],  # Permitir todos los encabezados
)
app.include_router(services.router)
app.include_router(users.router)
app.include_router(bookings.router)
app.include_router(appointments.router)
app.include_router(timetable.router)

Base.metadata.create_all(bind=engine)
create_superuser()
