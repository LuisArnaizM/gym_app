# 🏋️ Gym Booking - Sistema de Gestión de Gimnasio

Una aplicación web completa para la gestión de reservas, servicios y horarios de un gimnasio. Desarrollada con FastAPI en el backend y React + Vite en el frontend.

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Tecnologías](#-tecnologías)
- [Requisitos Previos](#-requisitos-previos)
- [Instalación](#-instalación)
- [Configuración](#-configuración)
- [Uso](#-uso)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [API Endpoints](#-api-endpoints)
- [Contribuir](#-contribuir)
- [Autores](#-autores)

## ✨ Características

### Para Usuarios
- 🔐 Sistema de autenticación y registro
- 📅 Visualización de servicios y horarios disponibles
- 📝 Reserva de clases y actividades
- 👤 Gestión de perfil personal
- 📊 Dashboard con reservas activas

### Para Administradores
- 👥 Gestión de usuarios
- 🏋️ Administración de servicios
- ⏰ Configuración de horarios y disponibilidad
- 📈 Panel de control administrativo
- 📋 Gestión de reservas y capacidad

## 🛠 Tecnologías

### Backend
- **FastAPI** - Framework web moderno y rápido
- **SQLAlchemy** - ORM para Python
- **MySQL 8.0** - Base de datos relacional
- **Pydantic** - Validación de datos
- **Python-Jose** - JWT para autenticación
- **Bcrypt** - Encriptación de contraseñas
- **Docker** - Containerización

### Frontend
- **React 18** - Librería de UI
- **Vite** - Build tool y dev server
- **React Router DOM** - Enrutamiento
- **Ant Design** - Componentes UI
- **Axios** - Cliente HTTP
- **Lucide React** - Iconos
- **SASS** - Preprocesador CSS

## 📦 Requisitos Previos

- **Docker** y **Docker Compose** (recomendado)
- O alternativamente:
  - **Python 3.12+**
  - **Node.js 18+** y **npm**
  - **MySQL 8.0+**

## 🚀 Instalación

### Opción 1: Con Docker (Recomendado)

1. **Clonar el repositorio**
```bash
git clone https://github.com/LuisArnaizM/gym_app.git
cd gym_app
```

2. **Levantar los contenedores**
```bash
cd Backend
docker-compose up -d
```

Esto iniciará:
- MySQL en el puerto 3306
- FastAPI en el puerto 8000

3. **Instalar dependencias del frontend**
```bash
cd ../Front/GymBooking
npm install
```

4. **Iniciar el frontend**
```bash
npm run dev
```

La aplicación estará disponible en:
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:8000`
- Documentación API: `http://localhost:8000/docs`

### Opción 2: Instalación Manual

#### Backend

1. **Crear y activar entorno virtual**
```bash
cd Backend
python -m venv venv
source venv/bin/activate  # En Windows: venv\Scripts\activate
```

2. **Instalar dependencias**
```bash
pip install -r requirements.txt
```

3. **Configurar base de datos MySQL**
Crear una base de datos llamada `db` en MySQL.

4. **Configurar variables de entorno**
Crear un archivo `.env` en la carpeta Backend:
```env
DATABASE_URL=mysql+pymysql://root:tu_password@localhost:3306/db
SECRET_KEY=tu_clave_secreta
```

5. **Iniciar el servidor**
```bash
uvicorn app.main:app --reload
```

#### Frontend

1. **Instalar dependencias**
```bash
cd Front/GymBooking
npm install
```

2. **Configurar variables de entorno**
Crear un archivo `.env` en la carpeta Front/GymBooking:
```env
VITE_API_URL=http://localhost:8000
```

3. **Iniciar el servidor de desarrollo**
```bash
npm run dev
```

## ⚙️ Configuración

### Variables de Entorno del Backend

```env
DATABASE_URL=mysql+pymysql://root:password@host:3306/db
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### Credenciales por Defecto

Al iniciar la aplicación, se crea automáticamente un superusuario:
- **Email:** `admin@admin.com`
- **Contraseña:** `Admin95!`

## 📖 Uso

### Flujo de Usuario

1. **Registro/Login**: Accede a la aplicación y crea una cuenta o inicia sesión
2. **Explorar Servicios**: Navega por los diferentes servicios y actividades del gimnasio
3. **Ver Horarios**: Consulta los horarios disponibles para cada servicio
4. **Realizar Reserva**: Selecciona el servicio y horario deseado
5. **Gestionar Reservas**: Visualiza y administra tus reservas desde el dashboard

### Flujo de Administrador

1. **Acceder al Panel Admin**: Login con credenciales de administrador
2. **Gestionar Servicios**: Crear, editar o eliminar servicios
3. **Configurar Horarios**: Establecer horarios semanales para cada servicio
4. **Administrar Usuarios**: Ver y gestionar usuarios registrados
5. **Gestionar Reservas**: Supervisar y administrar todas las reservas

## 📁 Estructura del Proyecto

```
gym_app/
├── Backend/
│   ├── app/
│   │   ├── crud/              # Operaciones CRUD
│   │   │   ├── appointments.py
│   │   │   ├── bookings.py
│   │   │   ├── services.py
│   │   │   ├── timetable.py
│   │   │   └── users.py
│   │   ├── routers/           # Endpoints de la API
│   │   │   ├── appointments.py
│   │   │   ├── bookings.py
│   │   │   ├── services.py
│   │   │   ├── timetable.py
│   │   │   └── users.py
│   │   ├── utils/             # Utilidades
│   │   │   ├── auth.py        # Autenticación JWT
│   │   │   ├── enums.py       # Enumeraciones
│   │   │   └── security.py    # Seguridad
│   │   ├── database.py        # Configuración de DB
│   │   ├── models.py          # Modelos SQLAlchemy
│   │   ├── schemas.py         # Esquemas Pydantic
│   │   ├── main.py            # Punto de entrada
│   │   └── seed_data.py       # Datos iniciales
│   ├── docker-compose.yml
│   ├── dockerfile
│   └── requirements.txt
│
└── Front/
    └── GymBooking/
        ├── src/
        │   ├── components/    # Componentes reutilizables
        │   ├── pages/         # Páginas de la aplicación
        │   │   ├── Home.jsx
        │   │   ├── Login.jsx
        │   │   ├── Services.jsx
        │   │   ├── ServiceInfo.jsx
        │   │   ├── Dashboard.jsx
        │   │   ├── AdminPanel.jsx
        │   │   └── About.jsx
        │   ├── manager/       # Gestión de estado
        │   ├── styles/        # Estilos CSS/SASS
        │   ├── App.jsx
        │   └── main.jsx
        ├── package.json
        └── vite.config.js
```

## 🔌 API Endpoints

### Autenticación
- `POST /users/login` - Iniciar sesión
- `POST /users/register` - Registrar nuevo usuario

### Usuarios
- `GET /users/` - Listar usuarios (Admin)
- `GET /users/me` - Obtener perfil actual
- `PUT /users/{id}` - Actualizar usuario
- `DELETE /users/{id}` - Eliminar usuario (Admin)

### Servicios
- `GET /services/` - Listar servicios
- `GET /services/{id}` - Obtener servicio específico
- `POST /services/` - Crear servicio (Admin)
- `PUT /services/{id}` - Actualizar servicio (Admin)
- `DELETE /services/{id}` - Eliminar servicio (Admin)

### Horarios
- `GET /timetable/service/{service_id}` - Horarios de un servicio
- `POST /timetable/` - Crear horario (Admin)
- `DELETE /timetable/{id}` - Eliminar horario (Admin)

### Citas
- `GET /appointments/` - Listar citas disponibles
- `GET /appointments/service/{service_id}` - Citas de un servicio
- `POST /appointments/` - Crear cita (Admin)
- `DELETE /appointments/{id}` - Eliminar cita (Admin)

### Reservas
- `GET /bookings/` - Listar reservas
- `GET /bookings/my-bookings` - Mis reservas
- `POST /bookings/` - Crear reserva
- `DELETE /bookings/{id}` - Cancelar reserva

Documentación completa: `http://localhost:8000/docs`

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 👥 Autores

**Grupo 3 - Master en Desarrollo Web**

- Luis Arnaiz - [GitHub](https://github.com/LuisArnaizM)

## 📄 Licencia

Este proyecto es parte de un trabajo académico del Master en Desarrollo Web.

## 🐛 Problemas Conocidos

- Los archivos `__pycache__` deben ser excluidos del control de versiones
- Se recomienda agregar un archivo `.gitignore` apropiado

## 🔜 Próximas Características

- [ ] Sistema de notificaciones por email
- [ ] Integración con pasarela de pago
- [ ] App móvil nativa
- [ ] Sistema de membresías
- [ ] Chat en vivo con soporte
- [ ] Panel de estadísticas avanzadas

---

⭐ Si te ha gustado este proyecto, no olvides darle una estrella en GitHub!