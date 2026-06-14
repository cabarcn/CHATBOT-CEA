import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import MenuItem from "@mui/material/MenuItem";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

import ErrorAlert from "../Common/ErrorAlert";
import LoadingSpinner from "../Common/LoadingSpinner";
import { ACTIVITY_TYPE_LABELS, TARGET_AUDIENCE_LABELS } from "../../utils/constants";
import { formatDate, formatTime } from "../../utils/formatters";
import { createActivity, deleteActivity, getActivities, updateActivity } from "../../services/activityService";

const emptyForm = {
  title: "",
  description: "",
  long_description: "",
  date_start: "",
  time_start: "",
  date_end: "",
  time_end: "",
  location: "",
  type: "workshop",
  target_audience: "todos",
  max_capacity: 0,
  instructor: "",
  instructor_email: "",
  requirements: "",
  materials_provided: "",
  image_url: "",
  is_active: true,
};

function ActivityManager() {
  const [activities, setActivities] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState(null);

  const loadData = () => {
    setStatus("loading");
    getActivities({ page_size: 100 })
      .then((data) => {
        setActivities(data.results);
        setStatus("succeeded");
      })
      .catch((err) => {
        setError(err.response?.data || { detail: "No se pudieron cargar las actividades." });
        setStatus("failed");
      });
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const payload = { ...form, max_capacity: Number(form.max_capacity) || 0 };
      if (!payload.date_end) delete payload.date_end;
      if (!payload.time_end) delete payload.time_end;
      if (editingId) {
        await updateActivity(editingId, payload);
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
    setEditingId(activity.id);
    setForm({
      title: activity.title,
      description: activity.description,
      long_description: activity.long_description || "",
      date_start: activity.date_start || "",
      time_start: activity.time_start?.slice(0, 5) || "",
      date_end: activity.date_end || "",
      time_end: activity.time_end?.slice(0, 5) || "",
      location: activity.location,
      type: activity.type,
      target_audience: activity.target_audience,
      max_capacity: activity.max_capacity ?? 0,
      instructor: activity.instructor || "",
      instructor_email: activity.instructor_email || "",
      requirements: activity.requirements || "",
      materials_provided: activity.materials_provided || "",
      image_url: activity.image_url || "",
      is_active: activity.is_active ?? true,
    });
  };

  const handleDelete = async (id) => {
    await deleteActivity(id);
    loadData();
  };

  if (status === "loading") return <LoadingSpinner label="Cargando actividades..." />;

  return (
    <div>
      <Typography variant="h5" component="h2" gutterBottom>
        Gestión de Actividades
      </Typography>
      <ErrorAlert message={error} />
      <Paper component="form" onSubmit={handleSubmit} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          {editingId ? "Editar actividad" : "Nueva actividad"}
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField fullWidth label="Título" name="title" value={form.title} onChange={handleChange} required />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField fullWidth label="Ubicación" name="location" value={form.location} onChange={handleChange} required />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Descripción"
              name="description"
              value={form.description}
              onChange={handleChange}
              multiline
              rows={2}
              required
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Descripción larga"
              name="long_description"
              value={form.long_description}
              onChange={handleChange}
              multiline
              rows={3}
            />
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField
              fullWidth
              select
              label="Tipo"
              name="type"
              value={form.type}
              onChange={handleChange}
            >
              {Object.entries(ACTIVITY_TYPE_LABELS).map(([key, label]) => (
                <MenuItem key={key} value={key}>
                  {label}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField
              fullWidth
              select
              label="Público objetivo"
              name="target_audience"
              value={form.target_audience}
              onChange={handleChange}
            >
              {Object.entries(TARGET_AUDIENCE_LABELS).map(([key, label]) => (
                <MenuItem key={key} value={key}>
                  {label}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField
              fullWidth
              type="number"
              label="Capacidad máxima"
              name="max_capacity"
              value={form.max_capacity}
              onChange={handleChange}
              inputProps={{ min: 0 }}
            />
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField
              fullWidth
              select
              label="Activa"
              name="is_active"
              value={form.is_active ? "true" : "false"}
              onChange={(e) => setForm((prev) => ({ ...prev, is_active: e.target.value === "true" }))}
            >
              <MenuItem value="true">Sí</MenuItem>
              <MenuItem value="false">No</MenuItem>
            </TextField>
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField
              fullWidth
              type="date"
              label="Fecha de inicio"
              name="date_start"
              value={form.date_start}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
              required
            />
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField
              fullWidth
              type="time"
              label="Hora de inicio"
              name="time_start"
              value={form.time_start}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
              required
            />
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField
              fullWidth
              type="date"
              label="Fecha de término"
              name="date_end"
              value={form.date_end}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField
              fullWidth
              type="time"
              label="Hora de término"
              name="time_end"
              value={form.time_end}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField fullWidth label="Instructor/a" name="instructor" value={form.instructor} onChange={handleChange} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Correo del instructor/a"
              name="instructor_email"
              type="email"
              value={form.instructor_email}
              onChange={handleChange}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField fullWidth label="Requisitos" name="requirements" value={form.requirements} onChange={handleChange} multiline rows={2} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Materiales proporcionados"
              name="materials_provided"
              value={form.materials_provided}
              onChange={handleChange}
              multiline
              rows={2}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField fullWidth label="URL de imagen" name="image_url" value={form.image_url} onChange={handleChange} />
          </Grid>
        </Grid>
        <Box sx={{ display: "flex", gap: 1, mt: 2 }}>
          <Button type="submit" variant="contained">
            {editingId ? "Guardar cambios" : "Crear actividad"}
          </Button>
          {editingId && (
            <Button type="button" variant="outlined" onClick={resetForm}>
              Cancelar
            </Button>
          )}
        </Box>
      </Paper>

      <Grid container spacing={2}>
        {activities.map((activity) => (
          <Grid item xs={12} sm={6} md={4} key={activity.id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{activity.title}</Typography>
                <Typography variant="body2">
                  {formatDate(activity.date_start)} {formatTime(activity.time_start)}
                </Typography>
                <Typography variant="body2">{ACTIVITY_TYPE_LABELS[activity.type] || activity.type}</Typography>
                <Typography variant="body2">Cupos: {activity.available_cupo}</Typography>
              </CardContent>
              <CardActions>
                <Button size="small" onClick={() => handleEdit(activity)}>
                  Editar
                </Button>
                <Button size="small" color="error" onClick={() => handleDelete(activity.id)}>
                  Eliminar
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}

export default ActivityManager;
