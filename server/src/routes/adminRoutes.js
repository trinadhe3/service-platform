const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");
const { getUsers, getBookings, getAnalytics, approveProvider } = require("../controllers/adminController");

const router = express.Router();

router.use(authMiddleware, roleMiddleware("admin"));

router.get("/users", getUsers);
router.get("/bookings", getBookings);
router.get("/analytics", getAnalytics);
router.put("/providers/:id/approve", approveProvider);

module.exports = router;
