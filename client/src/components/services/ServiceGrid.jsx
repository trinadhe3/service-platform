import ServiceCard from "./ServiceCard";
import LoadingSpinner from "../common/LoadingSpinner";

function ServiceGrid({ services = [], isLoading, error }) {
	if (isLoading) return <LoadingSpinner label="Loading services..." />;
	if (error) return <p className="text-sm text-rose-600">Unable to load services.</p>;
	if (!services.length) return <p className="text-sm text-slate-600">No services found.</p>;

	return (
		<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{services.map((service) => (
				<ServiceCard key={service._id} service={service} />
			))}
		</div>
	);
}

export default ServiceGrid;
