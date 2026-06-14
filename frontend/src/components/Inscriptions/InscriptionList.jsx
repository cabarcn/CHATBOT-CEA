import { useEffect, useState } from "react";

import ConfirmationModal from "./ConfirmationModal";
import ErrorAlert from "../Common/ErrorAlert";
import LoadingSpinner from "../Common/LoadingSpinner";
import { INSCRIPTION_STATUS_LABELS } from "../../utils/constants";
import { formatDateTime } from "../../utils/formatters";
import { cancelInscription, getMyInscriptions } from "../../services/inscriptionService";

function InscriptionList() {
  const [inscriptions, setInscriptions] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);

  const loadInscriptions = () => {
    setStatus("loading");
    getMyInscriptions()
      .then((data) => {
        setInscriptions(data.results || data);
        setStatus("succeeded");
      })
      .catch((err) => {
        setError(err.response?.data || { detail: "No se pudieron cargar tus inscripciones." });
        setStatus("failed");
      });
  };

  useEffect(() => {
    loadInscriptions();
  }, []);

  const handleCancel = async () => {
    if (!selected) return;
    await cancelInscription(selected.id);
    setSelected(null);
    loadInscriptions();
  };

  if (status === "loading") return <LoadingSpinner label="Cargando inscripciones..." />;
  if (status === "failed") return <ErrorAlert message={error} />;

  return (
    <div>
      <h2>Mis Inscripciones</h2>
      {inscriptions.length === 0 && <p>Aún no tienes inscripciones registradas.</p>}
      <div className="grid">
        {inscriptions.map((inscription) => (
          <div className="card" key={inscription.id}>
            <h3>{inscription.activity?.title}</h3>
            <p>
              <strong>Fecha:</strong> {formatDateTime(inscription.activity?.start_datetime)}
            </p>
            <p>
              <strong>Estado:</strong> {INSCRIPTION_STATUS_LABELS[inscription.status] || inscription.status}
            </p>
            {inscription.status !== "cancelled" && (
              <button type="button" className="btn btn-outline" onClick={() => setSelected(inscription)}>
                Cancelar inscripción
              </button>
            )}
          </div>
        ))}
      </div>
      <ConfirmationModal
        open={Boolean(selected)}
        inscription={selected}
        onConfirm={handleCancel}
        onCancel={() => setSelected(null)}
      />
    </div>
  );
}

export default InscriptionList;
