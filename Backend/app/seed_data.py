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
            Service(name="CrossFit Funcional", desc="Entrenamientos de alta intensidad enfocados en mejorar fuerza, resistencia y potencia con ejercicios funcionales. Ideal para quienes buscan superarse y mantenerse en forma", price=15.0, capacity=20, duration_hours=1, url_image="https://example.com/crossfit.jpg"),
            Service(name="Yoga Dinámico", desc="Sesiones fluidas que combinan fuerza, flexibilidad y respiración para mejorar el equilibrio cuerpo-mente. Apto para todos los niveles", price=20.0, capacity=25, duration_hours=1, url_image="https://example.com/yoga.jpg"),
            Service(name="Boxeo Fitness", desc="Clase intensa y divertida que combina golpes, desplazamientos y ejercicios de tonificación. Mejora tu coordinación, quema calorías y libera estrés", price=10.0, capacity=18, duration_hours=1, url_image="https://example.com/boxeo-fitness.jpg"),
            Service(name="Zumba", desc="Entrena bailando al ritmo de la música latina y actual. Quema calorías y diviértete con coreografías fáciles y enérgicas", price=25.0, capacity=30, duration_hours=1, url_image="https://example.com/zumba.jpg"),
            Service(name="Pilates", desc="Entrenamiento de bajo impacto que mejora postura, flexibilidad y fuerza del core mediante ejercicios controlados y precisos", price=5.0, capacity=25, duration_hours=1, url_image="https://example.com/pilates.jpg"),
            Service(name="Spinning", desc="Entrenamiento cardiovascular sobre bicicleta estática con música motivadora. Mejora tu resistencia, quema calorías y fortalece piernas y glúteos en un ambiente lleno de energía", price=5.0, capacity=20, duration_hours=1, url_image="https://example.com/spinning.jpg"),
        ]   
        db.add_all(services)
        db.commit()

    # Crear horarios (Timetable) de ejemplo
    if not db.query(Timetable).first():
        timetables = []
        opening_hour = 8
        closing_hour = 22
        services = db.query(Service).all()

        for service in services:
            for day_of_week in range(1, 8):  # Lunes a Domingo
                for hour in range(opening_hour, closing_hour):  # Horas de apertura
                    timetables.append(
                        Timetable(
                            service_id=service.id,
                            day_of_week=day_of_week,
                            start_time=f"{hour:02}:00",
                            end_time=f"{hour + 1:02}:00",
                        )
                    )
        db.add_all(timetables)
        db.commit()

    # Crear citas (Appointments) basadas en los horarios
    if not db.query(Appointment).first():
        appointments = []
        timetables = db.query(Timetable).all()
        today = datetime.now()

        for timetable in timetables:
            current_weekday = today.weekday() + 1
            days_until_timetable = (timetable.day_of_week - current_weekday) % 7
            appointment_date = today + timedelta(days=days_until_timetable)

            start_hour, start_minute = map(int, timetable.start_time.split(":"))
            start_datetime = appointment_date.replace(
                hour=start_hour,
                minute=start_minute,
                second=0,
                microsecond=0
            )

            end_hour, end_minute = map(int, timetable.end_time.split(":"))
            end_datetime = appointment_date.replace(
                hour=end_hour,
                minute=end_minute,
                second=0,
                microsecond=0
            )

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