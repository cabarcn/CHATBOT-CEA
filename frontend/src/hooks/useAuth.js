import { useEffect } from "react";

import { fetchCurrentUser, logoutUser } from "../store/slices/authSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";

export function useAuth() {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, status, error } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated && !user) {
      dispatch(fetchCurrentUser());
    }
  }, [isAuthenticated, user, dispatch]);

  const logout = () => dispatch(logoutUser());

  return { user, isAuthenticated, status, error, logout };
}
