import { Bell, LogOut, Menu, Moon, Sun, UserCircle2, Wrench } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/authStore";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "How it Works", to: "/#how-it-works" },
];

export default function Navbar() {
  const [isDark, setIsDark] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const { isAuthenticated, user, logout } = useAuthStore((s) => ({
    isAuthenticated: s.isAuthenticated,
    user: s.user,
    logout: s.logout,
  }));

  useEffect(() => {
    const savedTheme = localStorage.getItem("sb-theme");
    const shouldBeDark = savedTheme === "dark";
    document.documentElement.classList.toggle("dark", shouldBeDark);
    setIsDark(shouldBeDark);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    localStorage.setItem("sb-theme", next ? "dark" : "light");
    document.documentElement.classList.toggle("dark", next);
  };

  const points = useMemo(() => user?.points ?? 245, [user?.points]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/75">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="rounded-lg bg-gradient-to-tr from-primary to-accent p-2 text-white">
            <Wrench className="h-4 w-4" />
          </span>
          <span className="text-lg font-bold">ServiceBook</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a key={item.label} href={item.to} className="text-sm font-medium text-slate-600 hover:text-primary dark:text-slate-300">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle dark mode">
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>

          {!isAuthenticated ? (
            <>
              <Button variant="ghost" onClick={() => navigate("/login")}>
                Login
              </Button>
              <Button onClick={() => navigate("/register")}>Register</Button>
            </>
          ) : (
            <>
              <span className="rounded-full bg-gradient-to-r from-primary/15 to-accent/15 px-3 py-1 text-xs font-semibold text-primary">
                ✦ {points} pts
              </span>
              <Button variant="ghost" size="icon">
                <Bell className="h-4 w-4" />
              </Button>
              <div className="relative">
                <Button variant="outline" size="sm" onClick={() => setIsMenuOpen((v) => !v)}>
                  <UserCircle2 className="mr-1 h-4 w-4" />
                  {user?.fullName?.split(" ")[0] ?? "Account"}
                </Button>
                {isMenuOpen ? (
                  <div className="absolute right-0 mt-2 w-56 rounded-xl border bg-white p-2 shadow-lg dark:bg-slate-900">
                    <NavLink to="/profile" className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-800">
                      Profile
                    </NavLink>
                    <NavLink to="/bookings" className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-800">
                      My Bookings
                    </NavLink>
                    {user?.role === "ADMIN" ? (
                      <NavLink to="/admin" className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-800">
                        Admin Dashboard
                      </NavLink>
                    ) : null}
                    {user?.role === "PROVIDER" ? (
                      <NavLink
                        to="/provider"
                        className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        Provider Dashboard
                      </NavLink>
                    ) : null}
                    <button
                      className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                      onClick={() => {
                        logout();
                        navigate("/login");
                      }}
                    >
                      <LogOut className="h-4 w-4" /> Logout
                    </button>
                  </div>
                ) : null}
              </div>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle dark mode">
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setIsMobileOpen((v) => !v)}>
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <div
        className={cn(
          "lg:hidden overflow-hidden border-t border-slate-200 bg-white px-4 transition-all dark:border-slate-800 dark:bg-slate-950",
          isMobileOpen ? "max-h-96 py-4" : "max-h-0"
        )}
      >
        <div className="space-y-2">
          {navItems.map((item) => (
            <a key={item.label} href={item.to} className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800">
              {item.label}
            </a>
          ))}
          {!isAuthenticated ? (
            <div className="flex gap-2 pt-2">
              <Button variant="outline" className="w-full" onClick={() => navigate("/login")}>
                Login
              </Button>
              <Button className="w-full" onClick={() => navigate("/register")}>
                Register
              </Button>
            </div>
          ) : (
            <Button
              variant="outline"
              className="mt-2 w-full"
              onClick={() => {
                logout();
                navigate("/login");
              }}
            >
              Logout
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
