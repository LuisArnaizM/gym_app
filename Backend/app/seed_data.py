from sqlalchemy.orm import Session
from app.models import User, Service, Appointment, Booking, Timetable
from app.utils.security import hash_password
from datetime import datetime, timedelta
import random
from decouple import config

def seed_data(db: Session):
    # Crear usuarios de ejemplo
    if not db.query(User).first():
        users = [
                        # Superusuario con valores del .env
            User(
                name=config("SUPERUSER_NAME"),
                email=config("SUPERUSER_EMAIL"),
                phone=config("SUPERUSER_PHONE"),
                password=hash_password(config("SUPERUSER_PASSWORD")),
                role="ADMIN",
            ),
            # Usuario con rol USER
            User(
                name="Regular User",
                email="user@example.com",
                phone="1234567891",
                password=hash_password("user123"),
                role="USER",
            ),
            User(
                name="Admin User",
                email="admin_user@example.com",
                phone="1234567892",
                password=hash_password("admin123"),
                role="ADMIN",
            ),
            User(
                name="Manager User",
                email="manager@example.com",
                phone="1234567893",
                password=hash_password("manager123"),
                role="MANAGER",
            ),
        ]
        db.add_all(users)
        db.commit()

    # Crear servicios específicos
    if not db.query(Service).first():
        services = [
            Service(name="Yoga", desc="Clases de yoga", price=15.0, capacity=20, duration_hours=1, url_image="https://example.com/yoga.jpg"),
            Service(name="Pilates", desc="Clases de pilates", price=20.0, capacity=15, duration_hours=1, url_image="https://example.com/pilates.jpg"),
            Service(name="Zumba", desc="Clases de zumba", price=10.0, capacity=25, duration_hours=1, url_image="https://example.com/zumba.jpg"),
            Service(name="Karate", desc="Clases de karate", price=25.0, capacity=10, duration_hours=1, url_image="https://example.com/karate.jpg"),
            Service(name="Piscina", desc="Acceso a la piscina", price=5.0, capacity=30, duration_hours=1, url_image="https://example.com/piscina.jpg"),
        ]
        db.add_all(services)
        db.commit()
    # Crear reservas (Bookings) de ejemplo
    if not db.query(Booking).first():
        appointments = db.query(Appointment).all()
        bookings = [
            Booking(
                appointment_id=random.choice(appointments).id,
                user_id=random.randint(1, 3),  # Usuarios creados anteriormente
                num_attendees=random.randint(1, 5),
            )
            for _ in range(50)  # Crear 50 reservas
        ]
        db.add_all(bookings)
        db.commit()

    print("Datos de ejemplo creados correctamente.")