const mongoose = require("mongoose");

const availabilitySchema = new mongoose.Schema(
	{
		provider: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
			unique: true,
			index: true,
		},
		weekdays: {
			type: [Number],
			required: true,
			default: [1, 2, 3, 4, 5],
			validate: {
				validator: (value) => value.every((day) => day >= 0 && day <= 6),
				message: "Weekdays must be between 0 (Sunday) and 6 (Saturday)",
			},
		},
		startTime: {
			type: String,
			required: true,
			default: "09:00",
		},
		endTime: {
			type: String,
			required: true,
			default: "18:00",
		},
		slotDuration: {
			type: Number,
			required: true,
			default: 30,
			min: 15,
		},
		bookedSlots: {
			type: [
				{
					date: { type: String, required: true },
					slot: { type: String, required: true },
					booking: { type: mongoose.Schema.Types.ObjectId, ref: "Booking" },
				},
			],
			default: [],
		},
	},
	{
		timestamps: true,
		versionKey: false,
	}
);

availabilitySchema.index({ provider: 1, "bookedSlots.date": 1 });

module.exports = mongoose.model("Availability", availabilitySchema);
