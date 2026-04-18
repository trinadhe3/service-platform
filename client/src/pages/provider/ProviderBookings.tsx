import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import DataTable, { type TableColumn } from "@/components/ui/DataTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getProviderBookings, updateProviderBookingStatus } from "@/services/providerService";
import type { ProviderBooking } from "@/types/dashboard";

function StatusStepper({ status }: { status: ProviderBooking["status"] }) {
  const steps: ProviderBooking["status"][] = ["CONFIRMED", "IN_PROGRESS", "COMPLETED"];
  const current = steps.indexOf(status);

  return (
    <div className="flex items-center gap-1">
      {steps.map((step, index) => (
        <span
          key={step}
          className={`h-2.5 w-2.5 rounded-full ${index <= current ? "bg-indigo-500" : "bg-slate-300 dark:bg-slate-700"}`}
          title={step}
        />
      ))}
    </div>
  );
}

export default function ProviderBookings() {
  const today = new Date().toISOString().slice(0, 10);
  const [date, setDate] = useState(today);
  const [status, setStatus] = useState("");
  const [rows, setRows] = useState<ProviderBooking[]>([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await getProviderBookings({ date, status: status || undefined, page: 0, size: 20 });
      setRows(data.content);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const transitionStatus = async (row: ProviderBooking) => {
    const next = row.status === "CONFIRMED" ? "IN_PROGRESS" : "COMPLETED";
    const confirmText = next === "IN_PROGRESS" ? "Start this service?" : "Mark service as completed?";
    if (!window.confirm(confirmText)) return;
    await updateProviderBookingStatus(row.id, next);
    toast.success(`Updated to ${next}`);
    await load();
  };

  const columns: TableColumn<ProviderBooking>[] = useMemo(
    () => [
      { key: "user", header: "User", render: (r) => r.userName },
      { key: "service", header: "Service", render: (r) => r.serviceName },
      { key: "date", header: "Date/Time", render: (r) => new Date(r.dateTime).toLocaleString("en-IN") },
      { key: "status", header: "Status", render: (r) => <StatusStepper status={r.status} /> },
      { key: "amount", header: "Amount", render: (r) => `₹${r.amount.toLocaleString("en-IN")}` },
      {
        key: "actions",
        header: "Actions",
        render: (r) =>
          r.status === "COMPLETED" ? (
            <span className="text-xs text-slate-500">Completed</span>
          ) : (
            <Button size="sm" onClick={() => void transitionStatus(r)}>
              {r.status === "CONFIRMED" ? "Start Service" : "Complete"}
            </Button>
          ),
      },
    ],
    [rows]
  );

  return (
    <div className="space-y-4">
      <div className="grid gap-2 rounded-2xl border bg-white p-4 dark:bg-slate-900 sm:grid-cols-[180px_180px_auto]">
        <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="h-11 rounded-xl border border-slate-300 px-3 text-sm dark:bg-slate-900">
          <option value="">All Status</option>
          <option value="CONFIRMED">Confirmed</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
        </select>
        <Button variant="outline" onClick={() => void load()}>
          Apply Filters
        </Button>
      </div>

      <DataTable columns={columns} data={rows} loading={loading} getRowKey={(row) => row.id} />
    </div>
  );
}
