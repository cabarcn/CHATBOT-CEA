import { NavLink, Route, Routes } from "react-router-dom";

import ActivityManager from "../components/Admin/ActivityManager";
import Dashboard from "../components/Admin/Dashboard";
import ReportsViewer from "../components/Admin/ReportsViewer";

function AdminPage() {
  return (
    <div>
      <h2>Panel de Administración</h2>
      <nav style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
        <NavLink to="" end className="btn btn-outline">
          Resumen
        </NavLink>
        <NavLink to="actividades" className="btn btn-outline">
          Actividades
        </NavLink>
        <NavLink to="reportes" className="btn btn-outline">
          Reportes
        </NavLink>
      </nav>
      <Routes>
        <Route index element={<Dashboard />} />
        <Route path="actividades" element={<ActivityManager />} />
        <Route path="reportes" element={<ReportsViewer />} />
      </Routes>
    </div>
  );
}

export default AdminPage;
