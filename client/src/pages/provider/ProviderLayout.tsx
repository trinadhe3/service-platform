import { Calendar, CalendarCheck2, IndianRupee, LayoutDashboard } from "lucide-react";
import { Outlet } from "react-router-dom";
import DashboardLayout, { type DashboardNavItem } from "@/components/layouts/DashboardLayout";

const navItems: DashboardNavItem[] = [
  { label: "Overview", to: "/provider/overview", icon: LayoutDashboard },
  { label: "Bookings", to: "/provider/bookings", icon: CalendarCheck2 },
  { label: "Calendar", to: "/provider/calendar", icon: Calendar },
  { label: "Earnings", to: "/provider/earnings", icon: IndianRupee },
];

export default function ProviderLayout() {
  return (
    <DashboardLayout title="Provider Panel" navItems={navItems} rootPath="/provider">
      <Outlet />
    </DashboardLayout>
  );
}
