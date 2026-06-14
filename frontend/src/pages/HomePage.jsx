import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Link as RouterLink } from "react-router-dom";

function HomePage() {
  return (
    <Box>
      <Paper sx={{ textAlign: "center", p: 6 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Bienvenido al Chatbot Inteligente del CEA
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Encuentra información sobre actividades, talleres y eventos del Centro de Extensión Ambiental, e
          inscríbete fácilmente.
        </Typography>
        <Stack direction="row" spacing={2} justifyContent="center">
          <Button variant="contained" component={RouterLink} to="/actividades">
            Ver actividades
          </Button>
          <Button variant="outlined" component={RouterLink} to="/chat">
            Hablar con el chatbot
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}

export default HomePage;
