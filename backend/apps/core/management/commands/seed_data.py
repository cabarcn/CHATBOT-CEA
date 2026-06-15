"""
Management command to seed the database with test data.
Generates users, activities, educational content (FAQs), inscriptions, and logs.
Idempotent: uses get_or_create to avoid duplicates.
"""

from datetime import datetime, timedelta
from django.core.management.base import BaseCommand
from django.utils import timezone

from apps.users.models import User, UserNotificationPreferences
from apps.activities.models import Activity
from apps.content.models import EducationalContent
from apps.inscriptions.models import Inscription
from apps.chatbot.models import QueryLog


class Command(BaseCommand):
    help = "Seed the database with test data for development and demonstration."

    def handle(self, *args, **options):
        self.stdout.write(self.style.SUCCESS("[+] Starting data seed..."))

        # Create admin user
        admin_user = self._create_admin_user()

        # Create regular test users
        test_users = self._create_test_users()

        # Create activities
        activities = self._create_activities(admin_user)

        # Create educational content (FAQs)
        content_count = self._create_educational_content()

        # Create inscriptions
        inscriptions_count = self._create_inscriptions(test_users, activities)

        # Create query logs
        logs_count = self._create_query_logs(test_users)

        # Print summary
        self.stdout.write(self.style.SUCCESS("\n[OK] Data seed completed successfully!\n"))
        self.stdout.write(f"[Admin] Admin user: admin@cea.cl / password123\n")
        self.stdout.write(f"[Users] Test users created: {len(test_users)}\n")
        self.stdout.write(f"[Activities] Activities created: {len(activities)}\n")
        self.stdout.write(f"[Content] Educational content (FAQs): {content_count}\n")
        self.stdout.write(f"[Inscriptions] Inscriptions created: {inscriptions_count}\n")
        self.stdout.write(f"[Logs] Chat logs created: {logs_count}\n")

    def _create_admin_user(self):
        """Create or get the admin user."""
        admin, created = User.objects.get_or_create(
            email="admin@cea.cl",
            defaults={
                "username": "admin_cea",
                "full_name": "Administrador CEA",
                "phone": "+56912345678",
                "is_staff": True,
                "is_superuser": True,
                "is_admin": True,
            }
        )
        if created:
            admin.set_password("password123")
            admin.save()
            UserNotificationPreferences.objects.get_or_create(user=admin)
            self.stdout.write(f"[+] Admin user created: {admin.email}")
        return admin

    def _create_test_users(self):
        """Create test users for inscriptions and activity."""
        users_data = [
            {
                "email": "maria@ejemplo.cl",
                "full_name": "María García López",
                "phone": "+56921234567",
            },
            {
                "email": "carlos@ejemplo.cl",
                "full_name": "Carlos Rodríguez Martínez",
                "phone": "+56922234567",
            },
            {
                "email": "laura@ejemplo.cl",
                "full_name": "Laura Morales Flores",
                "phone": "+56923234567",
            },
            {
                "email": "juan@ejemplo.cl",
                "full_name": "Juan Pérez Ríos",
                "phone": "+56924234567",
            },
            {
                "email": "rosa@ejemplo.cl",
                "full_name": "Rosa Sánchez Vera",
                "phone": "+56925234567",
            },
        ]

        users = []
        for user_data in users_data:
            user, created = User.objects.get_or_create(
                email=user_data["email"],
                defaults={
                    "username": user_data["email"].split("@")[0],
                    "full_name": user_data["full_name"],
                    "phone": user_data["phone"],
                }
            )
            if created:
                user.set_password("password123")
                user.save()
                UserNotificationPreferences.objects.get_or_create(user=user)
                self.stdout.write(f"[+] Test user created: {user.email}")
            users.append(user)

        return users

    def _create_activities(self, admin_user):
        """Create activities covering different types and audiences."""
        today = timezone.now().date()

        activities_data = [
            # Workshops
            {
                "title": "Taller: Compostaje Doméstico",
                "description": "Aprende a hacer compostaje en casa",
                "long_description": "En este taller aprenderás técnicas simples y efectivas para compostar residuos orgánicos en tu hogar. Perfecta para jardines urbanos y ambiental conscientes.",
                "date_start": today + timedelta(days=7),
                "date_end": today + timedelta(days=7),
                "time_start": "10:00",
                "time_end": "12:00",
                "location": "Centro de Extensión Ambiental, Calle Principal 123, Santiago",
                "latitude": "-33.4489",
                "longitude": "-70.6693",
                "type": "WORKSHOP",
                "target_audience": "FAMILIES",
                "instructor": "Dr. Roberto Silva",
                "instructor_email": "r.silva@cea.cl",
                "max_capacity": 20,
                "requirements": "Traer un recipiente de 5 litros",
                "materials_provided": "Desechos orgánicos, herramientas básicas",
                "image_url": "https://images.unsplash.com/photo-1559027615-cd2628902d4a?w=500&h=300&fit=crop",
            },
            {
                "title": "Taller: Huerta Urbana Vertical",
                "description": "Cultiva alimentos en espacios pequeños",
                "long_description": "Descubre cómo crear una huerta vertical en tu departamento o balcón. Técnicas de riego, plantas recomendadas y cuidados.",
                "date_start": today + timedelta(days=14),
                "date_end": today + timedelta(days=14),
                "time_start": "15:00",
                "time_end": "17:00",
                "location": "Centro de Extensión Ambiental, Calle Principal 123, Santiago",
                "latitude": "-33.4489",
                "longitude": "-70.6693",
                "type": "WORKSHOP",
                "target_audience": "ADULTS",
                "instructor": "Ing. Patricia Soto",
                "instructor_email": "p.soto@cea.cl",
                "max_capacity": 15,
                "requirements": "Traer macetas o botellas recicladas",
                "materials_provided": "Semillas, tierra, alambre",
                "image_url": "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=500&h=300&fit=crop",
            },
            {
                "title": "Taller: Energías Renovables en el Hogar",
                "description": "Instala paneles solares y reduce tu consumo eléctrico",
                "long_description": "Taller práctico sobre energía solar fotovoltaica, eólica y otras alternativas para tu hogar.",
                "date_start": today + timedelta(days=21),
                "date_end": today + timedelta(days=21),
                "time_start": "09:00",
                "time_end": "11:30",
                "location": "Centro de Extensión Ambiental, Calle Principal 123, Santiago",
                "latitude": "-33.4489",
                "longitude": "-70.6693",
                "type": "WORKSHOP",
                "target_audience": "EVERYONE",
                "instructor": "Eng. Marco Venegas",
                "instructor_email": "m.venegas@cea.cl",
                "max_capacity": 25,
                "requirements": "Conocimiento básico de electricidad",
                "materials_provided": "Placas fotovoltaicas, inversores",
                "image_url": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1d?w=500&h=300&fit=crop",
            },
            {
                "title": "Taller: Reciclaje Creativo",
                "description": "Transforma residuos en objetos útiles",
                "long_description": "Aprende a reutilizar materiales cotidianos para crear arte y objetos funcionales. Apto para todas las edades.",
                "date_start": today + timedelta(days=5),
                "date_end": today + timedelta(days=5),
                "time_start": "14:00",
                "time_end": "16:00",
                "location": "Centro de Extensión Ambiental, Calle Principal 123, Santiago",
                "latitude": "-33.4489",
                "longitude": "-70.6693",
                "type": "WORKSHOP",
                "target_audience": "CHILDREN",
                "instructor": "Dra. Claudia Navarro",
                "instructor_email": "c.navarro@cea.cl",
                "max_capacity": 30,
                "requirements": "Ninguno",
                "materials_provided": "Botellas, papeles, pegamentos, tijeras",
                "image_url": "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=500&h=300&fit=crop",
            },
            # Guided tours
            {
                "title": "Visita Guiada: Flora Nativa de Chile",
                "description": "Recorre nuestro jardín botánico especializado",
                "long_description": "Conoce las principales especies vegetales nativas de Chile, sus características, usos tradicionales y estado de conservación.",
                "date_start": today + timedelta(days=3),
                "date_end": today + timedelta(days=3),
                "time_start": "11:00",
                "time_end": "12:30",
                "location": "Jardín Botánico CEA, Avenida del Bosque 456, Santiago",
                "latitude": "-33.4450",
                "longitude": "-70.6710",
                "type": "GUIDED_TOUR",
                "target_audience": "FAMILIES",
                "instructor": "Biól. Antonio Mendez",
                "instructor_email": "a.mendez@cea.cl",
                "max_capacity": 40,
                "requirements": "Ropa cómoda, zapatos para caminar",
                "materials_provided": "Guía impresa, binoculares",
                "image_url": "https://images.unsplash.com/photo-1501004318186-fb8e0db3c064?w=500&h=300&fit=crop",
            },
            {
                "title": "Visita Guiada: Fauna Local y Conservación",
                "description": "Descubre los animales de nuestra región",
                "long_description": "Recorrido temático sobre fauna local, migración de aves, hábitats y programas de conservación.",
                "date_start": today + timedelta(days=10),
                "date_end": today + timedelta(days=10),
                "time_start": "16:00",
                "time_end": "17:30",
                "location": "Área de Observación de Fauna, Calle Bosque 789, Santiago",
                "latitude": "-33.4520",
                "longitude": "-70.6600",
                "type": "GUIDED_TOUR",
                "target_audience": "TEENAGERS",
                "instructor": "Dr. Sergio Ochoa",
                "instructor_email": "s.ochoa@cea.cl",
                "max_capacity": 25,
                "requirements": "Prismáticos (opcional)",
                "materials_provided": "Guía de aves, mapa de senderos",
                "image_url": "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&h=300&fit=crop",
            },
            {
                "title": "Visita Guiada: Ecosistemas de Agua Dulce",
                "description": "Explora la biodiversidad acuática",
                "long_description": "Conoce los ecosistemas de ríos y lagos chilenos, especies acuáticas nativas y amenazas ambientales.",
                "date_start": today + timedelta(days=17),
                "date_end": today + timedelta(days=17),
                "time_start": "10:00",
                "time_end": "11:30",
                "location": "Laguna Educativa CEA, Camino Rural Km 5, Santiago",
                "latitude": "-33.5000",
                "longitude": "-70.6800",
                "type": "GUIDED_TOUR",
                "target_audience": "TEACHERS",
                "instructor": "Biól. Francisca Torres",
                "instructor_email": "f.torres@cea.cl",
                "max_capacity": 35,
                "requirements": "Apto para grupos de estudiantes",
                "materials_provided": "Redes de muestreo, lentes de aumento",
                "image_url": "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=500&h=300&fit=crop",
            },
            # Webinars
            {
                "title": "Webinar: Cambio Climático y Sus Impactos",
                "description": "Análisis de las últimas tendencias climáticas",
                "long_description": "Webinar online con expertos sobre cambio climático, sus causas, impactos locales y acciones que puedes tomar.",
                "date_start": today + timedelta(days=6),
                "date_end": today + timedelta(days=6),
                "time_start": "19:00",
                "time_end": "20:30",
                "location": "Plataforma Online Zoom",
                "type": "WEBINAR",
                "target_audience": "ADULTS",
                "instructor": "Dr. Fernando López",
                "instructor_email": "f.lopez@cea.cl",
                "max_capacity": 500,
                "requirements": "Conexión a internet, micrófono",
                "materials_provided": "Presentación PDF, enlaces a recursos",
                "image_url": "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop",
            },
            {
                "title": "Webinar: Sostenibilidad Urbana",
                "description": "Ciudades verdes y viviendas sustentables",
                "long_description": "Aprende sobre diseño urbano sostenible, ciudades inteligentes y viviendas ecológicas.",
                "date_start": today + timedelta(days=13),
                "date_end": today + timedelta(days=13),
                "time_start": "18:00",
                "time_end": "19:30",
                "location": "Plataforma Online Zoom",
                "type": "WEBINAR",
                "target_audience": "EVERYONE",
                "instructor": "Arq. Daniela Parra",
                "instructor_email": "d.parra@cea.cl",
                "max_capacity": 300,
                "requirements": "Conexión a internet",
                "materials_provided": "Ejemplos de ciudades, proyectos sostenibles",
                "image_url": "https://images.unsplash.com/photo-1559163853-71e3b0cdc827?w=500&h=300&fit=crop",
            },
            {
                "title": "Webinar: Agua Limpia y Saneamiento",
                "description": "Conservación de recursos hídricos",
                "long_description": "Desafíos globales del agua, técnicas de purificación, ahorro doméstico y proyectos comunitarios.",
                "date_start": today + timedelta(days=20),
                "date_end": today + timedelta(days=20),
                "time_start": "19:30",
                "time_end": "21:00",
                "location": "Plataforma Online Zoom",
                "type": "WEBINAR",
                "target_audience": "FAMILIES",
                "instructor": "Ing. Alexis Valerio",
                "instructor_email": "a.valerio@cea.cl",
                "max_capacity": 250,
                "requirements": "Conexión a internet",
                "materials_provided": "Guía de ahorro, planos de sistemas",
                "image_url": "https://images.unsplash.com/photo-1559056199-641a0ac8b3f4?w=500&h=300&fit=crop",
            },
            # Talks
            {
                "title": "Charla: Biodiversidad de Chile",
                "description": "Conferencia sobre la riqueza biológica nacional",
                "long_description": "Experto disertará sobre los ecosistemas únicos de Chile, endemismo y amenazas actuales.",
                "date_start": today + timedelta(days=8),
                "date_end": today + timedelta(days=8),
                "time_start": "16:00",
                "time_end": "17:00",
                "location": "Auditorio Principal CEA, Calle Principal 123, Santiago",
                "latitude": "-33.4489",
                "longitude": "-70.6693",
                "type": "TALK",
                "target_audience": "ADULTS",
                "instructor": "Dr. Felipe Novoa",
                "instructor_email": "f.novoa@cea.cl",
                "max_capacity": 100,
                "requirements": "Entrada libre",
                "materials_provided": "Presentación multimedia",
                "image_url": "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop",
            },
            {
                "title": "Charla: Jóvenes Emprendedores Verdes",
                "description": "Emprendimientos sostenibles liderados por jóvenes",
                "long_description": "Panel de emprendedores compartiendo sus historias de negocios ecológicos y sostenibles.",
                "date_start": today + timedelta(days=15),
                "date_end": today + timedelta(days=15),
                "time_start": "17:30",
                "time_end": "18:30",
                "location": "Sala Conferencias CEA, Calle Principal 123, Santiago",
                "latitude": "-33.4489",
                "longitude": "-70.6693",
                "type": "TALK",
                "target_audience": "TEENAGERS",
                "instructor": "Varios Expertos",
                "instructor_email": "eventos@cea.cl",
                "max_capacity": 80,
                "requirements": "Registro previo",
                "materials_provided": "Contactos de emprendedores",
                "image_url": "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop",
            },
            # Exhibitions
            {
                "title": "Exposición: Plásticos en Nuestros Océanos",
                "description": "Impacto de la contaminación plástica marina",
                "long_description": "Exposición interactiva sobre cómo el plástico daña la vida marina y qué podemos hacer.",
                "date_start": today - timedelta(days=10),
                "date_end": today + timedelta(days=30),
                "time_start": "09:00",
                "time_end": "17:00",
                "location": "Galería de Exposiciones CEA, Calle Principal 123, Santiago",
                "latitude": "-33.4489",
                "longitude": "-70.6693",
                "type": "EXHIBITION",
                "target_audience": "EVERYONE",
                "instructor": "Curadora: Dra. Marcela Ríos",
                "instructor_email": "m.rios@cea.cl",
                "max_capacity": 200,
                "requirements": "Entrada libre",
                "materials_provided": "Audio guía, brochures",
                "image_url": "https://images.unsplash.com/photo-1559027615-cd2628902d4a?w=500&h=300&fit=crop",
            },
            {
                "title": "Exposición: Arte y Naturaleza",
                "description": "Obras de artistas inspiradas en la naturaleza",
                "long_description": "Exhibición de artes visuales donde el medio es la naturaleza misma o materiales reciclados.",
                "date_start": today - timedelta(days=5),
                "date_end": today + timedelta(days=45),
                "time_start": "10:00",
                "time_end": "18:00",
                "location": "Museo de Arte Ambiental CEA, Avenida del Bosque 456, Santiago",
                "latitude": "-33.4450",
                "longitude": "-70.6710",
                "type": "EXHIBITION",
                "target_audience": "FAMILIES",
                "instructor": "Curador: Prof. Gustavo Mora",
                "instructor_email": "g.mora@cea.cl",
                "max_capacity": 150,
                "requirements": "Entrada Gratuita",
                "materials_provided": "Catálogo, comentarios de artistas",
                "image_url": "https://images.unsplash.com/photo-1561214115-6d2f1b0609fa?w=500&h=300&fit=crop",
            },
        ]

        activities = []
        for activity_data in activities_data:
            activity, created = Activity.objects.get_or_create(
                title=activity_data["title"],
                date_start=activity_data["date_start"],
                defaults={
                    **activity_data,
                    "created_by": admin_user,
                    "is_active": True,
                }
            )
            if created:
                self.stdout.write(f"[+] Activity created: {activity.title}")
            activities.append(activity)

        return activities

    def _create_educational_content(self):
        """Create ~40+ FAQs and educational content."""
        content_data = [
            # General information (7)
            {
                "title": "¿Cuál es la ubicación del CEA?",
                "content_type": "FAQ",
                "category": "Información General",
                "body": "Nos ubicamos en Calle Principal 123, Ñuñoa, Santiago, Región Metropolitana. Puedes llegar en metro (línea 3, estación Los Leones) o en bus desde el centro de Santiago.",
                "keywords": "ubicacion, direccion, donde, localizacion, calle principal, nunoa, santiago",
            },
            {
                "title": "¿Cuál es el horario de atención del CEA?",
                "content_type": "FAQ",
                "category": "Información General",
                "body": "Nuestro horario es de lunes a viernes de 9:00 a 18:00 horas, y sábados de 10:00 a 14:00 horas. Domingos cerrado. Feriados consultar disponibilidad.",
                "keywords": "horario, atencion, abierto, cerrado, martes, miercoles, lunes, viernes",
            },
            {
                "title": "¿Cómo contactarme con el CEA?",
                "content_type": "FAQ",
                "category": "Información General",
                "body": "Puedes contactarnos por teléfono al +56 2 2345 6789, correo a info@cea.cl, o visitarnos en persona. También tenemos redes sociales: @CEA_Santiago en Instagram y Facebook.",
                "keywords": "contacto, telefono, email, correo, llamada, whatsapp, redes sociales",
            },
            {
                "title": "¿Hay estacionamiento en el CEA?",
                "content_type": "FAQ",
                "category": "Información General",
                "body": "Sí, contamos con estacionamiento gratuito con capacidad para 50 vehículos. En caso de actividades especiales con mucha concurrencia, se estaciona en lote alterno cercano.",
                "keywords": "estacionamiento, auto, carro, vehiculo, parqueo, parqueadero, gratuito",
            },
            {
                "title": "¿El CEA es accesible para personas con discapacidad?",
                "content_type": "FAQ",
                "category": "Información General",
                "body": "Sí, somos accesibles. Contamos con rampa para sillas de ruedas, baños adaptados, y estacionamiento para personas con discapacidad. Si requieres adaptaciones especiales, avísanos con anticipación.",
                "keywords": "accesibilidad, discapacidad, silla de ruedas, movilidad, adaptaciones, especiales",
            },
            {
                "title": "¿Puedo traer niños a las actividades?",
                "content_type": "FAQ",
                "category": "Información General",
                "body": "La mayoría de nuestras actividades son aptas para familias. Cada actividad especifica su público objetivo. Hay actividades específicas para niños, otras para adultos. Revisa los detalles de la actividad.",
                "keywords": "ninos, menores, familia, infantil, pequenos, bebes, infancia",
            },
            {
                "title": "¿Hay programas de educación ambiental para escuelas?",
                "content_type": "FAQ",
                "category": "Información General",
                "body": "Sí, ofrecemos programas especiales para grupos de estudiantes y docentes. Contamos con visitas guiadas, talleres y charlas adaptadas al nivel escolar. Solicita información al equipo educativo.",
                "keywords": "escuela, colegio, profesor, docente, estudiantes, educacion, grupos",
            },
            # Activities and inscriptions (8)
            {
                "title": "¿Cómo me inscribo a una actividad?",
                "content_type": "FAQ",
                "category": "Inscripciones",
                "body": "Para inscribirse, debes crear una cuenta en nuestra plataforma con tu email. Luego busca la actividad de tu interés y haz clic en 'Inscribirse'. Recibirás un código de confirmación por email.",
                "keywords": "inscribirse, registro, participar, apuntarse, enroll, enrollarse",
            },
            {
                "title": "¿Necesito registrarse previamente para inscribirme?",
                "content_type": "FAQ",
                "category": "Inscripciones",
                "body": "Sí, necesitas crear una cuenta en la plataforma. Es rápido y gratuito. Solo requiere un email válido y una contraseña. Con tu cuenta podrás ver tu historial y gestionar tus inscripciones.",
                "keywords": "cuenta, registrarse, crear cuenta, registro, perfil, usuario",
            },
            {
                "title": "¿Cuáles son los requisitos para participar en una actividad?",
                "content_type": "FAQ",
                "category": "Inscripciones",
                "body": "Cada actividad tiene requisitos específicos. Algunos talleres requieren llevar materiales, otros ropa cómoda. Lee la descripción de la actividad para conocer qué necesitas llevar o saber.",
                "keywords": "requisitos, materiales, llevar, necesario, equipos, herramientas",
            },
            {
                "title": "¿Cuál es el costo de las actividades?",
                "content_type": "FAQ",
                "category": "Inscripciones",
                "body": "Todas nuestras actividades son completamente GRATUITAS. No hay costo de inscripción ni de participación. Queremos que el acceso a educación ambiental sea para todos.",
                "keywords": "precio, costo, pago, gratis, gratuito, aranceles, dinero",
            },
            {
                "title": "¿Puedo cancelar mi inscripción?",
                "content_type": "FAQ",
                "category": "Inscripciones",
                "body": "Sí, puedes cancelar tu inscripción hasta 24 horas antes de la actividad. Accede a tu perfil, selecciona la inscripción y haz clic en 'Cancelar inscripción'.",
                "keywords": "cancelar, borrar, eliminar, retirar, desapuntar, no asistir",
            },
            {
                "title": "¿Qué pasa si me ausento a una actividad?",
                "content_type": "FAQ",
                "category": "Inscripciones",
                "body": "Si no asistes, tu inscripción quedará marcada como 'No asistió'. Si vas a faltar, te recomendamos cancelar con anticipación para que otros puedan usar ese cupo.",
                "keywords": "inasistencia, no asistencia, faltar, ausencia, no asistio",
            },
            {
                "title": "¿Hay certificados de participación?",
                "content_type": "FAQ",
                "category": "Inscripciones",
                "body": "Sí, después de participar en cualquier actividad recibirás un certificado de asistencia en formato digital. Está disponible en tu perfil en la plataforma.",
                "keywords": "certificado, diploma, constancia, documento, comprobante",
            },
            # Content and learning (9)
            {
                "title": "¿Qué temas enseña el CEA?",
                "content_type": "FAQ",
                "category": "Contenido Educativo",
                "body": "Nuestros temas incluyen: biodiversidad chilena, cambio climático, energías renovables, huerta urbana, compostaje, reciclaje, conservación marina, agua, fauna y flora nativa, y sostenibilidad urbana.",
                "keywords": "temas, materias, contenido, asignaturas, topicos, educacion",
            },
            {
                "title": "¿Hay talleres de compostaje?",
                "content_type": "FAQ",
                "category": "Contenido Educativo",
                "body": "Sí, ofrecemos el taller 'Compostaje Doméstico' donde aprenderás a hacer compostaje en casa. Es ideal para reducir residuos y crear humus natural para plantas.",
                "keywords": "compostaje, composting, residuos, organicos, basura, humus",
            },
            {
                "title": "¿Cómo puedo crear una huerta urbana?",
                "content_type": "FAQ",
                "category": "Contenido Educativo",
                "body": "Nuestro taller 'Huerta Urbana Vertical' te enseña a cultivar en espacios pequeños como departamentos o balcones. Cubrimos riego, plantas recomendadas y cuidados básicos.",
                "keywords": "huerta, cultivo, agricultura urbana, plantas, hortalizas, balcon",
            },
            {
                "title": "¿Qué son las energías renovables?",
                "content_type": "FAQ",
                "category": "Contenido Educativo",
                "body": "Las energías renovables (solar, eólica, hidroeléctrica) son fuentes limpias e infinitas. En nuestro webinar aprendes cómo instalar paneles solares en casa y reducir tu consumo eléctrico.",
                "keywords": "energia renovable, solar, eolica, paneles, electricidad, sustentabilidad",
            },
            {
                "title": "¿Por qué el cambio climático es importante?",
                "content_type": "FAQ",
                "category": "Contenido Educativo",
                "body": "El cambio climático afecta nuestro planeta: temperaturas, lluvia, ecosistemas. Participa en nuestro webinar para entender sus impactos locales y qué puedes hacer.",
                "keywords": "cambio climatico, calentamiento global, clima, emision, carbono",
            },
            {
                "title": "¿Cómo reciclar correctamente?",
                "content_type": "FAQ",
                "category": "Contenido Educativo",
                "body": "Nuestro programa de reciclaje enseña qué se recicla (plástico, vidrio, papel) y cómo hacerlo. Visitamos centros de acopio y explicamos el proceso completo.",
                "keywords": "reciclaje, basura, plastico, vidrio, papel, desechos",
            },
            {
                "title": "¿Qué aves nativas viven cerca de Santiago?",
                "content_type": "GUIDE",
                "category": "Contenido Educativo",
                "body": "En el área metropolitana encontramos especies como la tórtola, el tilcara, el jilguero, el picaflor gigante y el loro tricahue. Participa en nuestras visitas guiadas de observación.",
                "keywords": "aves, pajaro, fauna, observacion, ornitologia, especies",
            },
            {
                "title": "¿Cuáles son las plantas nativas de Chile?",
                "content_type": "GUIDE",
                "category": "Contenido Educativo",
                "body": "Chile tiene flora única: el alerce, el araucaria, quillay, espino, litré y muchas flores nativas. Visita nuestro jardín botánico para conocerlas en persona.",
                "keywords": "plantas nativas, flora, arboles, flores, botanica, vegetacion",
            },
            # Chatbot and technical (5)
            {
                "title": "¿Cómo funciona el chatbot?",
                "content_type": "FAQ",
                "category": "Plataforma",
                "body": "Nuestro chatbot responde preguntas sobre actividades, contenido educativo e información general del CEA. Está disponible 24/7. Escribe tu pregunta de forma natural.",
                "keywords": "chatbot, asistente, bot, automatico, inteligencia artificial, respuestas",
            },
            {
                "title": "¿Puedo contactar al CEA a través del chatbot?",
                "content_type": "FAQ",
                "category": "Plataforma",
                "body": "El chatbot responde preguntas comunes. Para consultas específicas, usa el formulario de contacto o llama directamente al +56 2 2345 6789.",
                "keywords": "contacto, consulta, pregunta, soporte, ayuda, comunicacion",
            },
            {
                "title": "¿Cómo cambio mi contraseña?",
                "content_type": "FAQ",
                "category": "Plataforma",
                "body": "En tu perfil, selecciona 'Cambiar Contraseña'. Ingresa tu contraseña actual y la nueva. Las contraseñas deben tener al menos 8 caracteres.",
                "keywords": "contrasena, password, seguridad, cambiar, reset, olvidar",
            },
            {
                "title": "¿Puedo editar mis datos personales?",
                "content_type": "FAQ",
                "category": "Plataforma",
                "body": "Sí, en tu perfil puedes actualizar nombre, teléfono y preferencias de notificaciones. Email no puede cambiarse por razones de seguridad.",
                "keywords": "perfil, datos, personal, editar, actualizar, modificar",
            },
            {
                "title": "¿Cómo gestiono mis preferencias de notificaciones?",
                "content_type": "FAQ",
                "category": "Plataforma",
                "body": "En tu perfil, sección 'Preferencias de Notificaciones', elige qué emails y recordatorios quieres recibir. Puedes desactivar notificaciones cuando quieras.",
                "keywords": "notificaciones, email, recordatorio, preferencias, alertas",
            },
            # Environmental topics (12)
            {
                "title": "¿Cuál es el impacto del plástico en los océanos?",
                "content_type": "ARTICLE",
                "category": "Temas Ambientales",
                "body": "Millones de toneladas de plástico llegan a los océanos cada año, dañando ecosistemas marinos. Los peces, aves y mamíferos ingieren plástico por error. Visita nuestra exposición para aprender más.",
                "keywords": "plastico, oceano, mar, contaminacion, marino, pescado",
            },
            {
                "title": "¿Cómo ahorrar agua en casa?",
                "content_type": "GUIDE",
                "category": "Temas Ambientales",
                "body": "Tips para ahorrar agua: duchas cortas, cerrar grifo, reparar fugas, usar inodoros de bajo consumo. Nuestro webinar detalla estas y más estrategias.",
                "keywords": "agua, ahorrar, grifo, fuga, consumo, domestico",
            },
            {
                "title": "¿Qué es la huella de carbono?",
                "content_type": "ARTICLE",
                "category": "Temas Ambientales",
                "body": "Tu huella de carbono es la cantidad de gases de efecto invernadero que emites (transporte, energía, consumo). Conocerla te ayuda a vivir más sostenible.",
                "keywords": "huella carbono, emisiones, efecto invernadero, co2, sustentable",
            },
            {
                "title": "¿Cuál es la diferencia entre compostaje y reciclaje?",
                "content_type": "GUIDE",
                "category": "Temas Ambientales",
                "body": "Reciclaje transforma residuos (plástico, vidrio, papel) en nuevos productos. Compostaje descompone residuos orgánicos en abono. Ambos reducen residuos en rellenos sanitarios.",
                "keywords": "compostaje, reciclaje, residuos, organico, inorganico",
            },
            {
                "title": "¿Por qué es importante la biodiversidad?",
                "content_type": "ARTICLE",
                "category": "Temas Ambientales",
                "body": "La biodiversidad asegura ecosistemas saludables. Polinización, control de plagas, producción de alimentos dependen de especies diversas. Su pérdida amenaza nuestra supervivencia.",
                "keywords": "biodiversidad, ecosistema, especies, naturaleza, extincion",
            },
            {
                "title": "¿Qué es el cambio climático?",
                "content_type": "ARTICLE",
                "category": "Temas Ambientales",
                "body": "El cambio climático es el aumento de temperatura global por emisiones de gases de efecto invernadero. Causas principales: combustibles fósiles, deforestación, ganadería. Impacto: sequías, inundaciones, olas de calor.",
                "keywords": "cambio climatico, calentamiento, temperatura, clima, emision",
            },
            {
                "title": "¿Cómo contribuir a la sostenibilidad?",
                "content_type": "GUIDE",
                "category": "Temas Ambientales",
                "body": "Acciones simples: usar transporte público, reciclar, ahorrar energía, consumir localmente, reducir plástico. Cada acción cuenta. Participa en talleres para aprender más.",
                "keywords": "sostenibilidad, sustentable, ecologico, verde, ambiental",
            },
            {
                "title": "¿Qué son los ecosistemas de agua dulce?",
                "content_type": "ARTICLE",
                "category": "Temas Ambientales",
                "body": "Ríos, lagos, humedales son ecosistemas de agua dulce. Albergan especies únicas y son vitales para humanos y fauna. Participa en nuestra visita guiada para explorarlos.",
                "keywords": "agua dulce, rio, lago, humedal, ecosistema, acuatico",
            },
            {
                "title": "¿Cuál es el rol de los bosques?",
                "content_type": "ARTICLE",
                "category": "Temas Ambientales",
                "body": "Los bosques absorben CO2, generan oxígeno, previenen erosión, albergan fauna y proveen recursos. Chile tiene bosques únicos en peligro. Conoce el trabajo de conservación.",
                "keywords": "bosque, arbol, deforestacion, selva, floresta, maderas",
            },
            {
                "title": "¿Qué hacer con residuos electrónicos?",
                "content_type": "GUIDE",
                "category": "Temas Ambientales",
                "body": "Electrónicos viejos contienen metales tóxicos. No deben ir a basura. Lleva a centros de reciclaje especializados. El CEA mantiene un listado de opciones locales.",
                "keywords": "electronico, basura electronica, reciclaje, computadora, celular",
            },
            {
                "title": "¿Es importante el voluntariado ambiental?",
                "content_type": "ARTICLE",
                "category": "Temas Ambientales",
                "body": "El voluntariado multiplica esfuerzos de conservación: limpiezas de playas, reforestación, monitoreo de fauna. Únete a nuestros programas de voluntariado.",
                "keywords": "voluntario, voluntariado, ayuda, participacion, comunitario",
            },
            # Promotions and special programs (6)
            {
                "title": "¿Existe un programa de voluntariado?",
                "content_type": "FAQ",
                "category": "Programas Especiales",
                "body": "Sí, ofrecemos programas de voluntariado en reforestación, limpiezas de ecosistemas y educación ambiental. Contacta a voluntarios@cea.cl para unirte.",
                "keywords": "voluntario, voluntariado, participacion, ayuda, comunitario, donacion",
            },
            {
                "title": "¿Puedo donar al CEA?",
                "content_type": "FAQ",
                "category": "Programas Especiales",
                "body": "Sí, aceptamos donaciones para financiar nuestros programas. Puedes donar online, por transferencia o en efectivo. Todas las donaciones son deducibles de impuestos.",
                "keywords": "donacion, donar, contribuir, aporte, fondos, dinero",
            },
            {
                "title": "¿Existe biblioteca ambiental?",
                "content_type": "FAQ",
                "category": "Programas Especiales",
                "body": "Sí, tenemos una biblioteca especializada en temas ambientales con cientos de libros, revistas y documentos. Acceso gratuito para socios y estudiantes.",
                "keywords": "biblioteca, libros, lectura, documentos, referencias, recurso",
            },
            {
                "title": "¿Qué ofertas especiales hay para grupos?",
                "content_type": "FAQ",
                "category": "Programas Especiales",
                "body": "Ofrecemos programas especiales para escuelas, universidades y grupos. Descuentos para grupos de 10 o más personas. Contacta eventos@cea.cl.",
                "keywords": "grupo, descuento, especial, escuela, colegio, universitario",
            },
            {
                "title": "¿Cuáles son las certificaciones del CEA?",
                "content_type": "FAQ",
                "category": "Programas Especiales",
                "body": "Somos certificados como Centro de Educación Ambiental por el Ministerio del Medio Ambiente. Ofrecemos programas avalados y contribuimos a la sostenibilidad nacional.",
                "keywords": "certificacion, avalado, reconocimiento, gobierno, oficial",
            },
            {
                "title": "¿Hay políticas de seguridad e higiene?",
                "content_type": "FAQ",
                "category": "Programas Especiales",
                "body": "Sí, seguimos estrictos protocolos de seguridad e higiene. Todos nuestros espacios son sanitizados. En actividades outdoor usamos equipos de protección.",
                "keywords": "seguridad, higiene, proteccion, sanitizacion, seguro, salud",
            },
        ]

        content_count = 0
        for idx, content in enumerate(content_data, 1):
            _, created = EducationalContent.objects.get_or_create(
                title=content["title"],
                defaults={
                    **content,
                    "is_published": True,
                    "order": idx,
                }
            )
            if created:
                content_count += 1

        self.stdout.write(f"[+] Educational content created: {content_count} entries")
        return content_count

    def _create_inscriptions(self, test_users, activities):
        """Create sample inscriptions with various statuses."""
        from apps.inscriptions.models import Inscription

        inscriptions_data = [
            (0, 0, "CONFIRMED"),
            (0, 1, "CONFIRMED"),
            (0, 5, "ATTENDED"),
            (1, 2, "PENDING"),
            (1, 3, "CONFIRMED"),
            (2, 4, "CONFIRMED"),
            (2, 6, "CANCELLED"),
            (3, 7, "ATTENDED"),
            (3, 8, "CONFIRMED"),
            (4, 9, "CONFIRMED"),
            (4, 10, "PENDING"),
        ]

        inscriptions_count = 0
        for user_idx, activity_idx, status in inscriptions_data:
            try:
                user = test_users[user_idx]
                activity = activities[activity_idx]

                inscription, created = Inscription.objects.get_or_create(
                    user=user,
                    activity=activity,
                    defaults={"status": status}
                )

                if created:
                    activity.reserve_cupo()
                    if status == "ATTENDED":
                        inscription.mark_attended()
                    elif status == "CANCELLED":
                        inscription.cancel("Test cancellation")
                    inscriptions_count += 1
            except Exception as e:
                self.stdout.write(f"[!] Warning creating inscription: {e}")

        self.stdout.write(f"[+] Inscriptions created: {inscriptions_count}")
        return inscriptions_count

    def _create_query_logs(self, test_users):
        """Create sample chatbot query logs."""
        sample_queries = [
            ("hola", "Greeting", 1.0),
            ("ayuda", "Help", 1.0),
            ("proximas actividades", "Activities", 0.95),
            ("compostaje", "Content", 0.8),
            ("como ahorrar agua", "Content", 0.75),
        ]

        logs_count = 0
        for query, intent, confidence in sample_queries:
            for user in test_users[:2]:
                _, created = QueryLog.objects.get_or_create(
                    query_text=query,
                    user=user,
                    intent=intent,
                    defaults={
                        "response_text": "Sample response",
                        "confidence": confidence,
                        "session_id": f"session_{user.id}",
                    }
                )
                if created:
                    logs_count += 1

        self.stdout.write(f"[+] Query logs created: {logs_count}")
        return logs_count
