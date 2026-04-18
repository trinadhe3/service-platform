const Review = require("../models/Review");
const Booking = require("../models/Booking");

const createReview = async (req, res, next) => {
	try {
		const { bookingId, serviceId, rating, comment } = req.body;

		const booking = await Booking.findById(bookingId);
		if (!booking) {
			return res.status(404).json({ message: "Booking not found" });
		}

		if (String(booking.user) !== String(req.user._id)) {
			return res.status(403).json({ message: "Not allowed" });
		}

		if (booking.status !== "completed") {
			return res.status(400).json({ message: "Review allowed only for completed bookings" });
		}

		const review = await Review.create({
			user: req.user._id,
			service: serviceId,
			booking: bookingId,
			rating,
			comment,
		});

		return res.status(201).json(review);
	} catch (error) {
		if (error.code === 11000) {
			return res.status(409).json({ message: "Review already submitted for this booking" });
		}
		return next(error);
	}
};

const getServiceReviews = async (req, res, next) => {
	try {
		const reviews = await Review.find({ service: req.params.serviceId })
			.populate("user", "name avatar")
			.sort({ createdAt: -1 });

		return res.status(200).json(reviews);
	} catch (error) {
		return next(error);
	}
};

module.exports = {
	createReview,
	getServiceReviews,
};
