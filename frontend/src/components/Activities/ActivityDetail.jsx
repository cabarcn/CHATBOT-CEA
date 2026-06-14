import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import ErrorAlert from "../Common/ErrorAlert";
import LoadingSpinner from "../Common/LoadingSpinner";
import { ACTIVITY_STATUS_LABELS } from "../../utils/constants";
import { formatDateTime } from "../../utils/formatters";
import { useAuth } from "../../hooks/useAuth";
import { getActivity } from "../../services/activityService";
import { createInscription } from "../../services/inscriptionService";

function ActivityDetail() {
  const { slug } = useParams();
  const { isAuthenticated } = useAuth();
  const [activity, setActivity] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState(null);
  const [inscriptionMessage, setInscriptionMessage] = useState(null);

  useEffect(() => {
    let isMounted = true;
    setStatus("loading");
    getActivity(slug)
      .then((data) => {
        if (isMounted) {
          setActivity(data);
          setStatus("succeeded");
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.response?.data || { detail: "No se pudo cargar la actividad." });
          setStatus("failed");
        }
      });
    return () => {
      isMounted = false;
    };
  }, [slug]);

  const handleInscribe = async () => {
    setInscriptionMessage(null);
    try {
      await createInscription(activity.id);
      setInscriptionMessage({ type: "success", text: "Te has inscrito correctamente." });
    } catch (err) {
      setInscriptionMessage({
        type: "error",
        text: err.response?.data?.[0] || err.response?.data?.detail || "No se pudo completar la inscripción.",
      });
    }
  };

  if (status === "loading") return <LoadingSpinner label="Cargando actividad..." />;
  if (status === "failed") return <ErrorAlert message={error} />;
  if (!activity) return null;

  return (
    <div className="card">
      <h2>{activity.title}</h2>
      <p>{activity.description}</p>
      <p>
        <strong>Categoría:</strong> {activity.category?.name || "Sin categoría"}
      </p>
      <p>
        <strong>Cuándo:</strong> {formatDateTime(activity.start_datetime)} - {formatDateTime(activity.end_datetime)}
      </p>
      <p>
        <strong>Dónde:</strong> {activity.location}
      </p>
      <p>
        <strong>Estado:</strong> {ACTIVITY_STATUS_LABELS[activity.status] || activity.status}
      </p>
      {activity.available_spots !== null && (
        <p>
          <strong>Cupos disponibles:</strong> {activity.available_spots}
        </p>
      )}
      {inscriptionMessage && (
        <div className={`alert ${inscriptionMessage.type === "success" ? "alert-success" : "alert-error"}`}>
          {inscriptionMessage.text}
        </div>
      )}
      {isAuthenticated ? (
        <button type="button" className="btn" disabled={activity.is_full} onClick={handleInscribe}>
          {activity.is_full ? "Sin cupos disponibles" : "Inscribirme"}
        </button>
      ) : (
        <p>Debes iniciar sesión para inscribirte en esta actividad.</p>
      )}
    </div>
  );
}

export default ActivityDetail;
