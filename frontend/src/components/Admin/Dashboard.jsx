import { useEffect, useState } from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";

import LoadingSpinner from "../Common/LoadingSpinner";
import ErrorAlert from "../Common/ErrorAlert";
import { getActivities } from "../../services/activityService";
import { getActivityReports, getInscriptionReports, getQueryReports } from "../../services/reportService";

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([getActivities(), getActivityReports(), getInscriptionReports(), getQueryReports()])
      .then(([activitiesData, activityReport, inscriptionReport, queryReport]) => {
        setStats({
          totalActivities: activitiesData.count,
          activityReport,
          inscriptionReport,
          queryReport,
        });
      })
      .catch((err) => {
        setError(err.response?.data || { detail: "No se pudo cargar el panel de administración." });
      });
  }, []);

  if (error) return <ErrorAlert message={error} />;
  if (!stats) return <LoadingSpinner label="Cargando panel..." />;

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} sm={6} md={4}>
        <Card>
          <CardContent>
            <Typography variant="h6">Actividades totales</Typography>
            <Typography variant="h3" sx={{ fontWeight: 700 }}>
              {stats.totalActivities}
            </Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <Card>
          <CardContent>
            <Typography variant="h6">Reporte de inscripciones</Typography>
            <Typography variant="body2" color="text.secondary">
              {JSON.stringify(stats.inscriptionReport)}
            </Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} sm={6} md={4}>
        <Card>
          <CardContent>
            <Typography variant="h6">Reporte de consultas</Typography>
            <Typography variant="body2" color="text.secondary">
              {JSON.stringify(stats.queryReport)}
            </Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}

export default Dashboard;
