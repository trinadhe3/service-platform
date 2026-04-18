import { useEffect, useState } from "react";

let listeners = [];
let toastState = [];

export const pushToast = (message, type = "info") => {
	const toast = { id: `${Date.now()}-${Math.random()}`, message, type };
	toastState = [toast, ...toastState].slice(0, 4);
	listeners.forEach((listener) => listener(toastState));
};

export const useToast = () => {
	const [toasts, setToasts] = useState(toastState);

	useEffect(() => {
		listeners.push(setToasts);
		return () => {
			listeners = listeners.filter((listener) => listener !== setToasts);
		};
	}, []);

	const removeToast = (id) => {
		toastState = toastState.filter((toast) => toast.id !== id);
		listeners.forEach((listener) => listener(toastState));
	};

	return { toasts, removeToast, pushToast };
};
