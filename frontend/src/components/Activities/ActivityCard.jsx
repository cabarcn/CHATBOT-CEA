import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Link as RouterLink } from "react-router-dom";

import { ACTIVITY_TYPE_LABELS, TARGET_AUDIENCE_LABELS } from "../../utils/constants";
import { formatDate, formatTime, truncate } from "../../utils/formatters";

function ActivityCard({ activity }) {
  return (
    <Card sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {activity.image_url && (
        <CardMedia component="img" height="160" image={activity.image_url} alt={activity.title} />
      )}
      <CardContent sx={{ flexGrow: 1 }}>
        <Stack direction="row" spacing={1} sx={{ mb: 1, flexWrap: "wrap" }}>
          <Chip size="small" label={ACTIVITY_TYPE_LABELS[activity.type] || activity.type} color="primary" />
          <Chip
            size="small"
            variant="outlined"
            label={TARGET_AUDIENCE_LABELS[activity.target_audience] || activity.target_audience}
          />
        </Stack>
        <Typography variant="h6" component="h3" gutterBottom>
          {activity.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          {truncate(activity.description)}
        </Typography>
        <Typography variant="body2">
          <strong>Cuándo:</strong> {formatDate(activity.date_start)} {formatTime(activity.time_start)}
        </Typography>
        <Typography variant="body2">
          <strong>Dónde:</strong> {activity.location}
        </Typography>
        {activity.is_full ? (
          <Chip size="small" label="Sin cupos" color="error" sx={{ mt: 1 }} />
        ) : (
          activity.available_cupo !== undefined && (
            <Typography variant="body2">
              <strong>Cupos disponibles:</strong> {activity.available_cupo}
            </Typography>
          )
        )}
      </CardContent>
      <CardActions>
        <Button size="small" component={RouterLink} to={`/actividades/${activity.id}`}>
          Ver detalle
        </Button>
      </CardActions>
    </Card>
  );
}

export default ActivityCard;
