const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema(
	{
		title: {
			type: String,
			required: true,
			trim: true,
			minlength: 3,
			maxlength: 120,
			index: true,
		},
		category: {
			type: String,
			required: true,
			trim: true,
			index: true,
		},
		description: {
			type: String,
			required: true,
			trim: true,
			minlength: 10,
			maxlength: 2000,
		},
		price: {
			type: Number,
			required: true,
			min: 0,
		},
		duration: {
			type: Number,
			required: true,
			min: 15,
		},
		provider: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
			index: true,
		},
		images: {
			type: [String],
			default: [],
		},
		isActive: {
			type: Boolean,
			default: true,
			index: true,
		},
		rating: {
			average: { type: Number, default: 0, min: 0, max: 5 },
			count: { type: Number, default: 0, min: 0 },
		},
	},
	{
		timestamps: true,
		versionKey: false,
	}
);

serviceSchema.index({ title: "text", description: "text", category: "text" });

module.exports = mongoose.model("Service", serviceSchema);
