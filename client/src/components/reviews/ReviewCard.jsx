import StarRating from "./StarRating";

function ReviewCard({ review }) {
	return (
		<article className="rounded-xl border border-slate-200 bg-white p-4">
			<div className="flex items-center justify-between">
				<h4 className="font-semibold">{review.user?.name || "Anonymous"}</h4>
				<StarRating value={review.rating} />
			</div>
			<p className="mt-2 text-sm text-slate-600">{review.comment || "No comment"}</p>
		</article>
	);
}

export default ReviewCard;
