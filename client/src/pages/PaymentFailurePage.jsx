import { Link } from "react-router-dom";

function PaymentFailurePage() {
	return (
		<section className="page-enter rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-panel">
			<h1 className="text-3xl text-rose-700">Payment Failed</h1>
			<p className="mt-3 text-slate-600">Your booking is still pending. Please try payment again.</p>
			<Link to="/dashboard/customer" className="mt-6 inline-flex rounded-full bg-brand-600 px-5 py-2.5 text-white">
				Back to Dashboard
			</Link>
		</section>
	);
}

export default PaymentFailurePage;
