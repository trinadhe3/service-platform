const mongoose = require("mongoose");
const Service = require("./Service");

const reviewSchema = new mongoose.Schema(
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
		booking: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Booking",
			required: true,
			unique: true,
		},
		rating: {
			type: Number,
			required: true,
			min: 1,
			max: 5,
		},
		comment: {
			type: String,
			trim: true,
			default: "",
			maxlength: 1000,
		},
	},
	{
		timestamps: { createdAt: true, updatedAt: false },
		versionKey: false,
	}
);

reviewSchema.index({ service: 1, createdAt: -1 });

reviewSchema.statics.recalculateServiceRating = async function recalculateServiceRating(serviceId) {
	const result = await this.aggregate([
		{ $match: { service: serviceId } },
		{
			$group: {
				_id: "$service",
				average: { $avg: "$rating" },
				count: { $sum: 1 },
			},
		},
	]);

	if (!result.length) {
		await Service.findByIdAndUpdate(serviceId, {
			$set: { "rating.average": 0, "rating.count": 0 },
		});
		return;
	}

	await Service.findByIdAndUpdate(serviceId, {
		$set: {
			"rating.average": Number(result[0].average.toFixed(2)),
			"rating.count": result[0].count,
		},
	});
};

reviewSchema.post("save", async function postSave() {
	await this.constructor.recalculateServiceRating(this.service);
});

module.exports = mongoose.model("Review", reviewSchema);
