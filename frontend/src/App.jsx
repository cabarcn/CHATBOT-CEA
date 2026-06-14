import { Navigate, Route, Routes } from "react-router-dom";

import AuthGuard from "./components/Auth/AuthGuard";
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";
import Layout from "./components/Layout/Layout";
import AdminPage from "./pages/AdminPage";
import ActivitiesPage from "./pages/ActivitiesPage";
import ChatPage from "./pages/ChatPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import ProfilePage from "./pages/ProfilePage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="login" element={<Login />} />
        <Route path="registro" element={<Register />} />
        <Route path="actividades/*" element={<ActivitiesPage />} />
        <Route path="chat" element={<ChatPage />} />
        <Route element={<AuthGuard />}>
          <Route path="perfil" element={<ProfilePage />} />
        </Route>
        <Route element={<AuthGuard requireStaff />}>
          <Route path="admin/*" element={<AdminPage />} />
        </Route>
        <Route path="404" element={<NotFoundPage />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
