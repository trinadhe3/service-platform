import { api } from "@/lib/axios";
import type { ServiceItem } from "@/types";

export async function getServices(params?: { category?: string; location?: string }): Promise<ServiceItem[]> {
  const { data } = await api.get<ServiceItem[]>("/services", { params });
  return data;
}

export async function getServiceById(id: string): Promise<ServiceItem> {
  const { data } = await api.get<ServiceItem>(`/services/${id}`);
  return data;
}
