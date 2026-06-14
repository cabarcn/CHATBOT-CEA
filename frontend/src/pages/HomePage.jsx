import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div>
      <div className="card" style={{ textAlign: "center", padding: "40px" }}>
        <h1>Bienvenido al Chatbot Inteligente del CEA</h1>
        <p>
          Encuentra información sobre actividades, talleres y eventos del Centro de Extensión Ambiental, e
          inscríbete fácilmente.
        </p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center", marginTop: "16px" }}>
          <Link to="/actividades" className="btn">
            Ver actividades
          </Link>
          <Link to="/chat" className="btn btn-secondary">
            Hablar con el chatbot
          </Link>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
