import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { Navigate, Route, Routes } from "react-router-dom";

import AuthGuard from "./components/Auth/AuthGuard";
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";
import Layout from "./components/Layout/Layout";
import GlobalNotification from "./components/Common/GlobalNotification";
import AdminPage from "./pages/AdminPage";
import ActivitiesPage from "./pages/ActivitiesPage";
import ChatPage from "./pages/ChatPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import ProfilePage from "./pages/ProfilePage";
import theme from "./styles/theme";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalNotification />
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
          <Route element={<AuthGuard requireAdmin />}>
            <Route path="admin/*" element={<AdminPage />} />
          </Route>
          <Route path="404" element={<NotFoundPage />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Route>
      </Routes>
    </ThemeProvider>
  );
}

export default App;
