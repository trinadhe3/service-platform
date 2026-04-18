function ProviderCard({ provider }) {
	return (
		<div className="rounded-xl border border-brand-200 bg-white p-4">
			<h3 className="font-semibold">{provider?.name || "Provider"}</h3>
			<p className="text-sm text-slate-600">Phone: {provider?.phone || "N/A"}</p>
		</div>
	);
}

export default ProviderCard;
