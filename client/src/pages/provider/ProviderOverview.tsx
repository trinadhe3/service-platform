import { CalendarClock, IndianRupee, Star, Wallet } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import StatsCard from "@/components/ui/StatsCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { blockProviderSlot, getProviderDashboard, updateProviderBookingStatus } from "@/services/providerService";
import type { ProviderDashboardResponse } from "@/types/dashboard";

export default function ProviderOverview() {
  const [data, setData] = useState<ProviderDashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [blockDate, setBlockDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const response = await getProviderDashboard();
      setData(response);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const blockSlot = async () => {
    await blockProviderSlot({ date: blockDate, startTime, endTime });
    toast.success("Slot blocked successfully");
    setBlockDate("");
    setStartTime("");
    setEndTime("");
  };

  return (
    <div className="space-y-5">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          label="Today's Bookings"
          metric={loading || !data ? "--" : data.stats.todaysBookings.toString()}
          trend="+4.1% vs yesterday"
          icon={CalendarClock}
          color="indigo"
        />
        <StatsCard
          label="Today's Earnings"
          metric={loading || !data ? "--" : `₹${data.stats.todaysEarnings.toLocaleString("en-IN")}`}
          trend="+8.2% vs yesterday"
          icon={IndianRupee}
          color="green"
          index={1}
        />
        <StatsCard
          label="Week's Earnings"
          metric={loading || !data ? "--" : `₹${data.stats.weekEarnings.toLocaleString("en-IN")}`}
          trend="+11.4% this week"
          icon={Wallet}
          color="blue"
          index={2}
        />
        <StatsCard
          label="Rating"
          metric={loading || !data ? "--" : data.stats.rating.toFixed(1)}
          trend="Maintained high quality"
          icon={Star}
          color="amber"
          index={3}
        />
      </section>

      <section className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-2xl border bg-white p-4 dark:bg-slate-900">
          <h2 className="mb-3 text-lg font-bold">Upcoming Bookings</h2>
          <div className="space-y-3">
            {(data?.upcomingBookings ?? []).slice(0, 5).map((booking) => (
              <article key={booking.id} className="rounded-xl border p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold">{booking.userName}</p>
                    <p className="text-sm text-slate-500">{booking.serviceName}</p>
                    <p className="text-xs text-slate-500">{new Date(booking.dateTime).toLocaleString("en-IN")}</p>
                  </div>
                  <Button
                    size="sm"
                    onClick={async () => {
                      const next = booking.status === "CONFIRMED" ? "IN_PROGRESS" : "COMPLETED";
                      await updateProviderBookingStatus(booking.id, next);
                      toast.success(`Booking marked ${next}`);
                      await load();
                    }}
                  >
                    {booking.status === "CONFIRMED" ? "Mark In Progress" : booking.status === "IN_PROGRESS" ? "Mark Completed" : "Completed"}
                  </Button>
                </div>
              </article>
            ))}
            {!loading && (data?.upcomingBookings.length ?? 0) === 0 ? <p className="text-sm text-slate-500">No upcoming bookings.</p> : null}
          </div>
        </div>

        <div className="rounded-2xl border bg-white p-4 dark:bg-slate-900">
          <h2 className="mb-3 text-lg font-bold">Quick Slot Blocker</h2>
          <div className="space-y-3">
            <Input type="date" value={blockDate} onChange={(e) => setBlockDate(e.target.value)} />
            <Input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
            <Input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
            <Button className="w-full" onClick={() => void blockSlot()} disabled={!blockDate || !startTime || !endTime}>
              Block Slot
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
