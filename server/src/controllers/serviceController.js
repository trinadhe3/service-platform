const Service = require("../models/Service");
const { buildServiceQuery, getPagination } = require("../utils/apiFeatures");

const getServices = async (req, res, next) => {
	try {
		const filter = buildServiceQuery(req.query);
		const { page, limit, skip } = getPagination(req.query);

		const [items, total] = await Promise.all([
			Service.find(filter)
				.populate("provider", "name avatar role")
				.sort({ createdAt: -1 })
				.skip(skip)
				.limit(limit),
			Service.countDocuments(filter),
		]);

		return res.status(200).json({
			items,
			pagination: {
				page,
				limit,
				total,
				pages: Math.ceil(total / limit),
			},
		});
	} catch (error) {
		return next(error);
	}
};

const getServiceById = async (req, res, next) => {
	try {
		const service = await Service.findById(req.params.id).populate("provider", "name avatar phone");
		if (!service) {
			return res.status(404).json({ message: "Service not found" });
		}
		return res.status(200).json(service);
	} catch (error) {
		return next(error);
	}
};

const createService = async (req, res, next) => {
	try {
		const service = await Service.create({
			...req.body,
			provider: req.user._id,
		});
		return res.status(201).json(service);
	} catch (error) {
		return next(error);
	}
};

const updateService = async (req, res, next) => {
	try {
		const service = await Service.findById(req.params.id);
		if (!service) {
			return res.status(404).json({ message: "Service not found" });
		}

		if (String(service.provider) !== String(req.user._id) && req.user.role !== "admin") {
			return res.status(403).json({ message: "You can only update your own service" });
		}

		Object.assign(service, req.body);
		await service.save();

		return res.status(200).json(service);
	} catch (error) {
		return next(error);
	}
};

const deleteService = async (req, res, next) => {
	try {
		const service = await Service.findById(req.params.id);
		if (!service) {
			return res.status(404).json({ message: "Service not found" });
		}

		if (String(service.provider) !== String(req.user._id) && req.user.role !== "admin") {
			return res.status(403).json({ message: "You can only delete your own service" });
		}

		await service.deleteOne();
		return res.status(200).json({ message: "Service deleted" });
	} catch (error) {
		return next(error);
	}
};

module.exports = {
	getServices,
	getServiceById,
	createService,
	updateService,
	deleteService,
};
