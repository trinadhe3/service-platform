import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchServiceReviews, submitReview } from "../../api/reviewApi";

export const useServiceReviewsQuery = (serviceId) =>
	useQuery({
		queryKey: ["reviews", serviceId],
		queryFn: () => fetchServiceReviews(serviceId),
		enabled: Boolean(serviceId),
	});

export const useCreateReviewMutation = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: submitReview,
		onSuccess: (_data, variables) => {
			queryClient.invalidateQueries({ queryKey: ["reviews", variables.serviceId] });
		},
	});
};
