const Razorpay = require("razorpay");

let razorpayClient;

const getRazorpayClient = () => {
	if (razorpayClient) {
		return razorpayClient;
	}

	if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
		throw new Error("Razorpay credentials are missing. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET.");
	}

	razorpayClient = new Razorpay({
		key_id: process.env.RAZORPAY_KEY_ID,
		key_secret: process.env.RAZORPAY_KEY_SECRET,
	});

	return razorpayClient;
};

module.exports = getRazorpayClient;
