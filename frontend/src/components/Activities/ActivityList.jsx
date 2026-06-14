import { useState } from "react";
import Grid from "@mui/material/Grid";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

import ActivityCard from "./ActivityCard";
import ErrorAlert from "../Common/ErrorAlert";
import LoadingSpinner from "../Common/LoadingSpinner";
import { useActivities } from "../../hooks/useActivities";
import { ACTIVITY_TYPE_LABELS, TARGET_AUDIENCE_LABELS } from "../../utils/constants";

function ActivityList() {
  const [type, setType] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const params = {};
  if (type) params.type = type;
  if (targetAudience) params.target_audience = targetAudience;

  const { activities, status, error } = useActivities(params);

  return (
    <div>
      <Typography variant="h4" component="h2" gutterBottom>
        Actividades del CEA
      </Typography>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 3 }}>
        <TextField
          select
          label="Tipo de actividad"
          value={type}
          onChange={(e) => setType(e.target.value)}
          sx={{ minWidth: 200 }}
          size="small"
        >
          <MenuItem value="">Todos los tipos</MenuItem>
          {Object.entries(ACTIVITY_TYPE_LABELS).map(([key, label]) => (
            <MenuItem key={key} value={key}>
              {label}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          select
          label="Público objetivo"
          value={targetAudience}
          onChange={(e) => setTargetAudience(e.target.value)}
          sx={{ minWidth: 200 }}
          size="small"
        >
          <MenuItem value="">Todos los públicos</MenuItem>
          {Object.entries(TARGET_AUDIENCE_LABELS).map(([key, label]) => (
            <MenuItem key={key} value={key}>
              {label}
            </MenuItem>
          ))}
        </TextField>
      </Stack>
      <ErrorAlert message={error} />
      {status === "loading" && <LoadingSpinner label="Cargando actividades..." />}
      {status === "succeeded" && activities.length === 0 && <Typography>No se encontraron actividades.</Typography>}
      <Grid container spacing={2}>
        {activities.map((activity) => (
          <Grid item xs={12} sm={6} md={4} key={activity.id}>
            <ActivityCard activity={activity} />
          </Grid>
        ))}
      </Grid>
    </div>
  );
}

export default ActivityList;
