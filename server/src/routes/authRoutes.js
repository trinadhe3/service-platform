const express = require("express");
const validateRequest = require("../middlewares/validateRequest");
const { register, login, refreshToken, logout } = require("../controllers/authController");
const {
	registerValidator,
	loginValidator,
	refreshTokenValidator,
} = require("../validators/authValidators");

const router = express.Router();

router.post("/register", registerValidator, validateRequest, register);
router.post("/login", loginValidator, validateRequest, login);
router.post("/refresh-token", refreshTokenValidator, validateRequest, refreshToken);
router.post("/logout", logout);

module.exports = router;
