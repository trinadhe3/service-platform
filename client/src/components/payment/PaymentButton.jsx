import { useNavigate } from "react-router-dom";
import { useCreateOrderMutation, useVerifyPaymentMutation } from "../../features/payments/usePaymentMutation";
import { getStoredUser } from "../../utils/storage";
import { pushToast } from "../../hooks/useToast";

function PaymentButton({ booking, disabled }) {
	const user = getStoredUser();
	const navigate = useNavigate();
	const createOrderMutation = useCreateOrderMutation();
	const verifyMutation = useVerifyPaymentMutation();

	const loadRazorpayScript = async () => {
		if (window.Razorpay) return true;
		return new Promise((resolve) => {
			const script = document.createElement("script");
			script.src = "https://checkout.razorpay.com/v1/checkout.js";
			script.onload = () => resolve(true);
			script.onerror = () => resolve(false);
			document.body.appendChild(script);
		});
	};

	const handlePayNow = async () => {
		try {
			const loaded = await loadRazorpayScript();
			if (!loaded) {
				pushToast("Unable to load payment SDK", "error");
				return;
			}

			const { order } = await createOrderMutation.mutateAsync(booking._id);

			const options = {
				key: import.meta.env.VITE_RAZORPAY_KEY_ID,
				amount: order.amount,
				currency: order.currency,
				name: "ServiceHub",
				description: `Payment for ${booking.service?.title || "service"}`,
				order_id: order.id,
				handler: async (response) => {
					await verifyMutation.mutateAsync({
						bookingId: booking._id,
						razorpayOrderId: response.razorpay_order_id,
						razorpayPaymentId: response.razorpay_payment_id,
						razorpaySignature: response.razorpay_signature,
					});
					navigate(`/payment-success?bookingId=${booking._id}`);
				},
				prefill: {
					name: user?.name,
					email: user?.email,
					contact: user?.phone,
				},
				theme: {
					color: "#8f793f",
				},
			};

			const instance = new window.Razorpay(options);
			instance.on("payment.failed", () => navigate(`/payment-failure?bookingId=${booking._id}`));
			instance.open();
		} catch {
			pushToast("Payment initialization failed", "error");
		}
	};

	return (
		<button
			type="button"
			onClick={handlePayNow}
			disabled={disabled || createOrderMutation.isPending || verifyMutation.isPending}
			className="rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
		>
			{createOrderMutation.isPending || verifyMutation.isPending ? "Processing..." : "Pay Now"}
		</button>
	);
}

export default PaymentButton;
