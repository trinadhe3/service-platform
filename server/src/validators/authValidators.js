const { body } = require("express-validator");

const registerValidator = [
	body("name").trim().isLength({ min: 2 }).withMessage("Name is required"),
	body("email").isEmail().withMessage("Valid email is required"),
	body("password")
		.isLength({ min: 6 })
		.withMessage("Password must be at least 6 characters"),
	body("phone").optional().isLength({ min: 8, max: 20 }).withMessage("Invalid phone number"),
];

const loginValidator = [
	body("email").isEmail().withMessage("Valid email is required"),
	body("password").notEmpty().withMessage("Password is required"),
];

const refreshTokenValidator = [
	body("refreshToken").optional().isString().withMessage("Invalid refresh token format"),
];

module.exports = {
	registerValidator,
	loginValidator,
	refreshTokenValidator,
};
