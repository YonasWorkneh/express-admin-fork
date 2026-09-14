import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAppSelector } from "@/store/hooks";

/**
 * Root route guard: signed-out users only see the login page ("/"), and
 * signed-in users skip it and go to the dashboard.
 */
export default function ProtectedRoutes() {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const { pathname } = useLocation();

  if (isAuthenticated && pathname === "/") {
    return <Navigate to="/dashboard" replace />;
  }
  if (!isAuthenticated && pathname !== "/") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
