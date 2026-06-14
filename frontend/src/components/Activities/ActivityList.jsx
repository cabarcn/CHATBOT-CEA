import { useState } from "react";

import ActivityCard from "./ActivityCard";
import ErrorAlert from "../Common/ErrorAlert";
import LoadingSpinner from "../Common/LoadingSpinner";
import { useActivities } from "../../hooks/useActivities";

function ActivityList() {
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const params = {};
  if (category) params.category = category;
  if (search) params.search = search;

  const { activities, categories, status, error } = useActivities(params);

  return (
    <div>
      <h2>Actividades del CEA</h2>
      <div style={{ display: "flex", gap: "12px", marginBottom: "16px", flexWrap: "wrap" }}>
        <input
          type="text"
          placeholder="Buscar actividades..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "10px", borderRadius: "var(--radius)", border: "1px solid var(--color-border)", flex: 1 }}
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ padding: "10px", borderRadius: "var(--radius)", border: "1px solid var(--color-border)" }}
        >
          <option value="">Todas las categorías</option>
          {categories.map((cat) => (
            <option key={cat.slug} value={cat.slug}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>
      <ErrorAlert message={error} />
      {status === "loading" && <LoadingSpinner label="Cargando actividades..." />}
      {status === "succeeded" && activities.length === 0 && <p>No se encontraron actividades.</p>}
      <div className="grid">
        {activities.map((activity) => (
          <ActivityCard key={activity.id} activity={activity} />
        ))}
      </div>
    </div>
  );
}

export default ActivityList;
