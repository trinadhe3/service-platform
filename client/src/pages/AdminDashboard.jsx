import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../api/axios";
import LoadingSpinner from "../components/common/LoadingSpinner";
import AnalyticsChart from "../components/charts/AnalyticsChart";

function AdminDashboard() {
	const queryClient = useQueryClient();

	const analyticsQuery = useQuery({
		queryKey: ["admin", "analytics"],
		queryFn: async () => {
			const { data } = await api.get("/admin/analytics");
			return data;
		},
	});

	const usersQuery = useQuery({
		queryKey: ["admin", "users"],
		queryFn: async () => {
			const { data } = await api.get("/admin/users");
			return data;
		},
	});

	const approveMutation = useMutation({
		mutationFn: ({ id, approved }) => api.put(`/admin/providers/${id}/approve`, { approved }),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["admin"] });
		},
	});

	if (analyticsQuery.isLoading || usersQuery.isLoading) return <LoadingSpinner label="Loading admin dashboard..." />;

	return (
		<section className="page-enter space-y-6">
			<h1 className="text-3xl">Admin Dashboard</h1>
			<AnalyticsChart metrics={analyticsQuery.data} />

			<div className="rounded-2xl border border-slate-200 bg-white p-4">
				<h2 className="text-xl font-semibold">Users & Provider Approval</h2>
				<div className="mt-4 space-y-3">
					{(usersQuery.data || []).map((user) => (
						<div key={user._id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-100 p-3">
							<p className="text-sm">
								{user.name} ({user.email}) - {user.role}
							</p>
							<div className="flex gap-2">
								<button
									type="button"
									onClick={() => approveMutation.mutate({ id: user._id, approved: true })}
									className="rounded-lg border border-emerald-200 px-3 py-1 text-xs text-emerald-700"
								>
									Approve Provider
								</button>
								<button
									type="button"
									onClick={() => approveMutation.mutate({ id: user._id, approved: false })}
									className="rounded-lg border border-rose-200 px-3 py-1 text-xs text-rose-700"
								>
									Reject
								</button>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

export default AdminDashboard;
