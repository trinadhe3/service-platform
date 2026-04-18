const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { generateAccessToken, generateRefreshToken } = require("../utils/generateTokens");

const register = async (req, res, next) => {
	try {
		const { name, email, password, phone } = req.body;

		const existing = await User.findOne({ email });
		if (existing) {
			return res.status(409).json({ message: "Email already in use" });
		}

		// Security: never trust role from public registration payload.
		const user = await User.create({
			name,
			email,
			password,
			phone,
			role: "user",
			providerStatus: "none",
		});

		return res.status(201).json({
			message: "Registration successful",
			user: user.toSafeObject(),
		});
	} catch (error) {
		return next(error);
	}
};

const login = async (req, res, next) => {
	try {
		const { email, password } = req.body;
		const user = await User.findOne({ email }).select("+password +refreshToken");

		if (!user || !(await user.comparePassword(password))) {
			return res.status(401).json({ message: "Invalid credentials" });
		}

		const accessToken = generateAccessToken(user);
		const refreshToken = generateRefreshToken(user);

		user.refreshToken = refreshToken;
		await user.save();

		return res.status(200).json({
			message: "Login successful",
			accessToken,
			refreshToken,
			user: user.toSafeObject(),
		});
	} catch (error) {
		return next(error);
	}
};

const refreshToken = async (req, res, next) => {
	try {
		const incomingToken = req.body.refreshToken || req.cookies.refreshToken;
		if (!incomingToken) {
			return res.status(401).json({ message: "Refresh token required" });
		}

		const decoded = jwt.verify(incomingToken, process.env.JWT_REFRESH_SECRET);
		const user = await User.findById(decoded.id).select("+refreshToken");

		if (!user || user.refreshToken !== incomingToken) {
			return res.status(401).json({ message: "Invalid refresh token" });
		}

		const accessToken = generateAccessToken(user);
		const newRefreshToken = generateRefreshToken(user);
		user.refreshToken = newRefreshToken;
		await user.save();

		return res.status(200).json({
			accessToken,
			refreshToken: newRefreshToken,
		});
	} catch (error) {
		return res.status(401).json({ message: "Refresh token expired or invalid" });
	}
};

const logout = async (req, res, next) => {
	try {
		const incomingToken = req.body.refreshToken || req.cookies.refreshToken;
		if (incomingToken) {
			const user = await User.findOne({ refreshToken: incomingToken }).select("+refreshToken");
			if (user) {
				user.refreshToken = "";
				await user.save();
			}
		}

		return res.status(200).json({ message: "Logged out successfully" });
	} catch (error) {
		return next(error);
	}
};

module.exports = {
	register,
	login,
	refreshToken,
	logout,
};
