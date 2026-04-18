import { Outlet } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Toast from "./components/common/Toast";
import { useToast } from "./hooks/useToast";

function App() {
	const { toasts, removeToast } = useToast();

	return (
		<div className="min-h-screen">
			<Navbar />
			<main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
				<Outlet />
			</main>
			<Footer />
			<Toast toasts={toasts} removeToast={removeToast} />
		</div>
	);
}

export default App;
