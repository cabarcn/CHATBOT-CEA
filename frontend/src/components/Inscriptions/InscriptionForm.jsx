import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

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
    <Box component="form" onSubmit={handleSubmit}>
      <ErrorAlert message={error} />
      <Typography variant="body2" sx={{ mb: 2 }}>
        Confirma tu inscripción a <strong>{activity.title}</strong>.
      </Typography>
      <Button type="submit" variant="contained" disabled={status === "loading" || activity.is_full}>
        {status === "loading" ? "Inscribiendo..." : activity.is_full ? "Sin cupos disponibles" : "Confirmar inscripción"}
      </Button>
    </Box>
  );
}

export default InscriptionForm;
