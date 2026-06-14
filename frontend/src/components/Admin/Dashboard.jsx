import { useEffect, useState } from "react";

import LoadingSpinner from "../Common/LoadingSpinner";
import { getActivities } from "../../services/activityService";
import { getMyInscriptions } from "../../services/inscriptionService";

function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    Promise.all([getActivities({ status: "published" }), getMyInscriptions()]).then(
      ([activitiesData, inscriptionsData]) => {
        setStats({
          publishedActivities: activitiesData.count,
          totalInscriptions: (inscriptionsData.results || inscriptionsData).length,
        });
      }
    );
  }, []);

  if (!stats) return <LoadingSpinner label="Cargando panel..." />;

  return (
    <div className="grid">
      <div className="card">
        <h3>Actividades publicadas</h3>
        <p style={{ fontSize: "32px", fontWeight: 700 }}>{stats.publishedActivities}</p>
      </div>
      <div className="card">
        <h3>Inscripciones gestionadas</h3>
        <p style={{ fontSize: "32px", fontWeight: 700 }}>{stats.totalInscriptions}</p>
      </div>
    </div>
  );
}

export default Dashboard;
