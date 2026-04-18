import api from "./axios";

export const createBooking = async (payload) => {
	const { data } = await api.post("/bookings", payload);
	return data;
};

export const fetchMyBookings = async () => {
	const { data } = await api.get("/bookings/my");
	return data;
};

export const fetchProviderBookings = async () => {
	const { data } = await api.get("/bookings/provider");
	return data;
};

export const updateBookingStatus = async (id, status) => {
	const { data } = await api.put(`/bookings/${id}/status`, { status });
	return data;
};

export const fetchBookingById = async (id) => {
	const { data } = await api.get(`/bookings/${id}`);
	return data;
};

export const fetchProviderAvailability = async (providerId, date) => {
	const { data } = await api.get(`/availability/${providerId}`, { params: { date } });
	return data;
};

export const setProviderAvailability = async (payload) => {
	const { data } = await api.post("/availability", payload);
	return data;
};
