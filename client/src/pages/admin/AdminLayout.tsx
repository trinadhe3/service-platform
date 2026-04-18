import { BadgePercent, CalendarClock, LayoutDashboard, Package, Users, UserSquare2 } from "lucide-react";
import { Outlet } from "react-router-dom";
import DashboardLayout, { type DashboardNavItem } from "@/components/layouts/DashboardLayout";

const navItems: DashboardNavItem[] = [
  { label: "Overview", to: "/admin/overview", icon: LayoutDashboard },
  { label: "Bookings", to: "/admin/bookings", icon: CalendarClock },
  { label: "Services", to: "/admin/services", icon: Package },
  { label: "Users", to: "/admin/users", icon: Users },
  { label: "Providers", to: "/admin/providers", icon: UserSquare2 },
  { label: "Coupons", to: "/admin/coupons", icon: BadgePercent },
];

export default function AdminLayout() {
  return (
    <DashboardLayout title="Admin Dashboard" navItems={navItems} rootPath="/admin">
      <Outlet />
    </DashboardLayout>
  );
}
