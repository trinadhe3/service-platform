import { Link, useSearchParams } from "react-router-dom";

function PaymentSuccessPage() {
	const [params] = useSearchParams();
	const bookingId = params.get("bookingId");

	return (
		<section className="page-enter rounded-2xl border border-emerald-200 bg-white p-8 text-center shadow-panel">
			<h1 className="text-3xl text-emerald-700">Payment Successful</h1>
			<p className="mt-3 text-slate-600">Your booking has been confirmed.</p>
			{bookingId && <p className="mt-2 text-sm text-slate-500">Booking ID: {bookingId}</p>}
			<Link to="/dashboard/customer" className="mt-6 inline-flex rounded-full bg-brand-600 px-5 py-2.5 text-white">
				Go to Dashboard
			</Link>
		</section>
	);
}

export default PaymentSuccessPage;
