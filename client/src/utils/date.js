import { format, parseISO } from "date-fns";

export const formatDateLabel = (dateStr) => {
	try {
		return format(parseISO(dateStr), "EEE, MMM dd yyyy");
	} catch {
		return dateStr;
	}
};

export const todayISO = () => format(new Date(), "yyyy-MM-dd");
