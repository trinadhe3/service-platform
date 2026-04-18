import { Link, NavLink, useNavigate } from "react-router-dom";
import { getStoredUser, clearAuthStorage } from "../../utils/storage";

function Navbar() {
	const user = getStoredUser();
	const navigate = useNavigate();

	const handleLogout = () => {
		clearAuthStorage();
		navigate("/login");
	};

	return (
		<header className="sticky top-0 z-30 border-b border-brand-200/70 bg-white/80 backdrop-blur">
			<nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
				<Link to="/" className="text-lg font-bold tracking-tight text-brand-700">
					ServiceHub
				</Link>
				<div className="flex items-center gap-4 text-sm font-medium">
					<NavLink to="/services" className="hover:text-brand-700">
						Services
					</NavLink>
					{!user ? (
						<>
							<NavLink to="/login" className="hover:text-brand-700">
								Login
							</NavLink>
							<NavLink to="/register" className="rounded-full bg-brand-600 px-3 py-1.5 text-white">
								Register
							</NavLink>
						</>
					) : (
						<>
							{user.role === "user" && <NavLink to="/dashboard/customer">Dashboard</NavLink>}
							{user.role === "provider" && <NavLink to="/dashboard/provider">Provider</NavLink>}
							{user.role === "admin" && <NavLink to="/dashboard/admin">Admin</NavLink>}
							<button
								type="button"
								onClick={handleLogout}
								className="rounded-full border border-brand-300 px-3 py-1.5 hover:bg-brand-50"
							>
								Logout
							</button>
						</>
					)}
				</div>
			</nav>
		</header>
	);
}

export default Navbar;
