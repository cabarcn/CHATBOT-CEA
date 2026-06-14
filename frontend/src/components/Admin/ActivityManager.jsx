import { useEffect, useState } from "react";

import ErrorAlert from "../Common/ErrorAlert";
import LoadingSpinner from "../Common/LoadingSpinner";
import { formatDateTime } from "../../utils/formatters";
import {
  createActivity,
  deleteActivity,
  getActivities,
  getCategories,
  updateActivity,
} from "../../services/activityService";

const emptyForm = {
  title: "",
  slug: "",
  description: "",
  category_id: "",
  location: "",
  start_datetime: "",
  end_datetime: "",
  capacity: 0,
  status: "draft",
};

function ActivityManager() {
  const [activities, setActivities] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingSlug, setEditingSlug] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState(null);

  const loadData = () => {
    setStatus("loading");
    Promise.all([getActivities({ page_size: 100 }), getCategories()])
      .then(([activitiesData, categoriesData]) => {
        setActivities(activitiesData.results);
        setCategories(categoriesData.results || categoriesData);
        setStatus("succeeded");
      })
      .catch((err) => {
        setError(err.response?.data || { detail: "No se pudieron cargar los datos." });
        setStatus("failed");
      });
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingSlug(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const payload = { ...form, capacity: Number(form.capacity) || 0 };
      if (!payload.category_id) delete payload.category_id;
      if (editingSlug) {
        await updateActivity(editingSlug, payload);
      } else {
        await createActivity(payload);
      }
      resetForm();
      loadData();
    } catch (err) {
      setError(err.response?.data || { detail: "No se pudo guardar la actividad." });
    }
  };

  const handleEdit = (activity) => {
    setEditingSlug(activity.slug);
    setForm({
      title: activity.title,
      slug: activity.slug,
      description: activity.description,
      category_id: activity.category?.id || "",
      location: activity.location,
      start_datetime: activity.start_datetime?.slice(0, 16) || "",
      end_datetime: activity.end_datetime?.slice(0, 16) || "",
      capacity: activity.capacity,
      status: activity.status,
    });
  };

  const handleDelete = async (slug) => {
    await deleteActivity(slug);
    loadData();
  };

  if (status === "loading") return <LoadingSpinner label="Cargando actividades..." />;

  return (
    <div>
      <h2>Gestión de Actividades</h2>
      <ErrorAlert message={error} />
      <form className="card" onSubmit={handleSubmit} style={{ marginBottom: "24px" }}>
        <h3>{editingSlug ? "Editar actividad" : "Nueva actividad"}</h3>
        <div className="form-group">
          <label htmlFor="title">Título</label>
          <input id="title" name="title" value={form.title} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="slug">Slug</label>
          <input id="slug" name="slug" value={form.slug} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="description">Descripción</label>
          <textarea id="description" name="description" value={form.description} onChange={handleChange} rows={3} required />
        </div>
        <div className="form-group">
          <label htmlFor="category_id">Categoría</label>
          <select id="category_id" name="category_id" value={form.category_id} onChange={handleChange}>
            <option value="">Sin categoría</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="location">Ubicación</label>
          <input id="location" name="location" value={form.location} onChange={handleChange} required />
        </div>
        <div style={{ display: "flex", gap: "12px" }}>
          <div className="form-group" style={{ flex: 1 }}>
            <label htmlFor="start_datetime">Inicio</label>
            <input
              id="start_datetime"
              name="start_datetime"
              type="datetime-local"
              value={form.start_datetime}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group" style={{ flex: 1 }}>
            <label htmlFor="end_datetime">Término</label>
            <input
              id="end_datetime"
              name="end_datetime"
              type="datetime-local"
              value={form.end_datetime}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <div style={{ display: "flex", gap: "12px" }}>
          <div className="form-group" style={{ flex: 1 }}>
            <label htmlFor="capacity">Capacidad (0 = sin límite)</label>
            <input id="capacity" name="capacity" type="number" min="0" value={form.capacity} onChange={handleChange} />
          </div>
          <div className="form-group" style={{ flex: 1 }}>
            <label htmlFor="status">Estado</label>
            <select id="status" name="status" value={form.status} onChange={handleChange}>
              <option value="draft">Borrador</option>
              <option value="published">Publicada</option>
              <option value="cancelled">Cancelada</option>
              <option value="finished">Finalizada</option>
            </select>
          </div>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          <button type="submit" className="btn">
            {editingSlug ? "Guardar cambios" : "Crear actividad"}
          </button>
          {editingSlug && (
            <button type="button" className="btn btn-outline" onClick={resetForm}>
              Cancelar
            </button>
          )}
        </div>
      </form>

      <div className="grid">
        {activities.map((activity) => (
          <div className="card" key={activity.id}>
            <h3>{activity.title}</h3>
            <p>{formatDateTime(activity.start_datetime)}</p>
            <p>Estado: {activity.status}</p>
            <div style={{ display: "flex", gap: "8px" }}>
              <button type="button" className="btn btn-outline" onClick={() => handleEdit(activity)}>
                Editar
              </button>
              <button type="button" className="btn" style={{ backgroundColor: "var(--color-error)" }} onClick={() => handleDelete(activity.slug)}>
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ActivityManager;
