import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";

function AuthGuard({ requireStaff = false }) {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requireStaff && user && !user.is_staff) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default AuthGuard;
