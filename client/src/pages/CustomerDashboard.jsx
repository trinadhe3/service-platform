import { useMyBookingsQuery, useUpdateBookingStatusMutation } from "../features/bookings/useBookingsQuery";
import LoadingSpinner from "../components/common/LoadingSpinner";
import BookingStatusBadge from "../components/booking/BookingStatusBadge";
import { formatDateLabel } from "../utils/date";

function CustomerDashboard() {
	const { data = [], isLoading, error } = useMyBookingsQuery();
	const updateMutation = useUpdateBookingStatusMutation();

	if (isLoading) return <LoadingSpinner label="Loading your bookings..." />;
	if (error) return <p className="text-rose-600">Failed to load dashboard.</p>;

	return (
		<section className="page-enter space-y-5">
			<h1 className="text-3xl">Customer Dashboard</h1>
			<div className="grid gap-4">
				{data.map((booking) => (
					<article key={booking._id} className="rounded-xl border border-slate-200 bg-white p-4">
						<div className="flex flex-wrap items-center justify-between gap-2">
							<h2 className="font-semibold">{booking.service?.title}</h2>
							<BookingStatusBadge status={booking.status} />
						</div>
						<p className="mt-1 text-sm text-slate-600">
							{formatDateLabel(booking.date)} at {booking.timeSlot}
						</p>
						<div className="mt-3 flex gap-2">
							<button
								type="button"
								onClick={() => updateMutation.mutate({ id: booking._id, status: "cancelled" })}
								className="rounded-lg border border-rose-200 px-3 py-1.5 text-xs text-rose-700"
							>
								Cancel
							</button>
							<button
								type="button"
								onClick={() => updateMutation.mutate({ id: booking._id, status: "pending" })}
								className="rounded-lg border border-brand-200 px-3 py-1.5 text-xs text-brand-700"
							>
								Reschedule Request
							</button>
						</div>
					</article>
				))}
			</div>
		</section>
	);
}

export default CustomerDashboard;
