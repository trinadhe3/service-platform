import { getStoredUser } from "../utils/storage";

export const useRole = () => {
	const user = getStoredUser();
	return user?.role || "guest";
};
