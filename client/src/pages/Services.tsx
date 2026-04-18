import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import EmptyState from "@/components/common/EmptyState";
import Skeleton from "@/components/common/Skeleton";
import PageTransition from "@/components/PageTransition";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getServices } from "@/services/serviceService";
import type { ServiceItem } from "@/types";

export default function Services() {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");

  const loadServices = async () => {
    setIsLoading(true);
    try {
      const data = await getServices({
        category: category || undefined,
        location: location || undefined,
      });
      setServices(data);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadServices();
  }, []);

  return (
    <PageTransition>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Services</h1>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
          <Input placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} />
          <Input placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
          <Button onClick={() => void loadServices()}>Search</Button>
        </div>
      </div>

      {isLoading ? (
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="space-y-3 rounded-2xl border p-4">
              <Skeleton className="h-36 w-full" />
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-full" />
            </div>
          ))}
        </div>
      ) : services.length === 0 ? (
        <div className="mt-10">
          <EmptyState title="No services found" description="Try different category or location filters." />
        </div>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.id} className="rounded-2xl border bg-white p-4 transition hover:-translate-y-1 hover:shadow-soft dark:bg-slate-900">
              <div className="h-36 rounded-xl bg-gradient-to-tr from-primary/15 to-accent/20" />
              <h3 className="mt-3 text-lg font-semibold">{service.title}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">{service.description}</p>
              <div className="mt-3 flex items-center justify-between">
                <p className="font-bold text-primary">₹{service.basePrice}</p>
                <Link to={`/services/${service.id}`}>
                  <Button size="sm">View</Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </PageTransition>
  );
}
