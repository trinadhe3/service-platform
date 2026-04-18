function StarRating({ value = 0 }) {
	return (
		<div className="flex items-center gap-1 text-amber-500">
			{Array.from({ length: 5 }).map((_, index) => (
				<span key={index}>{index < value ? "★" : "☆"}</span>
			))}
		</div>
	);
}

export default StarRating;
