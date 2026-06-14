# Chatbot Inteligente para el CEA

Plataforma web con chatbot inteligente, gestión de actividades e inscripciones para el
Centro de Extensión Ambiental (CEA).

## Stack Tecnológico

- **Backend:** Django 4.2 LTS + Django REST Framework 3.14
- **Frontend:** React 18 + Vite
- **Base de datos:** PostgreSQL 14
- **Cache:** Redis 7
- **Autenticación:** JWT (djangorestframework-simplejwt)
- **Email:** Django Anymail
- **Despliegue:** Docker + GitHub Actions

## Estructura del proyecto

```
chatbot-cea/
├── backend/        # API Django REST Framework
├── frontend/       # SPA React + Vite
├── .github/workflows/  # CI/CD
└── docker-compose.yml
```

## Requisitos

- Python 3.11+
- Node.js 20+
- Docker y Docker Compose (para despliegue completo)

## Desarrollo local

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# Edita .env y configura tu base de datos PostgreSQL local
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

### Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

La aplicación quedará disponible en `http://localhost:5173` y la API en
`http://localhost:8000/api/`.

## Pruebas

### Backend

```bash
cd backend
DJANGO_SETTINGS_MODULE=chatbot_cea.test_settings pytest
```

### Frontend

```bash
cd frontend
npm run build
npm run lint
```

## Docker

Para levantar todo el stack (PostgreSQL, Redis, backend y frontend):

```bash
cp backend/.env.example backend/.env
docker compose up --build
```

- Frontend: http://localhost
- Backend API: http://localhost:8000/api/
- Panel de administración Django: http://localhost:8000/admin/

## Principales módulos de la API

| Recurso | Endpoint |
| --- | --- |
| Registro | `POST /api/auth/register/` |
| Login | `POST /api/auth/login/` |
| Logout | `POST /api/auth/logout/` |
| Refresh token | `POST /api/auth/token/refresh/` |
| Perfil | `GET/PATCH /api/users/me/`, `GET/POST /api/users/me/notification-preferences/`, `POST /api/users/me/change-password/` |
| Actividades | `GET/POST /api/activities/` |
| Inscripciones | `GET/POST /api/inscriptions/`, `POST /api/inscriptions/{id}/cancel/`, `POST /api/inscriptions/{id}/mark_attended/` |
| Chatbot | `POST /api/chatbot/message/`, `GET /api/chatbot/history/` |
| Contenido educativo | `GET/POST /api/content/` |
| Reportes (admin) | `GET /api/admin/reports/queries/`, `/activities/`, `/inscriptions/`, `/export/` |
| Documentación | `GET /api/docs/` (Swagger), `GET /api/schema/` |
| Salud | `GET /api/health/` |

## Chatbot

El motor del chatbot (`apps/chatbot/engine.py`) responde basándose en:

1. Saludos y mensajes de ayuda.
2. Consultas sobre actividades próximas (consulta directa a la base de datos, usando
   `Activity.date_start` y `Activity.is_active`).
3. Contenido educativo (`EducationalContent`) administrado desde el panel de
   administración, utilizando coincidencia de palabras clave y similitud de texto.
4. Una respuesta de fallback cuando no se encuentra una coincidencia suficiente.

Cada interacción se registra en `QueryLog` (consulta, respuesta, intent, confianza)
para fines de auditoría y reportes.

## CI/CD

El workflow `ci.yml` ejecuta linting (black, isort, flake8 para el backend; ESLint
para el frontend), pruebas con cobertura (pytest, con subida a Codecov) y build del
frontend en cada push y pull request. El workflow `deploy.yml` construye y publica las
imágenes Docker en GitHub Container Registry y dispara un deploy hook de Render al
hacer push a `main`.
