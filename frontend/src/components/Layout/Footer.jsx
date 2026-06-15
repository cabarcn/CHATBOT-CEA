import { Box, Container, Grid, Link, Stack, Typography } from "@mui/material";
import { Email, LocationOn, Phone } from "@mui/icons-material";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#1b5e20",
        color: "#ffffff",
        py: 6,
        mt: 10,
        borderTop: "1px solid rgba(255, 255, 255, 0.1)",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} sx={{ mb: 4 }}>
          {/* About */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
              Centro de Extensión Ambiental
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9, lineHeight: 1.8 }}>
              Promoviendo educación ambiental y sostenibilidad para un futuro más verde.
            </Typography>
          </Grid>

          {/* Contact Info */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
              Contacto
            </Typography>
            <Stack spacing={1.5}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <LocationOn sx={{ fontSize: "1.2rem", opacity: 0.9 }} />
                <Typography variant="body2">
                  Calle Principal 123, Ñuñoa<br />
                  Santiago, Región Metropolitana
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Phone sx={{ fontSize: "1.2rem", opacity: 0.9 }} />
                <Typography variant="body2">
                  <Link
                    href="tel:+56223456789"
                    sx={{
                      color: "inherit",
                      textDecoration: "none",
                      "&:hover": { textDecoration: "underline" },
                    }}
                  >
                    +56 2 2345 6789
                  </Link>
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Email sx={{ fontSize: "1.2rem", opacity: 0.9 }} />
                <Typography variant="body2">
                  <Link
                    href="mailto:info@cea.cl"
                    sx={{
                      color: "inherit",
                      textDecoration: "none",
                      "&:hover": { textDecoration: "underline" },
                    }}
                  >
                    info@cea.cl
                  </Link>
                </Typography>
              </Box>
            </Stack>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
              Enlaces Rápidos
            </Typography>
            <Stack spacing={1}>
              <Link
                href="/"
                sx={{
                  color: "inherit",
                  textDecoration: "none",
                  opacity: 0.85,
                  "&:hover": { opacity: 1, textDecoration: "underline" },
                }}
              >
                Inicio
              </Link>
              <Link
                href="/actividades"
                sx={{
                  color: "inherit",
                  textDecoration: "none",
                  opacity: 0.85,
                  "&:hover": { opacity: 1, textDecoration: "underline" },
                }}
              >
                Actividades
              </Link>
              <Link
                href="/chat"
                sx={{
                  color: "inherit",
                  textDecoration: "none",
                  opacity: 0.85,
                  "&:hover": { opacity: 1, textDecoration: "underline" },
                }}
              >
                Chatbot
              </Link>
              <Link
                href="/perfil"
                sx={{
                  color: "inherit",
                  textDecoration: "none",
                  opacity: 0.85,
                  "&:hover": { opacity: 1, textDecoration: "underline" },
                }}
              >
                Mi Perfil
              </Link>
            </Stack>
          </Grid>

          {/* Socials */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
              Síguenos
            </Typography>
            <Typography variant="body2" sx={{ mb: 1.5 }}>
              Mantente conectado a través de nuestras redes sociales.
            </Typography>
            <Stack direction="row" spacing={2}>
              <Link
                href="https://facebook.com/CEA_Santiago"
                target="_blank"
                rel="noopener"
                sx={{
                  color: "inherit",
                  textDecoration: "none",
                  opacity: 0.85,
                  "&:hover": { opacity: 1 },
                }}
              >
                Facebook
              </Link>
              <Link
                href="https://instagram.com/CEA_Santiago"
                target="_blank"
                rel="noopener"
                sx={{
                  color: "inherit",
                  textDecoration: "none",
                  opacity: 0.85,
                  "&:hover": { opacity: 1 },
                }}
              >
                Instagram
              </Link>
              <Link
                href="https://twitter.com/CEA_Santiago"
                target="_blank"
                rel="noopener"
                sx={{
                  color: "inherit",
                  textDecoration: "none",
                  opacity: 0.85,
                  "&:hover": { opacity: 1 },
                }}
              >
                Twitter
              </Link>
            </Stack>
          </Grid>
        </Grid>

        {/* Divider */}
        <Box
          sx={{
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            pt: 3,
            textAlign: "center",
          }}
        >
          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            © {year} Centro de Extensión Ambiental. Todos los derechos reservados.
          </Typography>
          <Typography variant="caption" sx={{ opacity: 0.6, display: "block", mt: 1 }}>
            Plataforma de Educación Ambiental Sostenible
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
