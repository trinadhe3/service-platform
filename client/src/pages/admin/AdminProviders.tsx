import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import DataTable, { type TableColumn } from "@/components/ui/DataTable";
import { Button } from "@/components/ui/button";
import { approveProvider, getApprovedProviders, getPendingProviders, rejectProvider } from "@/services/adminService";
import type { ApprovedProviderItem, ProviderApprovalItem } from "@/types/dashboard";

export default function AdminProviders() {
  const [pending, setPending] = useState<ProviderApprovalItem[]>([]);
  const [approved, setApproved] = useState<ApprovedProviderItem[]>([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const [pendingRes, approvedRes] = await Promise.all([getPendingProviders(), getApprovedProviders({ page: 0, size: 50 })]);
      setPending(pendingRes);
      setApproved(approvedRes.content);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const action = async (id: number, type: "approve" | "reject") => {
    if (type === "approve") {
      await approveProvider(id);
      toast.success("Provider approved");
    } else {
      await rejectProvider(id);
      toast.success("Provider rejected");
    }
    await load();
  };

  const columns: TableColumn<ApprovedProviderItem>[] = [
    { key: "name", header: "Name", render: (r) => r.businessName },
    { key: "rating", header: "Rating", render: (r) => r.rating.toFixed(1) },
    { key: "bookings", header: "Bookings", render: (r) => r.bookings },
    { key: "revenue", header: "Revenue", render: (r) => `₹${r.revenue.toLocaleString("en-IN")}` },
    { key: "view", header: "", render: () => <Button variant="outline" size="sm">View</Button> },
  ];

  return (
    <div className="space-y-5">
      <section>
        <h2 className="mb-3 text-lg font-bold">Pending Approvals</h2>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {pending.map((item) => (
            <article key={item.id} className="rounded-2xl border bg-white p-4 dark:bg-slate-900">
              <h3 className="font-semibold">{item.businessName}</h3>
              <p className="text-sm text-slate-500">{item.email}</p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.description}</p>
              <div className="mt-4 flex gap-2">
                <Button size="sm" onClick={() => void action(item.id, "approve")}>Approve</Button>
                <Button size="sm" variant="outline" onClick={() => void action(item.id, "reject")}>Reject</Button>
              </div>
            </article>
          ))}
          {pending.length === 0 ? <p className="text-sm text-slate-500">No pending approvals</p> : null}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold">Approved Providers</h2>
        <DataTable columns={columns} data={approved} loading={loading} getRowKey={(row) => row.id} />
      </section>
    </div>
  );
}
