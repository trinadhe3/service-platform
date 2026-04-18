const { parse, format, addMinutes, isBefore, isEqual } = require("date-fns");

const generateSlots = (startTime, endTime, slotDuration) => {
	const baseDate = "2000-01-01";
	let current = parse(`${baseDate} ${startTime}`, "yyyy-MM-dd HH:mm", new Date());
	const end = parse(`${baseDate} ${endTime}`, "yyyy-MM-dd HH:mm", new Date());
	const slots = [];

	while (isBefore(current, end) || isEqual(current, end)) {
		const next = addMinutes(current, slotDuration);
		if (isAfterOrEqual(next, end)) {
			slots.push(`${format(current, "HH:mm")}-${format(next, "HH:mm")}`);
		}
		current = next;
	}

	return slots;
};

const isAfterOrEqual = (left, right) => isBefore(left, right) || isEqual(left, right);

module.exports = {
	generateSlots,
};
