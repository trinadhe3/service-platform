import { Download } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import DataTable, { type TableColumn } from "@/components/ui/DataTable";
import StatusBadge from "@/components/ui/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getAdminBookings, updateBookingStatus } from "@/services/adminService";
import type { AdminBooking } from "@/types/dashboard";

export default function AdminBookings() {
  const [rows, setRows] = useState<AdminBooking[]>([]);
  const [expanded, setExpanded] = useState<number | null>(null);
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await getAdminBookings({ status: status || undefined, search: search || undefined, from: from || undefined, to: to || undefined, page, size: 10 });
      setRows(data.content);
      setTotalPages(data.totalPages);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, [page]);

  const handleStatusChange = async (id: number, value: string) => {
    await updateBookingStatus(id, value);
    toast.success("Booking status updated");
    await load();
  };

  const exportCsv = () => {
    const header = ["Code", "User", "Email", "Service", "Date/Time", "Amount", "Status"];
    const lines = rows.map((r) => [
      r.code,
      r.user.fullName,
      r.user.email,
      r.serviceName,
      new Date(r.startAt).toISOString(),
      r.amount.toString(),
      r.status,
    ]);
    const csv = [header, ...lines].map((line) => line.map((entry) => `"${entry.replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `admin-bookings-page-${page + 1}.csv`);
    link.click();
    URL.revokeObjectURL(url);
  };

  const columns: TableColumn<AdminBooking>[] = useMemo(
    () => [
      { key: "code", header: "Code", render: (r) => <span className="font-semibold">{r.code}</span> },
      {
        key: "user",
        header: "User",
        render: (r) => (
          <div>
            <p className="font-medium">{r.user.fullName}</p>
            <p className="text-xs text-slate-500">{r.user.email}</p>
          </div>
        ),
      },
      { key: "service", header: "Service", render: (r) => r.serviceName },
      { key: "date", header: "Date/Time", render: (r) => new Date(r.startAt).toLocaleString("en-IN") },
      { key: "amount", header: "Amount", render: (r) => `₹${r.amount.toLocaleString("en-IN")}` },
      {
        key: "status",
        header: "Status",
        render: (r) => (
          <select
            value={r.status}
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => {
              void handleStatusChange(r.id, e.target.value);
            }}
            className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs dark:bg-slate-900"
          >
            {["PENDING", "CONFIRMED", "IN_PROGRESS", "COMPLETED", "CANCELLED"].map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        ),
      },
      { key: "action", header: "Action", render: (r) => <StatusBadge status={r.paymentStatus} /> },
    ],
    []
  );

  return (
    <div className="space-y-4">
      <div className="grid gap-3 rounded-2xl border bg-white p-4 dark:bg-slate-900 lg:grid-cols-[170px_170px_1fr_160px_auto]">
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="h-10 rounded-xl border border-slate-300 px-3 text-sm dark:bg-slate-900">
          <option value="">All Status</option>
          <option value="PENDING">Pending</option>
          <option value="CONFIRMED">Confirmed</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
        <Input type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
        <Input type="date" value={to} onChange={(e) => setTo(e.target.value)} />
        <Input placeholder="Search email or code" value={search} onChange={(e) => setSearch(e.target.value)} />
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => void load()}>
            Apply
          </Button>
          <Button variant="outline" onClick={exportCsv}>
            <Download className="mr-1 h-4 w-4" /> Export CSV
          </Button>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={rows}
        loading={loading}
        getRowKey={(row) => row.id}
        page={page}
        totalPages={totalPages}
        onPrevPage={() => setPage((p) => Math.max(0, p - 1))}
        onNextPage={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
        onRowClick={(row) => setExpanded((prev) => (prev === row.id ? null : row.id))}
      />

      {expanded ? (
        <div className="rounded-2xl border bg-white p-4 dark:bg-slate-900">
          {rows
            .filter((b) => b.id === expanded)
            .map((item) => (
              <div key={item.id} className="grid gap-3 sm:grid-cols-2">
                <p><span className="font-semibold">Booking Code:</span> {item.code}</p>
                <p><span className="font-semibold">Provider:</span> {item.providerName ?? "--"}</p>
                <p><span className="font-semibold">Address:</span> {item.address ?? "--"}</p>
                <p><span className="font-semibold">Payment:</span> {item.paymentStatus}</p>
                <p className="sm:col-span-2"><span className="font-semibold">Notes:</span> {item.notes ?? "No notes"}</p>
              </div>
            ))}
        </div>
      ) : null}
    </div>
  );
}
