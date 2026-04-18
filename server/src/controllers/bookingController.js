const Booking = require("../models/Booking");
const Service = require("../models/Service");
const Availability = require("../models/Availability");

const createBooking = async (req, res, next) => {
	try {
		const { serviceId, date, timeSlot } = req.body;
		const service = await Service.findById(serviceId);
		if (!service || !service.isActive) {
			return res.status(404).json({ message: "Service not found or inactive" });
		}

		const existing = await Booking.findOne({
			provider: service.provider,
			date,
			timeSlot,
			status: { $in: ["pending", "confirmed"] },
		});

		if (existing) {
			return res.status(409).json({ message: "Selected slot already booked" });
		}

		const booking = await Booking.create({
			user: req.user._id,
			service: service._id,
			provider: service.provider,
			date,
			timeSlot,
			amount: service.price,
			status: "pending",
			paymentStatus: "unpaid",
		});

		await Availability.findOneAndUpdate(
			{ provider: service.provider },
			{
				$addToSet: {
					bookedSlots: {
						date,
						slot: timeSlot,
						booking: booking._id,
					},
				},
			}
		);

		return res.status(201).json(booking);
	} catch (error) {
		if (error.code === 11000) {
			return res.status(409).json({ message: "Selected slot already booked" });
		}
		return next(error);
	}
};

const getMyBookings = async (req, res, next) => {
	try {
		const bookings = await Booking.find({ user: req.user._id })
			.populate("service", "title category price")
			.populate("provider", "name")
			.sort({ createdAt: -1 });

		return res.status(200).json(bookings);
	} catch (error) {
		return next(error);
	}
};

const getProviderBookings = async (req, res, next) => {
	try {
		const bookings = await Booking.find({ provider: req.user._id })
			.populate("service", "title category")
			.populate("user", "name phone")
			.sort({ createdAt: -1 });

		return res.status(200).json(bookings);
	} catch (error) {
		return next(error);
	}
};

const updateBookingStatus = async (req, res, next) => {
	try {
		const { status } = req.body;
		const booking = await Booking.findById(req.params.id);
		if (!booking) {
			return res.status(404).json({ message: "Booking not found" });
		}

		const isOwner = String(booking.user) === String(req.user._id);
		const isProvider = String(booking.provider) === String(req.user._id);
		const isAdmin = req.user.role === "admin";

		if (!isOwner && !isProvider && !isAdmin) {
			return res.status(403).json({ message: "Not allowed" });
		}

		booking.status = status;
		await booking.save();

		return res.status(200).json(booking);
	} catch (error) {
		return next(error);
	}
};

const getBookingById = async (req, res, next) => {
	try {
		const booking = await Booking.findById(req.params.id)
			.populate("service")
			.populate("provider", "name phone")
			.populate("user", "name email phone");

		if (!booking) {
			return res.status(404).json({ message: "Booking not found" });
		}

		const isOwner = String(booking.user._id) === String(req.user._id);
		const isProvider = String(booking.provider._id) === String(req.user._id);
		if (!isOwner && !isProvider && req.user.role !== "admin") {
			return res.status(403).json({ message: "Not allowed" });
		}

		return res.status(200).json(booking);
	} catch (error) {
		return next(error);
	}
};

module.exports = {
	createBooking,
	getMyBookings,
	getProviderBookings,
	updateBookingStatus,
	getBookingById,
};
