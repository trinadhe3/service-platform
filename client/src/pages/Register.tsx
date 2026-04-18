import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Github, Loader2 } from "lucide-react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import PageTransition from "@/components/PageTransition";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { register as registerUser } from "@/services/authService";
import { useAuthStore } from "@/store/authStore";

const schema = z
  .object({
    fullName: z.string().min(2, "Name should be at least 2 characters"),
    email: z.string().email("Please enter a valid email"),
    phone: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian number"),
    password: z.string().regex(/^(?=.*\d).{8,}$/, "Min 8 chars and at least one number"),
    confirmPassword: z.string(),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type FormValues = z.infer<typeof schema>;

export default function Register() {
  const navigate = useNavigate();
  const loginAction = useAuthStore((s) => s.login);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const passwordValue = watch("password") || "";
  const passwordStrength = useMemo(() => {
    if (passwordValue.length < 6) return 20;
    if (passwordValue.length < 8) return 45;
    if (!/\d/.test(passwordValue)) return 65;
    return 100;
  }, [passwordValue]);

  const strengthColor = passwordStrength < 40 ? "bg-red-500" : passwordStrength < 90 ? "bg-yellow-500" : "bg-emerald-500";

  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    try {
      const response = await registerUser({
        fullName: values.fullName,
        email: values.email,
        phone: values.phone,
        password: values.password,
      });
      loginAction(response.user, {
        accessToken: response.accessToken,
        refreshToken: response.refreshToken,
      });
      toast.success("Welcome to ServiceBook! 🎉");
      navigate("/services");
    } catch {
      toast.error("Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageTransition>
      <div className="mx-auto max-w-2xl rounded-3xl border bg-white p-6 shadow-soft dark:bg-slate-900 md:p-8">
        <h1 className="text-3xl font-bold">Create your account</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Start booking trusted services in minutes.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="mb-1 block text-sm font-medium">Full Name</label>
            <Input placeholder="Rahul Sharma" {...register("fullName")} />
            {errors.fullName ? <p className="mt-1 text-xs text-red-500">{errors.fullName.message}</p> : null}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Email</label>
            <Input type="email" placeholder="rahul@example.com" {...register("email")} />
            {errors.email ? <p className="mt-1 text-xs text-red-500">{errors.email.message}</p> : null}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Phone</label>
            <Input placeholder="9876543210" maxLength={10} {...register("phone")} />
            {errors.phone ? <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p> : null}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Password</label>
            <div className="relative">
              <Input type={showPassword ? "text" : "password"} {...register("password")} />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                onClick={() => setShowPassword((v) => !v)}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <div className="mt-2 h-2 rounded-full bg-slate-200">
              <div className={`h-2 rounded-full ${strengthColor}`} style={{ width: `${passwordStrength}%` }} />
            </div>
            {errors.password ? <p className="mt-1 text-xs text-red-500">{errors.password.message}</p> : null}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Confirm Password</label>
            <div className="relative">
              <Input type={showConfirmPassword ? "text" : "password"} {...register("confirmPassword")} />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                onClick={() => setShowConfirmPassword((v) => !v)}
              >
                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.confirmPassword ? <p className="mt-1 text-xs text-red-500">{errors.confirmPassword.message}</p> : null}
          </div>

          <Button type="submit" disabled={isLoading} className="mt-2 w-full md:col-span-2">
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Create Account
          </Button>
        </form>

        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <Button
            variant="outline"
            onClick={() => {
              window.location.href = "http://localhost:8080/api/auth/oauth2/google";
            }}
          >
            Continue with Google
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              window.location.href = "http://localhost:8080/api/auth/oauth2/github";
            }}
          >
            <Github className="mr-2 h-4 w-4" /> Continue with GitHub
          </Button>
        </div>

        <p className="mt-6 text-sm text-slate-600 dark:text-slate-300">
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-primary">
            Login
          </Link>
        </p>
      </div>
    </PageTransition>
  );
}
