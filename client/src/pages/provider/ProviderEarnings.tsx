import { useEffect, useState } from "react";
import { IndianRupee } from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";
import DataTable, { type TableColumn } from "@/components/ui/DataTable";
import StatsCard from "@/components/ui/StatsCard";
import { getProviderEarnings } from "@/services/providerService";
import type { ProviderBooking, ProviderEarningsResponse } from "@/types/dashboard";

export default function ProviderEarnings() {
  const [data, setData] = useState<ProviderEarningsResponse | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const run = async () => {
      setLoading(true);
      try {
        const response = await getProviderEarnings({ from: "30daysago", to: "today" });
        setData(response);
      } finally {
        setLoading(false);
      }
    };
    void run();
  }, []);

  const columns: TableColumn<ProviderBooking>[] = [
    { key: "user", header: "User", render: (row) => row.userName },
    { key: "service", header: "Service", render: (row) => row.serviceName },
    { key: "date", header: "Date/Time", render: (row) => new Date(row.dateTime).toLocaleString("en-IN") },
    { key: "status", header: "Status", render: (row) => row.status },
    { key: "amount", header: "Earnings", render: (row) => `₹${row.amount.toLocaleString("en-IN")}` },
  ];

  return (
    <div className="space-y-5">
      <section className="grid gap-4 md:grid-cols-3">
        <StatsCard
          label="This Month"
          metric={data ? `₹${data.summary.thisMonth.toLocaleString("en-IN")}` : "--"}
          trend="Current month"
          color="indigo"
          icon={IndianRupee}
        />
        <StatsCard
          label="Last Month"
          metric={data ? `₹${data.summary.lastMonth.toLocaleString("en-IN")}` : "--"}
          trend="Previous month"
          color="green"
          icon={IndianRupee}
        />
        <StatsCard
          label="All Time"
          metric={data ? `₹${data.summary.allTime.toLocaleString("en-IN")}` : "--"}
          trend="Since joining"
          color="blue"
          icon={IndianRupee}
        />
      </section>

      <section className="h-80 rounded-2xl border bg-white p-4 dark:bg-slate-900">
        <h2 className="mb-4 text-lg font-bold">Daily Earnings (30 days)</h2>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data?.trend ?? []}>
            <defs>
              <linearGradient id="providerEarnings" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.45} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip formatter={(value) => [`₹${Number(value).toLocaleString("en-IN")}`, "Earnings"]} />
            <Area type="monotone" dataKey="amount" stroke="#6366f1" fill="url(#providerEarnings)" strokeWidth={2.5} />
          </AreaChart>
        </ResponsiveContainer>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold">Bookings Breakdown</h2>
        <DataTable
          columns={columns}
          data={data?.bookings ?? []}
          loading={loading}
          getRowKey={(row) => row.id}
          emptyMessage="No earnings records found"
        />
      </section>
    </div>
  );
}
