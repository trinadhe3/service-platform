import { BOOKING_STATUS_COLORS } from "../../utils/constants";

function BookingStatusBadge({ status }) {
	return (
		<span className={`rounded-full px-2 py-1 text-xs font-medium ${BOOKING_STATUS_COLORS[status]}`}>
			{status}
		</span>
	);
}

export default BookingStatusBadge;
