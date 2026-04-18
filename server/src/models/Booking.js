const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
	{
		user: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
			index: true,
		},
		service: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Service",
			required: true,
			index: true,
		},
		provider: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
			index: true,
		},
		date: {
			type: String,
			required: true,
			index: true,
		},
		timeSlot: {
			type: String,
			required: true,
		},
		status: {
			type: String,
			enum: ["pending", "confirmed", "rejected", "cancelled", "completed"],
			default: "pending",
			index: true,
		},
		paymentStatus: {
			type: String,
			enum: ["unpaid", "paid", "failed", "refunded"],
			default: "unpaid",
			index: true,
		},
		paymentId: {
			type: String,
			default: "",
		},
		amount: {
			type: Number,
			required: true,
			min: 0,
		},
	},
	{
		timestamps: { createdAt: true, updatedAt: true },
		versionKey: false,
	}
);

bookingSchema.index({ provider: 1, date: 1, timeSlot: 1 }, { unique: true });

module.exports = mongoose.model("Booking", bookingSchema);
