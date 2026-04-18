import { useEffect } from "react";
import toast from "react-hot-toast";
import { useNavigate, useSearchParams } from "react-router-dom";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import { getCurrentUser } from "@/services/authService";
import { useAuthStore } from "@/store/authStore";

export default function OAuth2Callback() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const loginAction = useAuthStore((s) => s.login);

  useEffect(() => {
    const run = async () => {
      const error = searchParams.get("error");
      const accessToken = searchParams.get("token");
      const refreshToken = searchParams.get("refreshToken");

      if (error) {
        toast.error("OAuth login failed. Please try again.");
        navigate("/login", { replace: true });
        return;
      }

      if (!accessToken || !refreshToken) {
        toast.error("Missing token from OAuth callback");
        navigate("/login", { replace: true });
        return;
      }

      try {
        const user = await getCurrentUser();
        loginAction(user, { accessToken, refreshToken });
        navigate("/services", { replace: true });
      } catch {
        toast.error("Unable to complete login");
        navigate("/login", { replace: true });
      }
    };

    void run();
  }, [loginAction, navigate, searchParams]);

  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center gap-4">
      <LoadingSpinner size={28} />
      <p className="text-sm text-slate-600 dark:text-slate-300">Completing sign in...</p>
    </div>
  );
}
