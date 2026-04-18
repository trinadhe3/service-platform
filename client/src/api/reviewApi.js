import api from "./axios";

export const submitReview = async (payload) => {
	const { data } = await api.post("/reviews", payload);
	return data;
};

export const fetchServiceReviews = async (serviceId) => {
	const { data } = await api.get(`/reviews/${serviceId}`);
	return data;
};
