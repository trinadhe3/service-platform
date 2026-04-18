const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");
const validateRequest = require("../middlewares/validateRequest");
const { createReview, getServiceReviews } = require("../controllers/reviewController");
const { createReviewValidator } = require("../validators/reviewValidators");

const router = express.Router();

router.post(
	"/",
	authMiddleware,
	roleMiddleware("user", "admin"),
	createReviewValidator,
	validateRequest,
	createReview
);
router.get("/:serviceId", getServiceReviews);

module.exports = router;
