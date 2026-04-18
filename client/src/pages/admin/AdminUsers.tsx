import { useEffect, useMemo, useState } from "react";
import DataTable, { type TableColumn } from "@/components/ui/DataTable";
import SlideOver from "@/components/ui/SlideOver";
import { Input } from "@/components/ui/input";
import { getAdminUserById, getAdminUsers, toggleUserActive } from "@/services/adminService";
import type { AdminUserListItem, UserDetailResponse } from "@/types/dashboard";

export default function AdminUsers() {
  const [search, setSearch] = useState("");
  const [rows, setRows] = useState<AdminUserListItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [detail, setDetail] = useState<UserDetailResponse | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const data = await getAdminUsers({ search: search || undefined, page: 0, size: 50 });
      setRows(data.content);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const columns: TableColumn<AdminUserListItem>[] = useMemo(
    () => [
      { key: "name", header: "Name", render: (r) => r.fullName },
      { key: "email", header: "Email", render: (r) => r.email },
      { key: "phone", header: "Phone", render: (r) => r.phone ?? "--" },
      { key: "role", header: "Role", render: (r) => r.role },
      { key: "points", header: "Points", render: (r) => r.points },
      { key: "bookings", header: "Total Bookings", render: (r) => r.totalBookings },
      { key: "joined", header: "Joined", render: (r) => new Date(r.joinedAt).toLocaleDateString("en-IN") },
      {
        key: "active",
        header: "Active",
        render: (r) => (
          <input
            type="checkbox"
            checked={r.active}
            onClick={(e) => e.stopPropagation()}
            onChange={async (e) => {
              await toggleUserActive(r.id, e.target.checked);
              await load();
            }}
          />
        ),
      },
    ],
    [rows]
  );

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input placeholder="Search by name or email" value={search} onChange={(e) => setSearch(e.target.value)} />
        <button className="rounded-xl bg-primary px-4 text-sm font-semibold text-white" onClick={() => void load()}>
          Search
        </button>
      </div>

      <DataTable
        columns={columns}
        data={rows}
        loading={loading}
        getRowKey={(row) => row.id}
        onRowClick={async (row) => {
          const data = await getAdminUserById(row.id);
          setDetail(data);
          setDetailOpen(true);
        }}
      />

      <SlideOver open={detailOpen} title="User Detail" onClose={() => setDetailOpen(false)}>
        {detail ? (
          <div className="space-y-4">
            <div className="rounded-xl border p-3">
              <p className="font-semibold">{detail.fullName}</p>
              <p className="text-sm text-slate-500">{detail.email}</p>
              <p className="mt-2 text-sm">Total Spent: ₹{detail.totalSpent.toLocaleString("en-IN")}</p>
              <p className="text-sm">Average Spend: ₹{detail.averageSpend.toLocaleString("en-IN")}</p>
            </div>
            <div>
              <h3 className="mb-2 text-sm font-semibold">Booking History</h3>
              <div className="space-y-2">
                {detail.bookingHistory.map((item) => (
                  <div key={item.id} className="rounded-xl border p-3 text-sm">
                    <p className="font-semibold">{item.code}</p>
                    <p>{item.serviceName}</p>
                    <p className="text-slate-500">{new Date(item.date).toLocaleString("en-IN")}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </SlideOver>
    </div>
  );
}
