import { Link } from "react-router-dom";

function LandingPage() {
	const categories = ["Salon", "Cleaning", "Repair", "Wellness", "Home Care", "Car Wash"];

	return (
		<section className="page-enter space-y-12">
			<div className="relative overflow-hidden rounded-3xl border border-brand-200 bg-white p-8 shadow-panel sm:p-12">
				<div className="absolute -right-20 -top-24 h-56 w-56 rounded-full bg-brand-200/40 blur-2xl" />
				<p className="text-sm uppercase tracking-[0.2em] text-brand-700">Service Booking Platform</p>
				<h1 className="mt-3 max-w-2xl text-4xl leading-tight sm:text-5xl">
					Book trusted experts in minutes, pay securely online.
				</h1>
				<p className="mt-4 max-w-2xl text-slate-600">
					Discover local professionals, choose your date and time, and complete bookings with smooth
					online payment.
				</p>
				<div className="mt-6 flex flex-wrap gap-3">
					<Link to="/services" className="rounded-full bg-brand-600 px-5 py-2.5 text-white">
						Explore Services
					</Link>
					<Link to="/register" className="rounded-full border border-brand-300 px-5 py-2.5">
						Join Platform
					</Link>
				</div>
			</div>

			<div>
				<h2 className="text-2xl">Popular Categories</h2>
				<div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
					{categories.map((category) => (
						<div
							key={category}
							className="rounded-xl border border-brand-200 bg-white px-4 py-5 text-center text-sm shadow-sm"
						>
							{category}
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

export default LandingPage;
