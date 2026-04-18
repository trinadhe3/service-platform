import { ChevronLeft, ChevronRight, LogOut, Menu, X } from "lucide-react";
import { type PropsWithChildren, useMemo, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/authStore";

export interface DashboardNavItem {
  label: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface DashboardLayoutProps extends PropsWithChildren {
  title: string;
  navItems: DashboardNavItem[];
  rootPath: string;
}

const SIDEBAR_EXPANDED = "w-60";
const SIDEBAR_COLLAPSED = "w-20";

export default function DashboardLayout({ title, navItems, rootPath, children }: DashboardLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore((s) => ({ user: s.user, logout: s.logout }));

  const breadcrumb = useMemo(() => {
    const trimmed = location.pathname.replace(`${rootPath}/`, "");
    if (!trimmed || trimmed === rootPath.replace("/", "")) return [title];
    return [title, ...trimmed.split("/").map((p) => p.charAt(0).toUpperCase() + p.slice(1))];
  }, [location.pathname, rootPath, title]);

  const sidebar = (
    <aside
      className={cn(
        "flex h-full flex-col border-r border-slate-200 bg-white/95 p-3 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90",
        collapsed ? SIDEBAR_COLLAPSED : SIDEBAR_EXPANDED
      )}
    >
      <div className="mb-6 flex items-center justify-between gap-2 px-2 pt-2">
        <Link to={rootPath} className="flex items-center gap-2 overflow-hidden">
          <span className="rounded-lg bg-gradient-to-tr from-primary to-accent p-2 text-xs font-bold text-white">SB</span>
          {!collapsed ? <span className="text-sm font-bold">ServiceBook</span> : null}
        </Link>
        <Button variant="ghost" size="icon" onClick={() => setCollapsed((v) => !v)} className="hidden md:inline-flex">
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      <nav className="space-y-1 px-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition",
                isActive
                  ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              )
            }
          >
            <item.icon className="h-4 w-4 shrink-0" />
            {!collapsed ? <span>{item.label}</span> : null}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto rounded-xl border border-slate-200 p-3 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-primary">
            {user?.fullName?.slice(0, 2).toUpperCase() ?? "SB"}
          </span>
          {!collapsed ? (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{user?.fullName}</p>
              <span className="inline-flex rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                {user?.role}
              </span>
            </div>
          ) : null}
        </div>
      </div>
    </aside>
  );

  return (
    <div className="h-[calc(100vh-4rem)] overflow-hidden rounded-3xl border border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/40">
      <div className="flex h-full">
        <div className="hidden h-full md:block">{sidebar}</div>

        <AnimatePresence>
          {mobileOpen ? (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-40 bg-black/40 md:hidden"
                onClick={() => setMobileOpen(false)}
              />
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ duration: 0.25 }}
                className="fixed inset-x-0 bottom-0 z-50 h-[70vh] rounded-t-3xl md:hidden"
              >
                <div className="h-full overflow-hidden rounded-t-3xl bg-white dark:bg-slate-950">
                  <div className="flex items-center justify-between border-b p-4 dark:border-slate-800">
                    <p className="font-semibold">Menu</p>
                    <Button variant="ghost" size="icon" onClick={() => setMobileOpen(false)}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  {sidebar}
                </div>
              </motion.div>
            </>
          ) : null}
        </AnimatePresence>

        <section className="flex min-w-0 flex-1 flex-col">
          <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white/80 px-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/70">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileOpen(true)}>
                <Menu className="h-4 w-4" />
              </Button>
              <div>
                <h1 className="text-lg font-bold">{title}</h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">{breadcrumb.join(" / ")}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-primary">
                {user?.fullName?.slice(0, 2).toUpperCase() ?? "SB"}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
              >
                <LogOut className="mr-1 h-4 w-4" /> Logout
              </Button>
            </div>
          </header>

          <div className="min-h-0 flex-1 overflow-y-auto p-4 md:p-6">{children}</div>
        </section>
      </div>
    </div>
  );
}
