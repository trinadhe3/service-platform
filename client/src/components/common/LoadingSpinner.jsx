function LoadingSpinner({ label = "Loading..." }) {
	return (
		<div className="flex items-center gap-3 text-brand-700">
			<span className="h-5 w-5 animate-spin rounded-full border-2 border-brand-300 border-t-brand-700" />
			<span className="text-sm font-medium">{label}</span>
		</div>
	);
}

export default LoadingSpinner;
