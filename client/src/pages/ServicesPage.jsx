import { useState } from "react";
import { useServicesQuery } from "../features/services/useServicesQuery";
import ServiceGrid from "../components/services/ServiceGrid";

function ServicesPage() {
	const [filters, setFilters] = useState({ search: "", category: "", minPrice: "", rating: "" });
	const { data, isLoading, error } = useServicesQuery(filters);

	return (
		<section className="page-enter space-y-5">
			<h1 className="text-3xl">All Services</h1>
			<div className="grid gap-3 rounded-2xl border border-brand-200 bg-white p-4 sm:grid-cols-4">
				<input
					placeholder="Search"
					className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
					value={filters.search}
					onChange={(event) => setFilters((prev) => ({ ...prev, search: event.target.value }))}
				/>
				<input
					placeholder="Category"
					className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
					value={filters.category}
					onChange={(event) => setFilters((prev) => ({ ...prev, category: event.target.value }))}
				/>
				<input
					placeholder="Min Price"
					className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
					value={filters.minPrice}
					onChange={(event) => setFilters((prev) => ({ ...prev, minPrice: event.target.value }))}
				/>
				<input
					placeholder="Rating >="
					className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
					value={filters.rating}
					onChange={(event) => setFilters((prev) => ({ ...prev, rating: event.target.value }))}
				/>
			</div>

			<ServiceGrid services={data?.items || []} isLoading={isLoading} error={error} />
		</section>
	);
}

export default ServicesPage;
