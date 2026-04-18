import api from "./axios";

export const createOrder = async (bookingId) => {
	const { data } = await api.post("/payments/create-order", { bookingId });
	return data;
};

export const verifyPayment = async (payload) => {
	const { data } = await api.post("/payments/verify", payload);
	return data;
};

export const fetchPaymentHistory = async () => {
	const { data } = await api.get("/payments/history");
	return data;
};
