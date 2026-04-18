import { Link } from "react-router-dom";

function ServiceCard({ service }) {
	return (
		<article className="group rounded-2xl border border-brand-200 bg-white p-4 shadow-panel transition hover:-translate-y-1">
			<p className="mb-2 text-xs uppercase tracking-wide text-brand-600">{service.category}</p>
			<h3 className="text-lg font-semibold">{service.title}</h3>
			<p className="mt-2 line-clamp-2 text-sm text-slate-600">{service.description}</p>
			<div className="mt-4 flex items-center justify-between">
				<span className="font-semibold text-brand-700">Rs {service.price}</span>
				<span className="text-xs text-slate-500">{service.duration} min</span>
			</div>
			<Link
				to={`/services/${service._id}`}
				className="mt-4 inline-flex rounded-full bg-brand-600 px-4 py-2 text-sm font-medium text-white"
			>
				View details
			</Link>
		</article>
	);
}

export default ServiceCard;
