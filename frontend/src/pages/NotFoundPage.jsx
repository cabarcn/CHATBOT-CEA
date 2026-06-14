import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { Link as RouterLink } from "react-router-dom";

function NotFoundPage() {
  return (
    <Paper sx={{ textAlign: "center", p: 6 }}>
      <Typography variant="h4" component="h2" gutterBottom>
        404 - Página no encontrada
      </Typography>
      <Typography sx={{ mb: 3 }}>La página que buscas no existe.</Typography>
      <Button variant="contained" component={RouterLink} to="/">
        Volver al inicio
      </Button>
    </Paper>
  );
}

export default NotFoundPage;
