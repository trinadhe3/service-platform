import { Clock3, MapPin, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Skeleton from "@/components/common/Skeleton";
import PageTransition from "@/components/PageTransition";
import { Button } from "@/components/ui/button";
import { getServiceById } from "@/services/serviceService";
import type { ServiceItem } from "@/types";

export default function ServiceDetail() {
  const { id = "" } = useParams();
  const [service, setService] = useState<ServiceItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const run = async () => {
      try {
        const data = await getServiceById(id);
        setService(data);
      } finally {
        setIsLoading(false);
      }
    };

    void run();
  }, [id]);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-72 w-full" />
        <Skeleton className="h-8 w-1/2" />
        <Skeleton className="h-4 w-full" />
      </div>
    );
  }

  if (!service) return null;

  return (
    <PageTransition>
      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <div className="h-72 rounded-3xl bg-gradient-to-tr from-primary/20 to-accent/25" />
          <h1 className="mt-6 text-3xl font-bold">{service.title}</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-300">{service.description}</p>

          <div className="mt-5 flex flex-wrap gap-4 text-sm text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-2">
              <Clock3 className="h-4 w-4" /> {service.durationMinutes} mins
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4" /> {service.location ?? "Your city"}
            </span>
            <span className="inline-flex items-center gap-2">
              <Star className="h-4 w-4 text-amber-500" /> {service.rating ?? 4.7} ({service.reviewCount ?? 120} reviews)
            </span>
          </div>
        </div>

        <aside className="rounded-2xl border bg-white p-6 dark:bg-slate-900">
          <p className="text-sm text-slate-500">Starting from</p>
          <p className="mt-1 text-3xl font-bold text-primary">₹{service.basePrice}</p>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Book your preferred slot and complete payment securely.</p>
          <Link to="/payment/1" className="mt-5 block">
            <Button className="w-full">Book Now</Button>
          </Link>
        </aside>
      </div>
    </PageTransition>
  );
}
