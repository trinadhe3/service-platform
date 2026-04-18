import { useMemo, useState } from "react";
import { clearAuthStorage, getStoredUser, setAuthStorage } from "../utils/storage";

export const useAuth = () => {
	const [user, setUser] = useState(getStoredUser());

	const isAuthenticated = useMemo(() => Boolean(user), [user]);

	const login = (payload) => {
		setAuthStorage(payload);
		setUser(payload.user);
	};

	const logout = () => {
		clearAuthStorage();
		setUser(null);
	};

	return {
		user,
		isAuthenticated,
		login,
		logout,
	};
};
