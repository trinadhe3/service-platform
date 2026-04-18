const { parseISO, getDay } = require("date-fns");
const Availability = require("../models/Availability");
const { generateSlots } = require("../utils/slotUtils");

const getAvailability = async (req, res, next) => {
	try {
		const { providerId } = req.params;
		const { date } = req.query;
		const availability = await Availability.findOne({ provider: providerId });

		if (!availability) {
			return res.status(200).json({ slots: [] });
		}

		const day = getDay(parseISO(date));
		if (!availability.weekdays.includes(day)) {
			return res.status(200).json({ slots: [] });
		}

		const allSlots = generateSlots(
			availability.startTime,
			availability.endTime,
			availability.slotDuration
		);

		const booked = availability.bookedSlots
			.filter((entry) => entry.date === date)
			.map((entry) => entry.slot);

		const slots = allSlots.map((slot) => ({
			slot,
			isAvailable: !booked.includes(slot),
		}));

		return res.status(200).json({ slots });
	} catch (error) {
		return next(error);
	}
};

const setAvailability = async (req, res, next) => {
	try {
		const payload = {
			weekdays: req.body.weekdays,
			startTime: req.body.startTime,
			endTime: req.body.endTime,
			slotDuration: req.body.slotDuration,
		};

		const availability = await Availability.findOneAndUpdate(
			{ provider: req.user._id },
			{ $set: payload },
			{ new: true, upsert: true, setDefaultsOnInsert: true }
		);

		return res.status(200).json(availability);
	} catch (error) {
		return next(error);
	}
};

module.exports = {
	getAvailability,
	setAvailability,
};
