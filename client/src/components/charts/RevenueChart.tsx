import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { RevenuePoint } from "@/types/dashboard";

function formatDateLabel(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-IN", { month: "short", day: "numeric" });
}

export default function RevenueChart({ data }: { data: RevenuePoint[] }) {
  return (
    <div className="h-80 w-full rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h3 className="mb-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Revenue Trend</h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 16, left: 8, bottom: 8 }}>
          <defs>
            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.5} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0.03} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="date" tickFormatter={formatDateLabel} tick={{ fontSize: 12 }} stroke="#64748b" />
          <YAxis tickFormatter={(value) => `₹${value}`} tick={{ fontSize: 12 }} stroke="#64748b" />
          <Tooltip
            formatter={(value, _name, item) => {
              const point = item?.payload as RevenuePoint;
              return [`₹${value} on ${formatDateLabel(point.date)} (${point.bookings} bookings)`, "Revenue"];
            }}
            labelFormatter={() => ""}
          />
          <Area type="monotone" dataKey="amount" stroke="#6366f1" fill="url(#revenueGradient)" strokeWidth={2.5} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
