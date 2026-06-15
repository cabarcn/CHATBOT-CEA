import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import {
  GrassOutlined,
  SchoolOutlined,
  ChatOutlined,
  EventNoteOutlined,
} from "@mui/icons-material";
import { Link as RouterLink } from "react-router-dom";

function HomePage() {
  const features = [
    {
      icon: <EventNoteOutlined sx={{ fontSize: "2.5rem" }} />,
      title: "Actividades Variadas",
      description:
        "Talleres, visitas guiadas, webinars y charlas sobre temas ambientales.",
    },
    {
      icon: <ChatOutlined sx={{ fontSize: "2.5rem" }} />,
      title: "Chatbot Disponible 24/7",
      description: "Asistente inteligente para responder tus preguntas en cualquier momento.",
    },
    {
      icon: <SchoolOutlined sx={{ fontSize: "2.5rem" }} />,
      title: "Contenido Educativo",
      description: "Más de 40 preguntas frecuentes y guías sobre educación ambiental.",
    },
    {
      icon: <GrassOutlined sx={{ fontSize: "2.5rem" }} />,
      title: "Por un Futuro Sostenible",
      description: "Únete a nuestra comunidad comprometida con el medio ambiente.",
    },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%)",
          color: "white",
          py: { xs: 6, md: 10 },
          mb: 8,
          borderRadius: "16px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack spacing={3}>
                <Typography
                  variant="h2"
                  component="h1"
                  sx={{
                    fontWeight: 700,
                    fontSize: { xs: "2rem", md: "2.5rem" },
                    lineHeight: 1.2,
                  }}
                >
                  Centro de Extensión Ambiental
                </Typography>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 400,
                    opacity: 0.95,
                    fontSize: { xs: "1rem", md: "1.25rem" },
                    lineHeight: 1.6,
                  }}
                >
                  Descubre actividades educativas, aprende sobre sostenibilidad y únete a una
                  comunidad comprometida con el cuidado del planeta.
                </Typography>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ pt: 2 }}>
                  <Button
                    variant="contained"
                    size="large"
                    component={RouterLink}
                    to="/actividades"
                    sx={{
                      backgroundColor: "#ffffff",
                      color: "#1b5e20",
                      fontWeight: 700,
                      "&:hover": {
                        backgroundColor: "#f0f0f0",
                      },
                    }}
                  >
                    Ver Actividades
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    component={RouterLink}
                    to="/chat"
                    sx={{
                      borderColor: "#ffffff",
                      color: "#ffffff",
                      fontWeight: 700,
                      "&:hover": {
                        backgroundColor: "rgba(255, 255, 255, 0.1)",
                        borderColor: "#ffffff",
                      },
                    }}
                  >
                    Hablar con el Chatbot
                  </Button>
                </Stack>
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Features Grid */}
      <Container maxWidth="lg" sx={{ mb: 10 }}>
        <Typography
          variant="h3"
          component="h2"
          sx={{
            textAlign: "center",
            mb: 6,
            fontWeight: 700,
            fontSize: { xs: "1.75rem", md: "2rem" },
          }}
        >
          ¿Qué puedes hacer aquí?
        </Typography>

        <Grid container spacing={3}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  textAlign: "center",
                  cursor: "pointer",
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0px 12px 24px rgba(46, 125, 50, 0.15)",
                  },
                }}
              >
                <CardContent sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
                  <Box
                    sx={{
                      color: "#2e7d32",
                      mb: 2,
                      display: "flex",
                      justifyContent: "center",
                    }}
                  >
                    {feature.icon}
                  </Box>
                  <Typography variant="h6" component="h3" sx={{ mb: 1, fontWeight: 700 }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#666", lineHeight: 1.6 }}>
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Stats Section */}
      <Box
        sx={{
          background: "#f8f9f8",
          py: 8,
          mb: 8,
          borderRadius: "12px",
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} textAlign="center">
            <Grid item xs={12} sm={4}>
              <Box sx={{ mb: 1 }}>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 700,
                    color: "#2e7d32",
                    fontSize: { xs: "2rem", md: "2.5rem" },
                  }}
                >
                  40+
                </Typography>
              </Box>
              <Typography variant="body1" sx={{ color: "#666" }}>
                Preguntas Frecuentes
              </Typography>
              <Typography variant="body2" sx={{ color: "#999", mt: 1 }}>
                Respuestas sobre educación ambiental
              </Typography>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Box sx={{ mb: 1 }}>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 700,
                    color: "#2e7d32",
                    fontSize: { xs: "2rem", md: "2.5rem" },
                  }}
                >
                  14+
                </Typography>
              </Box>
              <Typography variant="body1" sx={{ color: "#666" }}>
                Actividades
              </Typography>
              <Typography variant="body2" sx={{ color: "#999", mt: 1 }}>
                Cada mes nuevas opciones
              </Typography>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Box sx={{ mb: 1 }}>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 700,
                    color: "#2e7d32",
                    fontSize: { xs: "2rem", md: "2.5rem" },
                  }}
                >
                  Gratis
                </Typography>
              </Box>
              <Typography variant="body1" sx={{ color: "#666" }}>
                Acceso Total
              </Typography>
              <Typography variant="body2" sx={{ color: "#999", mt: 1 }}>
                Sin costo de inscripción
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Container maxWidth="lg" sx={{ mb: 8 }}>
        <Card sx={{ background: "#f1f8f6", p: 4, textAlign: "center" }}>
          <Typography variant="h5" sx={{ mb: 2, fontWeight: 700 }}>
            ¿Listo para aprender sobre sostenibilidad?
          </Typography>
          <Typography variant="body1" sx={{ mb: 3, color: "#666" }}>
            Explora nuestras actividades, haz preguntas al chatbot o crea tu cuenta para inscribirse.
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} justifyContent="center">
            <Button
              variant="contained"
              color="primary"
              size="large"
              component={RouterLink}
              to="/actividades"
            >
              Ver Actividades
            </Button>
            <Button
              variant="outlined"
              color="primary"
              size="large"
              component={RouterLink}
              to="/chat"
            >
              Chatbot
            </Button>
          </Stack>
        </Card>
      </Container>
    </Box>
  );
}

export default HomePage;
