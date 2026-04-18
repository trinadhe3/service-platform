import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";

export default function AdminRoute() {
  const { isAuthenticated, user } = useAuthStore((s) => ({
    isAuthenticated: s.isAuthenticated,
    user: s.user,
  }));

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return user?.role === "ADMIN" ? <Outlet /> : <Navigate to="/" replace />;
}
