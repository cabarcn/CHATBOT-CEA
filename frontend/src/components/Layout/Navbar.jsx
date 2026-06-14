import MenuIcon from "@mui/icons-material/Menu";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { Link as RouterLink } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";
import { useAppDispatch } from "../../store/hooks";
import { toggleSidebar } from "../../store/slices/uiSlice";

function Navbar() {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <AppBar position="static">
      <Toolbar sx={{ gap: 2 }}>
        <IconButton
          color="inherit"
          edge="start"
          onClick={() => dispatch(toggleSidebar())}
          sx={{ display: { sm: "none" } }}
          aria-label="abrir menú"
        >
          <MenuIcon />
        </IconButton>
        <Typography
          variant="h6"
          component={RouterLink}
          to="/"
          sx={{ color: "inherit", textDecoration: "none", fontWeight: 700, flexGrow: 1 }}
        >
          Chatbot CEA
        </Typography>
        <Box sx={{ display: { xs: "none", sm: "flex" }, gap: 1, alignItems: "center" }}>
          <Button color="inherit" component={RouterLink} to="/">
            Inicio
          </Button>
          <Button color="inherit" component={RouterLink} to="/actividades">
            Actividades
          </Button>
          <Button color="inherit" component={RouterLink} to="/chat">
            Chatbot
          </Button>
          {isAuthenticated ? (
            <>
              {user?.is_admin && (
                <Button color="inherit" component={RouterLink} to="/admin">
                  Administración
                </Button>
              )}
              <Button color="inherit" component={RouterLink} to="/perfil">
                {user?.full_name || user?.username || "Perfil"}
              </Button>
              <Button color="inherit" variant="outlined" onClick={logout} sx={{ borderColor: "rgba(255,255,255,0.6)" }}>
                Salir
              </Button>
            </>
          ) : (
            <>
              <Button color="inherit" component={RouterLink} to="/login">
                Ingresar
              </Button>
              <Button color="inherit" variant="outlined" component={RouterLink} to="/registro" sx={{ borderColor: "rgba(255,255,255,0.6)" }}>
                Registrarse
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
