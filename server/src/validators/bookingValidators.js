const { body } = require("express-validator");

const createBookingValidator = [
	body("serviceId").isMongoId().withMessage("Valid serviceId is required"),
	body("date")
		.matches(/^\d{4}-\d{2}-\d{2}$/)
		.withMessage("Date must be YYYY-MM-DD"),
	body("timeSlot")
		.matches(/^\d{2}:\d{2}-\d{2}:\d{2}$/)
		.withMessage("timeSlot must be HH:mm-HH:mm"),
];

const updateBookingStatusValidator = [
	body("status")
		.isIn(["confirmed", "rejected", "cancelled", "completed"])
		.withMessage("Invalid booking status"),
];

module.exports = {
	createBookingValidator,
	updateBookingStatusValidator,
};
