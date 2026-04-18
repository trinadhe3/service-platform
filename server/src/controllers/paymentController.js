const crypto = require("crypto");
const getRazorpayClient = require("../config/razorpay");
const Booking = require("../models/Booking");
const Payment = require("../models/Payment");

const createOrder = async (req, res, next) => {
	try {
		const { bookingId } = req.body;
		const booking = await Booking.findById(bookingId);

		if (!booking) {
			return res.status(404).json({ message: "Booking not found" });
		}

		if (String(booking.user) !== String(req.user._id) && req.user.role !== "admin") {
			return res.status(403).json({ message: "Not allowed" });
		}

		const options = {
			amount: Math.round(booking.amount * 100),
			currency: "INR",
			receipt: `booking_${booking._id}`,
		};

		const razorpay = getRazorpayClient();
		const order = await razorpay.orders.create(options);

		const payment = await Payment.create({
			booking: booking._id,
			user: booking.user,
			amount: booking.amount,
			currency: "INR",
			method: "razorpay",
			razorpayOrderId: order.id,
			status: "created",
		});

		return res.status(201).json({ order, paymentId: payment._id });
	} catch (error) {
		return next(error);
	}
};

const verifyPayment = async (req, res, next) => {
	try {
		const { bookingId, razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body;

		const body = `${razorpayOrderId}|${razorpayPaymentId}`;
		const expectedSignature = crypto
			.createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
			.update(body)
			.digest("hex");

		if (expectedSignature !== razorpaySignature) {
			await Payment.findOneAndUpdate(
				{ razorpayOrderId },
				{ $set: { status: "failed", razorpayPaymentId } }
			);

			return res.status(400).json({ message: "Invalid payment signature" });
		}

		const booking = await Booking.findById(bookingId);
		if (!booking) {
			return res.status(404).json({ message: "Booking not found" });
		}

		booking.paymentStatus = "paid";
		booking.status = "confirmed";
		booking.paymentId = razorpayPaymentId;
		await booking.save();

		await Payment.findOneAndUpdate(
			{ razorpayOrderId },
			{
				$set: {
					status: "paid",
					razorpayPaymentId,
				},
			}
		);

		return res.status(200).json({ message: "Payment verified", booking });
	} catch (error) {
		return next(error);
	}
};

const getPaymentHistory = async (req, res, next) => {
	try {
		const payments = await Payment.find({ user: req.user._id })
			.populate("booking")
			.sort({ createdAt: -1 });
		return res.status(200).json(payments);
	} catch (error) {
		return next(error);
	}
};

module.exports = {
	createOrder,
	verifyPayment,
	getPaymentHistory,
};
