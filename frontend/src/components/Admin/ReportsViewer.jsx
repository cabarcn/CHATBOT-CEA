import { useEffect, useState } from "react";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";

import ErrorAlert from "../Common/ErrorAlert";
import LoadingSpinner from "../Common/LoadingSpinner";
import { API_BASE_URL } from "../../utils/constants";
import { getActivityReports, getExportUrl, getInscriptionReports, getQueryReports } from "../../services/reportService";

function ReportsViewer() {
  const [reports, setReports] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([getQueryReports(), getActivityReports(), getInscriptionReports()])
      .then(([queries, activities, inscriptions]) => {
        setReports({ queries, activities, inscriptions });
      })
      .catch((err) => {
        setError(err.response?.data || { detail: "No se pudieron cargar los reportes." });
      });
  }, []);

  if (error) return <ErrorAlert message={error} />;
  if (!reports) return <LoadingSpinner label="Cargando reportes..." />;

  return (
    <div>
      <Typography variant="h5" component="h2" gutterBottom>
        Reportes
      </Typography>
      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Consultas del chatbot</Typography>
              <pre style={{ whiteSpace: "pre-wrap", fontSize: 12 }}>{JSON.stringify(reports.queries, null, 2)}</pre>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Actividades</Typography>
              <pre style={{ whiteSpace: "pre-wrap", fontSize: 12 }}>{JSON.stringify(reports.activities, null, 2)}</pre>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Inscripciones</Typography>
              <pre style={{ whiteSpace: "pre-wrap", fontSize: 12 }}>{JSON.stringify(reports.inscriptions, null, 2)}</pre>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      <Button variant="contained" href={`${API_BASE_URL}${getExportUrl("csv")}`} target="_blank" rel="noopener">
        Exportar CSV
      </Button>
    </div>
  );
}

export default ReportsViewer;
