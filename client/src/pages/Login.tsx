import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Github, Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import PageTransition from "@/components/PageTransition";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { login } from "@/services/authService";
import { useAuthStore } from "@/store/authStore";

const schema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type FormValues = z.infer<typeof schema>;

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const loginAction = useAuthStore((s) => s.login);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    try {
      const response = await login(values);
      loginAction(response.user, {
        accessToken: response.accessToken,
        refreshToken: response.refreshToken,
      });
      toast.success("Welcome back!");
      navigate("/services");
    } catch (error) {
      toast.error("Invalid credentials");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageTransition>
      <div className="overflow-hidden rounded-3xl border bg-white dark:bg-slate-900 lg:grid lg:grid-cols-2">
        <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-500 p-8 text-white">
          <h1 className="text-3xl font-bold">Welcome Back to ServiceBook</h1>
          <p className="mt-3 text-indigo-100">Book trusted professionals in seconds with secure payments and real-time booking updates.</p>
          <ul className="mt-6 space-y-3 text-sm">
            <li>- Verified service providers</li>
            <li>- Instant slot availability</li>
            <li>- Easy reschedule and support</li>
          </ul>
        </div>

        <div className="p-8">
          <h2 className="text-2xl font-bold">Login</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium">Email</label>
              <Input type="email" placeholder="you@example.com" {...register("email")} />
              {errors.email ? <p className="mt-1 text-xs text-red-500">{errors.email.message}</p> : null}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Password</label>
              <div className="relative">
                <Input type={showPassword ? "text" : "password"} placeholder="••••••" {...register("password")} />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                  onClick={() => setShowPassword((v) => !v)}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password ? <p className="mt-1 text-xs text-red-500">{errors.password.message}</p> : null}
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Sign In
            </Button>
          </form>

          <div className="mt-5 space-y-3">
            <Button
              variant="outline"
              className="w-full"
              onClick={() => {
                window.location.href = "http://localhost:8080/api/auth/oauth2/google";
              }}
            >
              Continue with Google
            </Button>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => {
                window.location.href = "http://localhost:8080/api/auth/oauth2/github";
              }}
            >
              <Github className="mr-2 h-4 w-4" /> Continue with GitHub
            </Button>
          </div>

          <p className="mt-6 text-sm text-slate-600 dark:text-slate-300">
            New here?{" "}
            <Link to="/register" className="font-medium text-primary">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </PageTransition>
  );
}
