import { Link, useParams } from "react-router-dom";
import { useServiceQuery } from "../features/services/useServicesQuery";
import { useServiceReviewsQuery } from "../features/reviews/useReviewsQuery";
import LoadingSpinner from "../components/common/LoadingSpinner";
import ProviderCard from "../components/provider/ProviderCard";
import ReviewCard from "../components/reviews/ReviewCard";

function ServiceDetailPage() {
	const { id } = useParams();
	const { data: service, isLoading, error } = useServiceQuery(id);
	const { data: reviews = [], isLoading: loadingReviews } = useServiceReviewsQuery(id);

	if (isLoading) return <LoadingSpinner label="Loading service..." />;
	if (error || !service) return <p className="text-rose-600">Unable to load service details.</p>;

	return (
		<section className="page-enter grid gap-6 lg:grid-cols-3">
			<div className="space-y-4 rounded-2xl border border-brand-200 bg-white p-6 shadow-panel lg:col-span-2">
				<p className="text-xs uppercase tracking-wide text-brand-700">{service.category}</p>
				<h1 className="text-3xl">{service.title}</h1>
				<p className="text-slate-600">{service.description}</p>
				<div className="flex items-center justify-between rounded-xl bg-brand-50 p-4">
					<p className="text-xl font-semibold text-brand-700">Rs {service.price}</p>
					<p className="text-sm text-slate-600">{service.duration} min session</p>
				</div>
				<Link to={`/booking/${service._id}`} className="inline-flex rounded-full bg-brand-600 px-5 py-2.5 text-white">
					Book this service
				</Link>
			</div>

			<div className="space-y-4">
				<ProviderCard provider={service.provider} />
			</div>

			<div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-3">
				<h2 className="text-2xl">Reviews</h2>
				{loadingReviews ? (
					<div className="mt-4">
						<LoadingSpinner label="Loading reviews..." />
					</div>
				) : (
					<div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
						{reviews.length ? (
							reviews.map((review) => <ReviewCard key={review._id} review={review} />)
						) : (
							<p className="text-sm text-slate-600">No reviews yet.</p>
						)}
					</div>
				)}
			</div>
		</section>
	);
}

export default ServiceDetailPage;
