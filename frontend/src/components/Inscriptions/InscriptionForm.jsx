import { useState } from "react";

import ErrorAlert from "../Common/ErrorAlert";
import { createInscription } from "../../services/inscriptionService";

function InscriptionForm({ activity, onSuccess }) {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setError(null);
    try {
      const inscription = await createInscription(activity.id);
      setStatus("succeeded");
      onSuccess?.(inscription);
    } catch (err) {
      setError(err.response?.data || { detail: "No se pudo completar la inscripción." });
      setStatus("failed");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <ErrorAlert message={error} />
      <p>
        Confirma tu inscripción a <strong>{activity.title}</strong>.
      </p>
      <button type="submit" className="btn" disabled={status === "loading" || activity.is_full}>
        {status === "loading" ? "Inscribiendo..." : "Confirmar inscripción"}
      </button>
    </form>
  );
}

export default InscriptionForm;
