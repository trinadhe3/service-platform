const User = require("../models/User");
const Booking = require("../models/Booking");
const Service = require("../models/Service");

const getUsers = async (_req, res, next) => {
	try {
		const users = await User.find().select("-password -refreshToken").sort({ createdAt: -1 });
		return res.status(200).json(users);
	} catch (error) {
		return next(error);
	}
};

const getBookings = async (_req, res, next) => {
	try {
		const bookings = await Booking.find()
			.populate("user", "name email")
			.populate("provider", "name email")
			.populate("service", "title category")
			.sort({ createdAt: -1 });
		return res.status(200).json(bookings);
	} catch (error) {
		return next(error);
	}
};

const getAnalytics = async (_req, res, next) => {
	try {
		const [totalUsers, totalProviders, totalServices, bookings, revenue] = await Promise.all([
			User.countDocuments(),
			User.countDocuments({ role: "provider" }),
			Service.countDocuments(),
			Booking.countDocuments(),
			Booking.aggregate([
				{ $match: { paymentStatus: "paid" } },
				{ $group: { _id: null, total: { $sum: "$amount" } } },
			]),
		]);

		return res.status(200).json({
			totalUsers,
			totalProviders,
			totalServices,
			totalBookings: bookings,
			totalRevenue: revenue[0]?.total || 0,
		});
	} catch (error) {
		return next(error);
	}
};

const approveProvider = async (req, res, next) => {
	try {
		const { approved = true } = req.body;
		const user = await User.findById(req.params.id);
		if (!user) {
			return res.status(404).json({ message: "User not found" });
		}

		if (approved) {
			user.role = "provider";
			user.providerStatus = "approved";
		} else {
			user.role = "user";
			user.providerStatus = "rejected";
		}

		await user.save();
		return res.status(200).json({ message: "Provider status updated", user: user.toSafeObject() });
	} catch (error) {
		return next(error);
	}
};

module.exports = {
	getUsers,
	getBookings,
	getAnalytics,
	approveProvider,
};
