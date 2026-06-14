import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { NavLink, Route, Routes } from "react-router-dom";

import ActivityManager from "../components/Admin/ActivityManager";
import Dashboard from "../components/Admin/Dashboard";
import ReportsViewer from "../components/Admin/ReportsViewer";

function AdminPage() {
  return (
    <div>
      <Typography variant="h4" component="h2" gutterBottom>
        Panel de Administración
      </Typography>
      <Box sx={{ display: "flex", gap: 1, mb: 3 }}>
        <Button component={NavLink} to="" end variant="outlined">
          Resumen
        </Button>
        <Button component={NavLink} to="actividades" variant="outlined">
          Actividades
        </Button>
        <Button component={NavLink} to="reportes" variant="outlined">
          Reportes
        </Button>
      </Box>
      <Routes>
        <Route index element={<Dashboard />} />
        <Route path="actividades" element={<ActivityManager />} />
        <Route path="reportes" element={<ReportsViewer />} />
      </Routes>
    </div>
  );
}

export default AdminPage;
