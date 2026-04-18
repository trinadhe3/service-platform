import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createBooking, fetchMyBookings, fetchProviderBookings, updateBookingStatus } from "../../api/bookingApi";

export const useMyBookingsQuery = () =>
	useQuery({
		queryKey: ["bookings", "my"],
		queryFn: fetchMyBookings,
	});

export const useProviderBookingsQuery = () =>
	useQuery({
		queryKey: ["bookings", "provider"],
		queryFn: fetchProviderBookings,
	});

export const useCreateBookingMutation = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: createBooking,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["bookings"] });
		},
	});
};

export const useUpdateBookingStatusMutation = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: ({ id, status }) => updateBookingStatus(id, status),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["bookings"] });
		},
	});
};
