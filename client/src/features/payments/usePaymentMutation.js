import { useMutation } from "@tanstack/react-query";
import { createOrder, verifyPayment } from "../../api/paymentApi";

export const useCreateOrderMutation = () =>
	useMutation({
		mutationFn: createOrder,
	});

export const useVerifyPaymentMutation = () =>
	useMutation({
		mutationFn: verifyPayment,
	});
