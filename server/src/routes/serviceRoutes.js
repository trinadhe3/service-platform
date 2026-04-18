const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");
const validateRequest = require("../middlewares/validateRequest");
const {
	getServices,
	getServiceById,
	createService,
	updateService,
	deleteService,
} = require("../controllers/serviceController");
const { createServiceValidator, updateServiceValidator } = require("../validators/serviceValidators");

const router = express.Router();

router.get("/", getServices);
router.get("/:id", getServiceById);
router.post(
	"/",
	authMiddleware,
	roleMiddleware("provider", "admin"),
	createServiceValidator,
	validateRequest,
	createService
);
router.put(
	"/:id",
	authMiddleware,
	roleMiddleware("provider", "admin"),
	updateServiceValidator,
	validateRequest,
	updateService
);
router.delete("/:id", authMiddleware, roleMiddleware("provider", "admin"), deleteService);

module.exports = router;
