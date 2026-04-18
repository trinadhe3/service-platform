const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");
const { getAvailability, setAvailability } = require("../controllers/availabilityController");

const router = express.Router();

router.get("/:providerId", getAvailability);
router.post("/", authMiddleware, roleMiddleware("provider", "admin"), setAvailability);

module.exports = router;
