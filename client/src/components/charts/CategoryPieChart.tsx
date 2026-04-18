import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { CategoryBookingPoint } from "@/types/dashboard";

const COLORS = ["#6366f1", "#8b5cf6", "#06b6d4", "#10b981", "#f59e0b", "#ef4444"];

export default function CategoryPieChart({ data }: { data: CategoryBookingPoint[] }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h3 className="mb-3 text-sm font-semibold text-slate-600 dark:text-slate-300">Bookings by Category</h3>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} innerRadius={65} outerRadius={95} dataKey="count" nameKey="category" paddingAngle={2}>
              {data.map((entry, index) => (
                <Cell key={`${entry.category}-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => [Number(value), "Bookings"]} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {data.map((item, index) => (
          <div key={item.category} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: COLORS[index % COLORS.length] }} />
            <span>{item.category}</span>
            <span className="ml-auto font-semibold">{item.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
