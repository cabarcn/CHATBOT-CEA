import { useEffect, useState } from "react";

import LoadingSpinner from "../Common/LoadingSpinner";
import { INSCRIPTION_STATUS_LABELS } from "../../utils/constants";
import { getMyInscriptions } from "../../services/inscriptionService";

function ReportsViewer() {
  const [inscriptions, setInscriptions] = useState(null);

  useEffect(() => {
    getMyInscriptions().then((data) => setInscriptions(data.results || data));
  }, []);

  if (!inscriptions) return <LoadingSpinner label="Cargando reportes..." />;

  const summary = inscriptions.reduce((acc, item) => {
    acc[item.status] = (acc[item.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <div>
      <h2>Reporte de Inscripciones</h2>
      <div className="grid">
        {Object.entries(INSCRIPTION_STATUS_LABELS).map(([key, label]) => (
          <div className="card" key={key}>
            <h3>{label}</h3>
            <p style={{ fontSize: "28px", fontWeight: 700 }}>{summary[key] || 0}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ReportsViewer;
