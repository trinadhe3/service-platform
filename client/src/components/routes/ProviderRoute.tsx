import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";

export default function ProviderRoute() {
  const { isAuthenticated, user } = useAuthStore((s) => ({
    isAuthenticated: s.isAuthenticated,
    user: s.user,
  }));

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return user?.role === "PROVIDER" ? <Outlet /> : <Navigate to="/" replace />;
}
