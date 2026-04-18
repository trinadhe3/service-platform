const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");
const { createOrder, verifyPayment, getPaymentHistory } = require("../controllers/paymentController");

const router = express.Router();

router.post("/create-order", authMiddleware, roleMiddleware("user", "admin"), createOrder);
router.post("/verify", authMiddleware, roleMiddleware("user", "admin"), verifyPayment);
router.get("/history", authMiddleware, roleMiddleware("user", "admin"), getPaymentHistory);

module.exports = router;
