import { Loader2 } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import PageTransition from "@/components/PageTransition";
import { Button } from "@/components/ui/button";
import { initPayment } from "@/services/paymentService";

export default function PaymentPage() {
  const { bookingId = "" } = useParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handlePayment = async () => {
    setIsLoading(true);
    try {
      const response = await initPayment(bookingId);
      if (response.paymentUrl) {
        window.location.href = response.paymentUrl;
        return;
      }
      navigate(`/booking-success/${response.bookingId}`);
    } catch {
      toast.error("Unable to initiate payment");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageTransition>
      <div className="mx-auto max-w-xl rounded-2xl border bg-white p-8 text-center shadow-soft dark:bg-slate-900">
        <h1 className="text-2xl font-bold">Complete Payment</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Booking ID: {bookingId}</p>
        <p className="mt-5 text-sm text-slate-600 dark:text-slate-300">Your payment is secured with encrypted transaction processing.</p>
        <Button className="mt-6" onClick={() => void handlePayment()} disabled={isLoading}>
          {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          Pay & Confirm
        </Button>
      </div>
    </PageTransition>
  );
}
