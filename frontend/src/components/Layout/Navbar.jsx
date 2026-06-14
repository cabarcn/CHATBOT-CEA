import { Link } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <header
      style={{
        backgroundColor: "var(--color-primary)",
        color: "#fff",
        padding: "12px 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Link to="/" style={{ color: "#fff", fontWeight: 700, fontSize: "18px" }}>
        Chatbot CEA
      </Link>
      <nav style={{ display: "flex", gap: "16px", alignItems: "center" }}>
        <Link to="/" style={{ color: "#fff" }}>
          Inicio
        </Link>
        <Link to="/actividades" style={{ color: "#fff" }}>
          Actividades
        </Link>
        <Link to="/chat" style={{ color: "#fff" }}>
          Chatbot
        </Link>
        {isAuthenticated ? (
          <>
            {user?.is_staff && (
              <Link to="/admin" style={{ color: "#fff" }}>
                Administración
              </Link>
            )}
            <Link to="/perfil" style={{ color: "#fff" }}>
              {user?.first_name || user?.username || "Perfil"}
            </Link>
            <button type="button" className="btn btn-outline" style={{ color: "#fff", borderColor: "#fff" }} onClick={logout}>
              Salir
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: "#fff" }}>
              Ingresar
            </Link>
            <Link to="/registro" style={{ color: "#fff" }}>
              Registrarse
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
