import { useMemo } from "react";
import PageTransition from "@/components/PageTransition";
import { useAuthStore } from "@/store/authStore";

export default function Profile() {
  const user = useAuthStore((s) => s.user);

  const initials = useMemo(() => {
    if (!user?.fullName) return "SB";
    return user.fullName
      .split(" ")
      .map((name) => name[0])
      .join("")
      .toUpperCase();
  }, [user?.fullName]);

  return (
    <PageTransition>
      <div className="mx-auto max-w-2xl rounded-2xl border bg-white p-8 shadow-soft dark:bg-slate-900">
        <div className="flex items-center gap-4">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/15 text-lg font-bold text-primary">
            {initials}
          </span>
          <div>
            <h1 className="text-2xl font-bold">{user?.fullName ?? "User"}</h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">{user?.email}</p>
          </div>
        </div>

        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border p-4">
            <dt className="text-xs uppercase tracking-wide text-slate-500">Role</dt>
            <dd className="mt-1 font-semibold">{user?.role ?? "USER"}</dd>
          </div>
          <div className="rounded-xl border p-4">
            <dt className="text-xs uppercase tracking-wide text-slate-500">Phone</dt>
            <dd className="mt-1 font-semibold">{user?.phone ?? "Not added"}</dd>
          </div>
        </dl>
      </div>
    </PageTransition>
  );
}
