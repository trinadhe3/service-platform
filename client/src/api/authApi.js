import api from "./axios";

export const registerUser = async (payload) => {
	const { data } = await api.post("/auth/register", payload);
	return data;
};

export const loginUser = async (payload) => {
	const { data } = await api.post("/auth/login", payload);
	return data;
};

export const refreshToken = async (payload) => {
	const { data } = await api.post("/auth/refresh-token", payload);
	return data;
};

export const logoutUser = async (payload) => {
	const { data } = await api.post("/auth/logout", payload);
	return data;
};
