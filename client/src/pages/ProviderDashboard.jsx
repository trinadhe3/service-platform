import { useProviderBookingsQuery, useUpdateBookingStatusMutation } from "../features/bookings/useBookingsQuery";
import LoadingSpinner from "../components/common/LoadingSpinner";
import BookingStatusBadge from "../components/booking/BookingStatusBadge";

function ProviderDashboard() {
	const { data = [], isLoading, error } = useProviderBookingsQuery();
	const updateMutation = useUpdateBookingStatusMutation();
	const earnings = data
		.filter((item) => item.paymentStatus === "paid")
		.reduce((sum, item) => sum + Number(item.amount || 0), 0);

	if (isLoading) return <LoadingSpinner label="Loading provider data..." />;
	if (error) return <p className="text-rose-600">Failed to load provider dashboard.</p>;

	return (
		<section className="page-enter space-y-5">
			<h1 className="text-3xl">Provider Dashboard</h1>
			<div className="rounded-2xl border border-brand-200 bg-white p-4 text-brand-700">
				<p className="text-sm">Total earnings</p>
				<p className="text-2xl font-semibold">Rs {earnings}</p>
			</div>
			<div className="grid gap-4">
				{data.map((booking) => (
					<article key={booking._id} className="rounded-xl border border-slate-200 bg-white p-4">
						<div className="flex flex-wrap items-center justify-between gap-2">
							<h2 className="font-semibold">{booking.service?.title}</h2>
							<BookingStatusBadge status={booking.status} />
						</div>
						<p className="text-sm text-slate-600">Customer: {booking.user?.name}</p>
						<div className="mt-3 flex gap-2">
							<button
								type="button"
								onClick={() => updateMutation.mutate({ id: booking._id, status: "confirmed" })}
								className="rounded-lg border border-emerald-200 px-3 py-1.5 text-xs text-emerald-700"
							>
								Accept
							</button>
							<button
								type="button"
								onClick={() => updateMutation.mutate({ id: booking._id, status: "rejected" })}
								className="rounded-lg border border-rose-200 px-3 py-1.5 text-xs text-rose-700"
							>
								Reject
							</button>
						</div>
					</article>
				))}
			</div>
		</section>
	);
}

export default ProviderDashboard;
