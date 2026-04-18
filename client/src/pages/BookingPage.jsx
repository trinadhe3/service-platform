import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useServiceQuery } from "../features/services/useServicesQuery";
import { useCreateBookingMutation } from "../features/bookings/useBookingsQuery";
import { fetchProviderAvailability } from "../api/bookingApi";
import DatePicker from "../components/booking/DatePicker";
import TimeSlotPicker from "../components/booking/TimeSlotPicker";
import BookingSummaryCard from "../components/booking/BookingSummaryCard";
import PaymentButton from "../components/payment/PaymentButton";
import LoadingSpinner from "../components/common/LoadingSpinner";
import { todayISO } from "../utils/date";
import { pushToast } from "../hooks/useToast";

function BookingPage() {
	const { serviceId } = useParams();
	const { data: service, isLoading } = useServiceQuery(serviceId);
	const createBookingMutation = useCreateBookingMutation();
	const [date, setDate] = useState(todayISO());
	const [slots, setSlots] = useState([]);
	const [selectedSlot, setSelectedSlot] = useState("");
	const [booking, setBooking] = useState(null);
	const [slotLoading, setSlotLoading] = useState(false);

	useEffect(() => {
		const loadAvailability = async () => {
			if (!service?.provider?._id || !date) return;
			try {
				setSlotLoading(true);
				const response = await fetchProviderAvailability(service.provider._id, date);
				setSlots(response.slots || []);
			} catch {
				pushToast("Failed to load slots", "error");
			} finally {
				setSlotLoading(false);
			}
		};

		loadAvailability();
	}, [service?.provider?._id, date]);

	const handleCreateBooking = async () => {
		if (!selectedSlot) {
			pushToast("Please choose a time slot", "error");
			return;
		}

		try {
			const data = await createBookingMutation.mutateAsync({
				serviceId,
				date,
				timeSlot: selectedSlot,
			});
			setBooking({ ...data, service });
			pushToast("Booking created. Continue to payment", "success");
		} catch {
			pushToast("Failed to create booking", "error");
		}
	};

	if (isLoading) return <LoadingSpinner label="Preparing booking..." />;

	return (
		<section className="page-enter grid gap-6 lg:grid-cols-3">
			<div className="space-y-4 rounded-2xl border border-brand-200 bg-white p-6 lg:col-span-2">
				<h1 className="text-3xl">Book {service?.title}</h1>
				<div>
					<p className="mb-1 text-sm font-medium">Select date</p>
					<DatePicker value={date} onChange={setDate} min={todayISO()} />
				</div>

				<div>
					<p className="mb-2 text-sm font-medium">Available slots</p>
					{slotLoading ? (
						<LoadingSpinner label="Loading slots..." />
					) : (
						<TimeSlotPicker slots={slots} selectedSlot={selectedSlot} onSelect={setSelectedSlot} />
					)}
				</div>

				{!booking ? (
					<button
						type="button"
						onClick={handleCreateBooking}
						disabled={createBookingMutation.isPending}
						className="rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white"
					>
						{createBookingMutation.isPending ? "Creating booking..." : "Create booking"}
					</button>
				) : (
					<PaymentButton booking={booking} />
				)}
			</div>

			<BookingSummaryCard service={service} date={date} timeSlot={selectedSlot} />
		</section>
	);
}

export default BookingPage;
