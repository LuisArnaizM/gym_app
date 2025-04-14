from fastapi import FastAPI
from .routers import services
from .routers import users
from .routers import bookings

app = FastAPI(
    title="Gym API",
    description="API para gestión de un gimnasio",
    version="1.0.0"
)

app.include_router(services.router)
app.include_router(users.router)
app.include_router(bookings.router)