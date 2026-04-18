import { api } from "@/lib/axios";
import type { BookingItem } from "@/types";

export async function getMyBookings(): Promise<BookingItem[]> {
  const { data } = await api.get<BookingItem[]>("/bookings/me");
  return data;
}
