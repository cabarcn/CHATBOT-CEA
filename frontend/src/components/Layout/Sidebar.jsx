import { NavLink } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";

const links = [
  { to: "/", label: "Inicio" },
  { to: "/actividades", label: "Actividades" },
  { to: "/chat", label: "Chatbot" },
  { to: "/perfil", label: "Mi Perfil" },
];

function Sidebar() {
  const { user } = useAuth();

  return (
    <aside
      style={{
        width: "220px",
        backgroundColor: "var(--color-surface)",
        borderRight: "1px solid var(--color-border)",
        padding: "16px",
      }}
    >
      <nav style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            style={({ isActive }) => ({
              padding: "8px 12px",
              borderRadius: "var(--radius)",
              color: isActive ? "#fff" : "var(--color-text)",
              backgroundColor: isActive ? "var(--color-primary)" : "transparent",
            })}
          >
            {link.label}
          </NavLink>
        ))}
        {user?.is_staff && (
          <NavLink
            to="/admin"
            style={({ isActive }) => ({
              padding: "8px 12px",
              borderRadius: "var(--radius)",
              color: isActive ? "#fff" : "var(--color-text)",
              backgroundColor: isActive ? "var(--color-primary)" : "transparent",
            })}
          >
            Administración
          </NavLink>
        )}
      </nav>
    </aside>
  );
}

export default Sidebar;
