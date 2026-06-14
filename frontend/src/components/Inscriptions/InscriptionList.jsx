import { useEffect, useState } from "react";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";

import ConfirmationModal from "./ConfirmationModal";
import ErrorAlert from "../Common/ErrorAlert";
import LoadingSpinner from "../Common/LoadingSpinner";
import { INSCRIPTION_STATUS_COLORS, INSCRIPTION_STATUS_LABELS } from "../../utils/constants";
import { formatDate, formatTime } from "../../utils/formatters";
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
      <Typography variant="h5" component="h2" gutterBottom>
        Mis Inscripciones
      </Typography>
      {inscriptions.length === 0 && <Typography>Aún no tienes inscripciones registradas.</Typography>}
      <Grid container spacing={2}>
        {inscriptions.map((inscription) => (
          <Grid item xs={12} sm={6} md={4} key={inscription.id}>
            <Card>
              <CardContent>
                <Typography variant="h6" component="h3" gutterBottom>
                  {inscription.activity?.title}
                </Typography>
                <Typography variant="body2">
                  <strong>Fecha:</strong> {formatDate(inscription.activity?.date_start)}{" "}
                  {formatTime(inscription.activity?.time_start)}
                </Typography>
                <Typography variant="body2">
                  <strong>Código de confirmación:</strong> {inscription.confirmation_code}
                </Typography>
                <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                  <Chip
                    size="small"
                    label={INSCRIPTION_STATUS_LABELS[inscription.status] || inscription.status}
                    color={INSCRIPTION_STATUS_COLORS[inscription.status] || "default"}
                  />
                </Stack>
              </CardContent>
              {inscription.status !== "cancelled" && (
                <CardActions>
                  <Button size="small" variant="outlined" onClick={() => setSelected(inscription)}>
                    Cancelar inscripción
                  </Button>
                </CardActions>
              )}
            </Card>
          </Grid>
        ))}
      </Grid>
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
