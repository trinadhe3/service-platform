import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useRegisterMutation } from "../features/auth/useAuthMutations";
import { pushToast } from "../hooks/useToast";

function RegisterPage() {
	const navigate = useNavigate();
	const { register, handleSubmit, watch, formState } = useForm({
		defaultValues: { roleSelection: "user" },
	});
	const registerMutation = useRegisterMutation();

	const selectedRole = watch("roleSelection");

	const onSubmit = async (values) => {
		try {
			// Backend enforces role=user; selection is captured for UX preference only.
			await registerMutation.mutateAsync({
				name: values.name,
				email: values.email,
				password: values.password,
				phone: values.phone,
			});
			pushToast("Registration successful. Please login.", "success");
			navigate("/login");
		} catch {
			pushToast("Unable to register", "error");
		}
	};

	return (
		<section className="page-enter mx-auto max-w-lg rounded-2xl border border-brand-200 bg-white p-6 shadow-panel">
			<h1 className="text-2xl">Create Account</h1>
			<form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-3">
				<input className="w-full rounded-lg border border-slate-300 px-3 py-2" placeholder="Full name" {...register("name", { required: true })} />
				<input className="w-full rounded-lg border border-slate-300 px-3 py-2" placeholder="Email" {...register("email", { required: true })} />
				<input className="w-full rounded-lg border border-slate-300 px-3 py-2" placeholder="Phone" {...register("phone")} />
				<input
					type="password"
					className="w-full rounded-lg border border-slate-300 px-3 py-2"
					placeholder="Password"
					{...register("password", { required: true, minLength: 6 })}
				/>

				<div className="rounded-xl border border-slate-200 p-3">
					<p className="text-sm font-medium">Role selection</p>
					<div className="mt-2 flex flex-wrap gap-2 text-sm">
						<label className="flex items-center gap-1">
							<input type="radio" value="user" {...register("roleSelection")} /> Customer
						</label>
						<label className="flex items-center gap-1">
							<input type="radio" value="provider" {...register("roleSelection")} /> Provider
						</label>
					</div>
					{selectedRole === "provider" && (
						<p className="mt-2 text-xs text-slate-500">
							Provider access is enabled after admin approval.
						</p>
					)}
				</div>

				<button
					type="submit"
					disabled={formState.isSubmitting || registerMutation.isPending}
					className="w-full rounded-full bg-brand-600 py-2.5 text-white"
				>
					{registerMutation.isPending ? "Creating account..." : "Register"}
				</button>
			</form>
			<p className="mt-3 text-sm text-slate-600">
				Already have an account? <Link className="text-brand-700" to="/login">Login</Link>
			</p>
		</section>
	);
}

export default RegisterPage;
