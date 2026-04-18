import { formatDateLabel } from "../../utils/date";

function BookingSummaryCard({ service, date, timeSlot }) {
	return (
		<div className="rounded-2xl border border-brand-200 bg-white p-4 shadow-panel">
			<h3 className="text-lg font-semibold">Booking Summary</h3>
			<dl className="mt-3 space-y-2 text-sm">
				<div className="flex justify-between">
					<dt>Service</dt>
					<dd>{service?.title || "-"}</dd>
				</div>
				<div className="flex justify-between">
					<dt>Date</dt>
					<dd>{date ? formatDateLabel(date) : "Select date"}</dd>
				</div>
				<div className="flex justify-between">
					<dt>Slot</dt>
					<dd>{timeSlot || "Select time"}</dd>
				</div>
				<div className="flex justify-between font-semibold text-brand-700">
					<dt>Amount</dt>
					<dd>Rs {service?.price || 0}</dd>
				</div>
			</dl>
		</div>
	);
}

export default BookingSummaryCard;
