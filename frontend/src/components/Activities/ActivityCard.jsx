import { Link } from "react-router-dom";

import { ACTIVITY_STATUS_LABELS } from "../../utils/constants";
import { formatDateTime, truncate } from "../../utils/formatters";

function ActivityCard({ activity }) {
  return (
    <div className="card">
      <h3>{activity.title}</h3>
      <p style={{ color: "var(--color-text-muted)" }}>{truncate(activity.description)}</p>
      <p>
        <strong>Cuándo:</strong> {formatDateTime(activity.start_datetime)}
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
      <Link to={`/actividades/${activity.slug}`} className="btn">
        Ver detalle
      </Link>
    </div>
  );
}

export default ActivityCard;
