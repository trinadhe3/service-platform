import { CalendarDays, Clock3, IndianRupee, Users } from "lucide-react";
import { useEffect, useState } from "react";
import RevenueChart from "@/components/charts/RevenueChart";
import CategoryPieChart from "@/components/charts/CategoryPieChart";
import TimeSlotsBarChart from "@/components/charts/TimeSlotsBarChart";
import Skeleton from "@/components/common/Skeleton";
import DataTable, { type TableColumn } from "@/components/ui/DataTable";
import StatsCard from "@/components/ui/StatsCard";
import StatusBadge from "@/components/ui/StatusBadge";
import {
  getAdminRevenue,
  getAdminStats,
  getBookingsByCategory,
  getBusiestTimeSlots,
  getRecentBookings,
} from "@/services/adminService";
import type {
  AdminBooking,
  AdminStatsResponse,
  CategoryBookingPoint,
  RevenuePoint,
  TimeSlotPoint,
} from "@/types/dashboard";

const trends = ["+8.4% vs last week", "+12.5% today", "+5.2% this week", "-2.1% pending"]; // static mock trend

export default function AdminOverview() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<AdminStatsResponse | null>(null);
  const [revenue, setRevenue] = useState<RevenuePoint[]>([]);
  const [categoryBreakdown, setCategoryBreakdown] = useState<CategoryBookingPoint[]>([]);
  const [timeSlots, setTimeSlots] = useState<TimeSlotPoint[]>([]);
  const [recentBookings, setRecentBookings] = useState<AdminBooking[]>([]);

  useEffect(() => {
    const run = async () => {
      setLoading(true);
      try {
        const [statsRes, revenueRes, categoryRes, slotsRes, recentRes] = await Promise.all([
          getAdminStats(),
          getAdminRevenue({ from: "30daysago", to: "today", groupBy: "day" }),
          getBookingsByCategory(),
          getBusiestTimeSlots(),
          getRecentBookings(10),
        ]);
        setStats(statsRes);
        setRevenue(revenueRes);
        setCategoryBreakdown(categoryRes);
        setTimeSlots(slotsRes);
        setRecentBookings(recentRes);
      } finally {
        setLoading(false);
      }
    };
    void run();
  }, []);

  const bookingColumns: TableColumn<AdminBooking>[] = [
    { key: "code", header: "Code", render: (row) => <span className="font-semibold">{row.code}</span> },
    { key: "user", header: "User", render: (row) => row.user.fullName },
    { key: "service", header: "Service", render: (row) => row.serviceName },
    {
      key: "date",
      header: "Date",
      render: (row) => new Date(row.startAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }),
    },
    { key: "amount", header: "Amount", render: (row) => `₹${row.amount.toLocaleString("en-IN")}` },
    { key: "status", header: "Status", render: (row) => <StatusBadge status={row.status} /> },
  ];

  return (
    <div className="space-y-5">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {loading || !stats
          ? Array.from({ length: 4 }).map((_, idx) => <Skeleton key={idx} className="h-28" />)
          : [
              {
                label: "Total Bookings",
                metric: stats.totalBookings.toLocaleString("en-IN"),
                icon: CalendarDays,
                color: "indigo" as const,
                trend: trends[0],
                positive: true,
              },
              {
                label: "Revenue Today",
                metric: `₹${stats.revenueToday.toLocaleString("en-IN")}`,
                icon: IndianRupee,
                color: "green" as const,
                trend: trends[1],
                positive: true,
              },
              {
                label: "Active Users",
                metric: stats.activeUsers.toLocaleString("en-IN"),
                icon: Users,
                color: "blue" as const,
                trend: trends[2],
                positive: true,
              },
              {
                label: "Pending Approvals",
                metric: stats.pendingApprovals.toLocaleString("en-IN"),
                icon: Clock3,
                color: "amber" as const,
                trend: trends[3],
                positive: false,
              },
            ].map((item, idx) => (
              <StatsCard
                key={item.label}
                label={item.label}
                metric={item.metric}
                trend={item.trend}
                trendPositive={item.positive}
                icon={item.icon}
                color={item.color}
                index={idx}
              />
            ))}
      </section>

      <section className="grid gap-5 lg:grid-cols-[1.7fr_1fr]">
        {loading ? <Skeleton className="h-80" /> : <RevenueChart data={revenue} />}
        {loading ? <Skeleton className="h-80" /> : <CategoryPieChart data={categoryBreakdown} />}
      </section>

      {loading ? <Skeleton className="h-80" /> : <TimeSlotsBarChart data={timeSlots} />}

      <section>
        <h2 className="mb-3 text-lg font-bold">Recent Bookings</h2>
        <DataTable columns={bookingColumns} data={recentBookings} loading={loading} getRowKey={(row) => row.id} />
      </section>
    </div>
  );
}
