const { body } = require("express-validator");

const createServiceValidator = [
	body("title").trim().isLength({ min: 3 }).withMessage("Title is required"),
	body("category").trim().notEmpty().withMessage("Category is required"),
	body("description").trim().isLength({ min: 10 }).withMessage("Description is too short"),
	body("price").isFloat({ min: 0 }).withMessage("Price must be a positive number"),
	body("duration").isInt({ min: 15 }).withMessage("Duration must be at least 15 minutes"),
	body("images").optional().isArray().withMessage("Images must be an array"),
];

const updateServiceValidator = [
	body("title").optional().trim().isLength({ min: 3 }),
	body("category").optional().trim().notEmpty(),
	body("description").optional().trim().isLength({ min: 10 }),
	body("price").optional().isFloat({ min: 0 }),
	body("duration").optional().isInt({ min: 15 }),
	body("images").optional().isArray(),
	body("isActive").optional().isBoolean(),
];

module.exports = {
	createServiceValidator,
	updateServiceValidator,
};
