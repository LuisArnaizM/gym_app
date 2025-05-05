from sqlalchemy.orm import Session
from app.models import User, Service, Appointment, Booking, BookingStatus
from app.utils.security import hash_password
from datetime import datetime, timedelta
import random

def seed_data(db: Session):
    # Crear usuarios de ejemplo
    if not db.query(User).first():
        users = [
            User(
                name=f"User {i}",
                email=f"user{i}@example.com",
                phone=f"12345678{i:02d}",
                password=hash_password(f"password{i}"),
                role="USER" if i % 2 == 0 else "ADMIN",
            )
            for i in range(1, 21)  # Crear 20 usuarios
        ]
        db.add_all(users)
        db.commit()

    # Crear servicios de ejemplo
    if not db.query(Service).first():
        services = [
            Service(
                name=f"Service {i}",
                desc=f"Description for service {i}",
                status=True if i % 2 == 0 else False,
                price=random.uniform(10.0, 100.0),
                capacity=random.randint(5, 30),
                duration_seg=random.randint(1800, 7200),
                url_image=f"https://example.com/service{i}.jpg",
                url_profile=f"https://example.com/service{i}-profile.jpg",
            )
            for i in range(1, 11)  # Crear 10 servicios
        ]
        db.add_all(services)
        db.commit()

    # Crear citas de ejemplo
    if not db.query(Appointment).first():
        appointments = [
            Appointment(
                service_id=random.randint(1, 10),
                start=datetime.now() + timedelta(days=i),
                end=datetime.now() + timedelta(days=i, hours=1),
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
                user_id=random.randint(1, 20),
                booking_status=random.choice(
                    [BookingStatus.Aprobada, BookingStatus.Pendiente, BookingStatus.Cancelada]
                ),
                num_attendees=random.randint(1, 5),
                custom_fields=f'{{"notes": "Example note {i}"}}',
            )
            for i in range(1, 51)  # Crear 50 reservas
        ]
        db.add_all(bookings)
        db.commit()

    print("Datos de ejemplo creados correctamente.")