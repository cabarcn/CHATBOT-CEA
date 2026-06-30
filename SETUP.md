# Guía de Configuración - Chatbot CEA

## Requisitos previos

- **Python 3.11+**
- **Node.js 20+**
- **PostgreSQL 14+** (opcional para desarrollo local con SQLite)
- **Git**

## Instalación rápida

### 1. Clonar el repositorio

```bash
git clone https://github.com/cabarcn/CHATBOT-CEA.git
cd CHATBOT-CEA
```

### 2. Configurar Backend (Django)

```bash
cd backend

# Crear entorno virtual
python -m venv venv

# Activar entorno virtual
# En Windows:
venv\Scripts\activate
# En macOS/Linux:
source venv/bin/activate

# Instalar dependencias
pip install -r requirements.txt

# Crear archivo .env
cp .env.example .env

# Ejecutar migraciones
python manage.py migrate

# Crear usuario admin (opcional)
python manage.py createsuperuser

# Iniciar servidor
python manage.py runserver
```

El backend estará disponible en `http://localhost:8000`

### 3. Configurar Frontend (React)

En otra terminal:

```bash
cd frontend

# Crear archivo .env
cp .env.example .env

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

El frontend estará disponible en `http://localhost:5173`

## Estructura de archivos

```
CHATBOT-CEA/
├── backend/
│   ├── apps/              # Aplicaciones Django
│   │   ├── auth/         # Autenticación y usuarios
│   │   ├── chatbot/      # Lógica del chatbot
│   │   ├── activities/   # Gestión de actividades
│   │   ├── inscriptions/ # Gestión de inscripciones
│   │   └── content/      # Contenido educativo
│   ├── chatbot_cea/      # Configuración principal
│   ├── requirements.txt  # Dependencias Python
│   ├── manage.py         # CLI de Django
│   ├── .env.example      # Variables de ejemplo
│   └── Dockerfile        # Para Docker
├── frontend/
│   ├── src/
│   │   ├── pages/        # Páginas React
│   │   ├── components/   # Componentes reutilizables
│   │   ├── services/     # Llamadas a API
│   │   └── store/        # Redux store
│   ├── package.json      # Dependencias Node
│   ├── vite.config.js    # Config de Vite
│   ├── .env.example      # Variables de ejemplo
│   └── Dockerfile        # Para Docker
└── README.md             # Este archivo
```

## Variables de Entorno Importantes

### Backend (.env)

- `SECRET_KEY`: Clave secreta de Django (cambiar en producción)
- `DEBUG`: Modo debug (False en producción)
- `DATABASE_URL`: URL de base de datos
- `CORS_ALLOWED_ORIGINS`: Orígenes permitidos para CORS
- `JWT_EXPIRATION_DELTA`: Duración del token JWT (segundos)

### Frontend (.env)

- `VITE_API_BASE_URL`: URL base de la API (ej: http://localhost:8000/api)

## Pruebas

### Backend

```bash
cd backend
pytest
```

### Frontend

```bash
cd frontend
npm run lint
npm run test
```

## Deployment con Docker

```bash
# Construcción
docker compose build

# Ejecución
docker compose up

# En segundo plano
docker compose up -d
```

## Troubleshooting

### Error: "venv not found"
- Verifica que Python 3.11+ esté instalado: `python --version`
- En Windows, usa `python -m venv venv`

### Error: "npm not found"
- Verifica que Node.js esté instalado: `node --version`
- Descarga desde https://nodejs.org/

### Error de base de datos
- El proyecto usa SQLite por defecto en desarrollo
- Para PostgreSQL, configura `DATABASE_URL` en `.env`

### Error CORS
- Verifica que `CORS_ALLOWED_ORIGINS` incluya `http://localhost:5173`

### Puerto en uso
- Backend: Usa `python manage.py runserver 8001` para otro puerto
- Frontend: Usa `npm run dev -- --port 5174`

## Documentación adicional

- API Docs: http://localhost:8000/api/docs/
- Panel Admin: http://localhost:8000/admin/
- README principal: Ver `README.md`
