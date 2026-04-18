import { Navigate, useLocation } from "react-router-dom";
import { getStoredUser } from "../../utils/storage";

function ProtectedRoute({ children, roles = [] }) {
	const user = getStoredUser();
	const location = useLocation();

	if (!user) {
		return <Navigate to="/login" replace state={{ from: location }} />;
	}

	if (roles.length && !roles.includes(user.role)) {
		return <Navigate to="/" replace />;
	}

	return children;
}

export default ProtectedRoute;
