import { useEffect } from "react";

function Toast({ toasts, removeToast }) {
	useEffect(() => {
		const timers = toasts.map((toast) =>
			setTimeout(() => removeToast(toast.id), 3500)
		);
		return () => timers.forEach((timer) => clearTimeout(timer));
	}, [toasts, removeToast]);

	const tone = {
		success: "bg-emerald-100 text-emerald-700",
		error: "bg-rose-100 text-rose-700",
		info: "bg-slate-100 text-slate-700",
	};

	return (
		<div className="fixed right-4 top-4 z-50 space-y-2">
			{toasts.map((toast) => (
				<div
					key={toast.id}
					className={`rounded-xl px-4 py-3 text-sm shadow-panel ${tone[toast.type] || tone.info}`}
				>
					{toast.message}
				</div>
			))}
		</div>
	);
}

export default Toast;
