const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
	{
		booking: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Booking",
			required: true,
			index: true,
		},
		user: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
			index: true,
		},
		amount: {
			type: Number,
			required: true,
			min: 0,
		},
		currency: {
			type: String,
			required: true,
			default: "INR",
		},
		method: {
			type: String,
			enum: ["razorpay", "stripe"],
			default: "razorpay",
		},
		razorpayOrderId: {
			type: String,
			default: "",
			index: true,
		},
		razorpayPaymentId: {
			type: String,
			default: "",
			index: true,
		},
		status: {
			type: String,
			enum: ["created", "paid", "failed", "refunded"],
			default: "created",
			index: true,
		},
	},
	{
		timestamps: { createdAt: true, updatedAt: true },
		versionKey: false,
	}
);

module.exports = mongoose.model("Payment", paymentSchema);
