const { body } = require("express-validator");

const createReviewValidator = [
	body("bookingId").isMongoId().withMessage("Valid bookingId is required"),
	body("serviceId").isMongoId().withMessage("Valid serviceId is required"),
	body("rating").isInt({ min: 1, max: 5 }).withMessage("Rating must be between 1 and 5"),
	body("comment").optional().isLength({ max: 1000 }).withMessage("Comment is too long"),
];

module.exports = {
	createReviewValidator,
};
