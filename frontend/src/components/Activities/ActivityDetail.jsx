import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useParams } from "react-router-dom";

import InscriptionForm from "../Inscriptions/InscriptionForm";
import ErrorAlert from "../Common/ErrorAlert";
import LoadingSpinner from "../Common/LoadingSpinner";
import { ACTIVITY_TYPE_LABELS, TARGET_AUDIENCE_LABELS } from "../../utils/constants";
import { formatDate, formatTime } from "../../utils/formatters";
import { useAuth } from "../../hooks/useAuth";
import { getActivity } from "../../services/activityService";

function ActivityDetail() {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const [activity, setActivity] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState(null);
  const [inscriptionMessage, setInscriptionMessage] = useState(null);

  useEffect(() => {
    let isMounted = true;
    setStatus("loading");
    getActivity(id)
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
  }, [id]);

  const handleInscriptionSuccess = (inscription) => {
    setInscriptionMessage({
      type: "success",
      text: `Te has inscrito correctamente. Código de confirmación: ${inscription.confirmation_code}`,
    });
  };

  if (status === "loading") return <LoadingSpinner label="Cargando actividad..." />;
  if (status === "failed") return <ErrorAlert message={error} />;
  if (!activity) return null;

  return (
    <Paper sx={{ p: 3 }}>
      <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: "wrap" }}>
        <Chip label={ACTIVITY_TYPE_LABELS[activity.type] || activity.type} color="primary" />
        <Chip
          variant="outlined"
          label={TARGET_AUDIENCE_LABELS[activity.target_audience] || activity.target_audience}
        />
      </Stack>
      <Typography variant="h4" component="h2" gutterBottom>
        {activity.title}
      </Typography>
      <Typography variant="body1" paragraph>
        {activity.long_description || activity.description}
      </Typography>
      <Typography variant="body2">
        <strong>Cuándo:</strong> {formatDate(activity.date_start)} {formatTime(activity.time_start)}
        {activity.date_end ? ` — ${formatDate(activity.date_end)} ${formatTime(activity.time_end)}` : ""}
      </Typography>
      <Typography variant="body2">
        <strong>Dónde:</strong> {activity.location}
      </Typography>
      {activity.instructor && (
        <Typography variant="body2">
          <strong>Instructor/a:</strong> {activity.instructor}
        </Typography>
      )}
      {activity.requirements && (
        <Typography variant="body2">
          <strong>Requisitos:</strong> {activity.requirements}
        </Typography>
      )}
      {activity.materials_provided && (
        <Typography variant="body2">
          <strong>Materiales:</strong> {activity.materials_provided}
        </Typography>
      )}
      <Typography variant="body2" sx={{ mb: 2 }}>
        <strong>Cupos disponibles:</strong> {activity.available_cupo}
      </Typography>

      {inscriptionMessage && (
        <Box sx={{ mb: 2 }}>
          <Chip color="success" label={inscriptionMessage.text} sx={{ height: "auto", py: 1, "& .MuiChip-label": { whiteSpace: "normal" } }} />
        </Box>
      )}

      {isAuthenticated ? (
        <InscriptionForm activity={activity} onSuccess={handleInscriptionSuccess} />
      ) : (
        <Typography>Debes iniciar sesión para inscribirte en esta actividad.</Typography>
      )}
    </Paper>
  );
}

export default ActivityDetail;
