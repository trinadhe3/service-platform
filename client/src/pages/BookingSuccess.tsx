import { CheckCircle2 } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import PageTransition from "@/components/PageTransition";
import { Button } from "@/components/ui/button";

export default function BookingSuccess() {
  const { bookingId } = useParams();

  return (
    <PageTransition>
      <div className="mx-auto max-w-lg rounded-2xl border bg-white p-8 text-center shadow-soft dark:bg-slate-900">
        <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-500" />
        <h1 className="mt-3 text-3xl font-bold">Booking Confirmed!</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Your booking #{bookingId} is successful. We sent details to your email.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/bookings">
            <Button>View My Bookings</Button>
          </Link>
          <Link to="/services">
            <Button variant="outline">Book More</Button>
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}
