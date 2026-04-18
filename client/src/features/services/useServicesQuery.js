import { useQuery } from "@tanstack/react-query";
import { fetchServiceById, fetchServices } from "../../api/serviceApi";

export const useServicesQuery = (params) =>
	useQuery({
		queryKey: ["services", params],
		queryFn: () => fetchServices(params),
	});

export const useServiceQuery = (id) =>
	useQuery({
		queryKey: ["service", id],
		queryFn: () => fetchServiceById(id),
		enabled: Boolean(id),
	});
