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
            # Usuario con rol ADMIN
            User(
                name="Admin User",
                email="admin_user@example.com",
                phone="1234567892",
                password=hash_password("admin123"),
                role="ADMIN",
            ),
            # Usuario con rol MANAGER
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

    # Crear servicios de ejemplo
    if not db.query(Service).first():
        services = [
            Service(
                name=f"Service {i}",
                desc=f"Description for service {i}",
                price=random.uniform(10.0, 100.0),
                capacity=random.randint(5, 30),
                duration_hours=random.randint(1, 2),
                url_image=f"https://example.com/service{i}.jpg",
                url_profile=f"https://example.com/service{i}-profile.jpg",
            )
            for i in range(1, 11)  # Crear 10 servicios
        ]
        db.add_all(services)
        db.commit()

    # Crear horarios (Timetable) de ejemplo
    if not db.query(Timetable).first():
        timetables = []
        for service_id in range(1, 11):  # Para cada servicio
            for day_of_week in range(1, 8):  # Para cada día de la semana (1 = Lunes, 7 = Domingo)
                timetables.append(
                    Timetable(
                        service_id=service_id,
                        day_of_week=day_of_week,
                        start_time="08:00",
                        end_time="18:00",  # Horario de 8:00 a 18:00
                    )
                )
        db.add_all(timetables)
        db.commit()

    # Crear citas de ejemplo
    if not db.query(Appointment).first():
        appointments = [
            Appointment(
                service_id=random.randint(1, 10),  # Asegúrate de que el ID esté dentro del rango de servicios creados
                start=datetime.now() + timedelta(days=i),
                end=datetime.now() + timedelta(days=i, hours=random.randint(1, 2)),
            )
            for i in range(1, 31)  # Crear 30 citas
        ]
        db.add_all(appointments)
        db.commit()

    # Crear reservas de ejemplo
    if not db.query(Booking).first():
        bookings = [
            Booking(
                appointment_id=random.randint(1, 30),
                user_id=random.randint(1, 4),  # Asegúrate de que el ID esté dentro del rango de usuarios creados
                num_attendees=random.randint(1, 5),
            )
            for i in range(1, 51)  # Crear 50 reservas
        ]
        db.add_all(bookings)
        db.commit()

    print("Datos de ejemplo creados correctamente.")