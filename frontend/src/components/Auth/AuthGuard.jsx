import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";

function AuthGuard({ requireAdmin = false }) {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin && user && !user.is_admin) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default AuthGuard;
