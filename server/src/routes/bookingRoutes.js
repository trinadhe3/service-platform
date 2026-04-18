const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");
const validateRequest = require("../middlewares/validateRequest");
const {
	createBooking,
	getMyBookings,
	getProviderBookings,
	updateBookingStatus,
	getBookingById,
} = require("../controllers/bookingController");
const {
	createBookingValidator,
	updateBookingStatusValidator,
} = require("../validators/bookingValidators");

const router = express.Router();

router.post(
	"/",
	authMiddleware,
	roleMiddleware("user", "admin"),
	createBookingValidator,
	validateRequest,
	createBooking
);
router.get("/my", authMiddleware, roleMiddleware("user", "admin"), getMyBookings);
router.get("/provider", authMiddleware, roleMiddleware("provider", "admin"), getProviderBookings);
router.put(
	"/:id/status",
	authMiddleware,
	updateBookingStatusValidator,
	validateRequest,
	updateBookingStatus
);
router.get("/:id", authMiddleware, getBookingById);

module.exports = router;
