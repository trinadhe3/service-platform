import { api } from "@/lib/axios";
import type {
  BlockSlotPayload,
  GenerateSlotsPayload,
  GenerateSlotsResponse,
  PagedResponse,
  ProviderBooking,
  ProviderCalendarDay,
  ProviderDashboardResponse,
  ProviderEarningsResponse,
  ProviderSlot,
} from "@/types/dashboard";

export interface ProviderBookingsQuery {
  date?: string;
  status?: string;
  page?: number;
  size?: number;
}

export async function getProviderDashboard(): Promise<ProviderDashboardResponse> {
  const { data } = await api.get<ProviderDashboardResponse>("/provider/dashboard");
  return data;
}

export async function updateProviderBookingStatus(bookingId: number, status: "IN_PROGRESS" | "COMPLETED"): Promise<void> {
  await api.patch(`/provider/bookings/${bookingId}/status`, { status });
}

export async function blockProviderSlot(payload: BlockSlotPayload): Promise<void> {
  await api.patch("/provider/slots/block", payload);
}

export async function getProviderBookings(params: ProviderBookingsQuery): Promise<PagedResponse<ProviderBooking>> {
  const { data } = await api.get<PagedResponse<ProviderBooking>>("/provider/bookings", { params });
  return data;
}

export async function getProviderCalendar(params: { month: string }): Promise<ProviderCalendarDay[]> {
  const { data } = await api.get<ProviderCalendarDay[]>("/provider/calendar", { params });
  return data;
}

export async function getProviderSlotsByDate(date: string): Promise<ProviderSlot[]> {
  const { data } = await api.get<ProviderSlot[]>("/provider/slots", { params: { date } });
  return data;
}

export async function blockSlotById(slotId: number): Promise<void> {
  await api.patch(`/provider/slots/${slotId}/block`);
}

export async function unblockSlotById(slotId: number): Promise<void> {
  await api.patch(`/provider/slots/${slotId}/unblock`);
}

export async function generateProviderSlots(payload: GenerateSlotsPayload): Promise<GenerateSlotsResponse> {
  const { data } = await api.post<GenerateSlotsResponse>("/provider/slots/generate", payload);
  return data;
}

export async function getProviderEarnings(params: { from: string; to: string }): Promise<ProviderEarningsResponse> {
  const { data } = await api.get<ProviderEarningsResponse>("/provider/earnings", { params });
  return data;
}
