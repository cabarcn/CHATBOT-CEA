import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import { NavLink } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { toggleSidebar } from "../../store/slices/uiSlice";

const links = [
  { to: "/", label: "Inicio" },
  { to: "/actividades", label: "Actividades" },
  { to: "/chat", label: "Chatbot" },
  { to: "/perfil", label: "Mi Perfil" },
];

function Sidebar() {
  const { user } = useAuth();
  const dispatch = useAppDispatch();
  const sidebarOpen = useAppSelector((state) => state.ui.sidebarOpen);

  const close = () => dispatch(toggleSidebar());

  return (
    <Drawer anchor="left" open={sidebarOpen} onClose={close} sx={{ display: { sm: "none" } }}>
      <List sx={{ width: 240 }} onClick={close}>
        {links.map((link) => (
          <ListItemButton key={link.to} component={NavLink} to={link.to}>
            <ListItemText primary={link.label} />
          </ListItemButton>
        ))}
        {user?.is_admin && (
          <ListItemButton component={NavLink} to="/admin">
            <ListItemText primary="Administración" />
          </ListItemButton>
        )}
      </List>
    </Drawer>
  );
}

export default Sidebar;
