from sqlalchemy.orm import Session
from app.models import User, Service, Appointment, Booking, Timetable
from app.utils.security import hash_password
from datetime import datetime, timedelta
import random
from decouple import config
from random import randint, choice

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
                        start_time=f"{random.randint(8, 16):02}:00",  # Horarios entre 08:00 y 16:00
                    )
                )
        db.add_all(timetables)
        db.commit()


    # Crear citas (Appointments) de ejemplo basadas en los horarios del Timetable
    if not db.query(Appointment).first():
        appointments = []
        timetables = db.query(Timetable).all()
        today = datetime.now()

        for timetable in timetables:
            # Calcular la fecha del próximo día correspondiente al day_of_week del Timetable
            current_weekday = today.weekday() + 1  # weekday() devuelve 0 para lunes, sumamos 1 para que sea compatible con day_of_week
            days_until_timetable = (timetable.day_of_week - current_weekday) % 7
            appointment_date = today + timedelta(days=days_until_timetable)

            # Convertir el horario del Timetable en un datetime para la fecha calculada
            start_hour, start_minute = map(int, timetable.start_time.split(":"))
            start_datetime = appointment_date.replace(
                hour=start_hour,
                minute=start_minute,
                second=0,
                microsecond=0
            )

            # Calcular el end_time usando la duración del servicio
            service = db.query(Service).filter(Service.id == timetable.service_id).first()
            if not service:
                continue  # Saltar si el servicio no existe
            end_datetime = start_datetime + timedelta(hours=service.duration_hours)

            # Crear el Appointment
            appointments.append(
                Appointment(
                    service_id=timetable.service_id,
                    start=start_datetime,
                    end=end_datetime,
                )
            )

        db.add_all(appointments)
        db.commit()
    # Crear reservas (Bookings) de ejemplo
    if not db.query(Booking).first():
        bookings = [
            Booking(
                appointment_id=random.randint(1, len(appointments)),  # Asegúrate de que el ID esté dentro del rango de citas creadas
                user_id=random.randint(1, 4),  # Asegúrate de que el ID esté dentro del rango de usuarios creados
                num_attendees=random.randint(1, 5),
            )
            for i in range(1, 51)  # Crear 50 reservas
        ]
        db.add_all(bookings)
        db.commit()

    print("Datos de ejemplo creados correctamente.")