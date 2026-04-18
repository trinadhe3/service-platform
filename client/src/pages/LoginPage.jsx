import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useLoginMutation } from "../features/auth/useAuthMutations";
import { setAuthStorage } from "../utils/storage";
import { pushToast } from "../hooks/useToast";

function LoginPage() {
	const navigate = useNavigate();
	const location = useLocation();
	const from = location.state?.from?.pathname || "/";
	const { register, handleSubmit, formState } = useForm();
	const loginMutation = useLoginMutation();

	const onSubmit = async (values) => {
		try {
			const data = await loginMutation.mutateAsync(values);
			setAuthStorage(data);
			pushToast("Welcome back", "success");
			navigate(from);
		} catch {
			pushToast("Invalid credentials", "error");
		}
	};

	return (
		<section className="page-enter mx-auto max-w-md rounded-2xl border border-brand-200 bg-white p-6 shadow-panel">
			<h1 className="text-2xl">Login</h1>
			<form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-3">
				<input
					className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
					placeholder="Email"
					{...register("email", { required: true })}
				/>
				<input
					type="password"
					className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
					placeholder="Password"
					{...register("password", { required: true })}
				/>
				<button
					type="submit"
					disabled={formState.isSubmitting || loginMutation.isPending}
					className="w-full rounded-full bg-brand-600 py-2.5 text-white"
				>
					{loginMutation.isPending ? "Signing in..." : "Login"}
				</button>
			</form>
			<p className="mt-3 text-sm text-slate-600">
				New user? <Link className="text-brand-700" to="/register">Create account</Link>
			</p>
		</section>
	);
}

export default LoginPage;
