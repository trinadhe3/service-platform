import { useEffect, useState } from "react";
import EmptyState from "@/components/common/EmptyState";
import Skeleton from "@/components/common/Skeleton";
import PageTransition from "@/components/PageTransition";
import { getMyBookings } from "@/services/bookingService";
import type { BookingItem } from "@/types";

export default function MyBookings() {
  const [bookings, setBookings] = useState<BookingItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const run = async () => {
      try {
        const data = await getMyBookings();
        setBookings(data);
      } finally {
        setIsLoading(false);
      }
    };

    void run();
  }, []);

  return (
    <PageTransition>
      <h1 className="text-3xl font-bold">My Bookings</h1>
      {isLoading ? (
        <div className="mt-6 space-y-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-24 w-full" />
          ))}
        </div>
      ) : bookings.length === 0 ? (
        <div className="mt-8">
          <EmptyState title="No bookings yet" description="Explore services and make your first booking." actionLabel="Browse Services" />
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {bookings.map((booking) => (
            <div key={booking.id} className="rounded-2xl border bg-white p-4 dark:bg-slate-900 md:flex md:items-center md:justify-between">
              <div>
                <h3 className="font-semibold">{booking.serviceTitle}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {booking.bookingDate} • {booking.slot}
                </p>
              </div>
              <div className="mt-2 flex items-center gap-3 md:mt-0">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold dark:bg-slate-800">{booking.status}</span>
                <span className="font-semibold text-primary">₹{booking.amount}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </PageTransition>
  );
}
