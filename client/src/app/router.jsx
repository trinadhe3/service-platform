import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import LandingPage from "../pages/LandingPage";
import ServicesPage from "../pages/ServicesPage";
import ServiceDetailPage from "../pages/ServiceDetailPage";
import BookingPage from "../pages/BookingPage";
import PaymentSuccessPage from "../pages/PaymentSuccessPage";
import PaymentFailurePage from "../pages/PaymentFailurePage";
import CustomerDashboard from "../pages/CustomerDashboard";
import ProviderDashboard from "../pages/ProviderDashboard";
import AdminDashboard from "../pages/AdminDashboard";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import ProtectedRoute from "../components/common/ProtectedRoute";

export const router = createBrowserRouter([
	{
		path: "/",
		element: <App />,
		children: [
			{ index: true, element: <LandingPage /> },
			{ path: "services", element: <ServicesPage /> },
			{ path: "services/:id", element: <ServiceDetailPage /> },
			{
				path: "booking/:serviceId",
				element: (
					<ProtectedRoute roles={["user", "admin"]}>
						<BookingPage />
					</ProtectedRoute>
				),
			},
			{ path: "payment-success", element: <PaymentSuccessPage /> },
			{ path: "payment-failure", element: <PaymentFailurePage /> },
			{
				path: "dashboard/customer",
				element: (
					<ProtectedRoute roles={["user", "admin"]}>
						<CustomerDashboard />
					</ProtectedRoute>
				),
			},
			{
				path: "dashboard/provider",
				element: (
					<ProtectedRoute roles={["provider", "admin"]}>
						<ProviderDashboard />
					</ProtectedRoute>
				),
			},
			{
				path: "dashboard/admin",
				element: (
					<ProtectedRoute roles={["admin"]}>
						<AdminDashboard />
					</ProtectedRoute>
				),
			},
			{ path: "login", element: <LoginPage /> },
			{ path: "register", element: <RegisterPage /> },
		],
	},
]);
