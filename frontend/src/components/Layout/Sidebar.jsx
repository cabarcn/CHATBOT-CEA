import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Divider from "@mui/material/Divider";
import { NavLink } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { toggleSidebar } from "../../store/slices/uiSlice";

const links = [
  { to: "/", label: "Inicio" },
  { to: "/actividades", label: "Actividades" },
  { to: "/chat", label: "Chatbot" },
];

function Sidebar() {
  const { user, logout } = useAuth();
  const dispatch = useAppDispatch();
  const sidebarOpen = useAppSelector((state) => state.ui.sidebarOpen);

  const close = () => dispatch(toggleSidebar());

  const handleLogout = () => {
    logout();
    close();
  };

  return (
    <Drawer anchor="left" open={sidebarOpen} onClose={close} sx={{ display: { sm: "none" } }}>
      <List sx={{ width: 240 }}>
        {links.map((link) => (
          <ListItemButton key={link.to} component={NavLink} to={link.to} onClick={close}>
            <ListItemText primary={link.label} />
          </ListItemButton>
        ))}

        {user && (
          <>
            <Divider />
            <ListItemButton component={NavLink} to="/perfil" onClick={close}>
              <ListItemText primary="Mi Perfil" />
            </ListItemButton>
            {user.is_admin && (
              <ListItemButton component={NavLink} to="/admin" onClick={close}>
                <ListItemText primary="Administración" />
              </ListItemButton>
            )}
            <ListItemButton onClick={handleLogout} sx={{ color: "#c62828" }}>
              <ListItemText primary="Salir" />
            </ListItemButton>
          </>
        )}

        {!user && (
          <>
            <Divider />
            <ListItemButton component={NavLink} to="/login" onClick={close}>
              <ListItemText primary="Ingresar" />
            </ListItemButton>
            <ListItemButton component={NavLink} to="/registro" onClick={close}>
              <ListItemText primary="Registrarse" />
            </ListItemButton>
          </>
        )}
      </List>
    </Drawer>
  );
}

export default Sidebar;
