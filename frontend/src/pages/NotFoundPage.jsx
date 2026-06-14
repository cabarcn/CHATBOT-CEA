import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="card" style={{ textAlign: "center" }}>
      <h2>404 - Página no encontrada</h2>
      <p>La página que buscas no existe.</p>
      <Link to="/" className="btn">
        Volver al inicio
      </Link>
    </div>
  );
}

export default NotFoundPage;
