function AnalyticsChart({ metrics }) {
	const bars = [
		{ label: "Users", value: metrics?.totalUsers || 0 },
		{ label: "Providers", value: metrics?.totalProviders || 0 },
		{ label: "Bookings", value: metrics?.totalBookings || 0 },
	];

	const max = Math.max(...bars.map((bar) => bar.value), 1);

	return (
		<div className="rounded-2xl border border-brand-200 bg-white p-4 shadow-panel">
			<h3 className="text-lg font-semibold">Platform Activity</h3>
			<div className="mt-4 space-y-3">
				{bars.map((bar) => (
					<div key={bar.label}>
						<div className="mb-1 flex justify-between text-sm">
							<span>{bar.label}</span>
							<span>{bar.value}</span>
						</div>
						<div className="h-2 rounded-full bg-brand-100">
							<div
								className="h-2 rounded-full bg-brand-600"
								style={{ width: `${(bar.value / max) * 100}%` }}
							/>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}

export default AnalyticsChart;
