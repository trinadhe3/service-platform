import { api } from "@/lib/axios";
import type {
  AdminBooking,
  AdminServiceItem,
  AdminServicePayload,
  AdminStatsResponse,
  AdminUserListItem,
  ApprovedProviderItem,
  CategoryBookingPoint,
  CouponItem,
  PagedResponse,
  ProviderApprovalItem,
  RevenuePoint,
  TimeSlotPoint,
  UserDetailResponse,
} from "@/types/dashboard";

export interface AdminBookingsQuery {
  status?: string;
  from?: string;
  to?: string;
  search?: string;
  page?: number;
  size?: number;
}

export interface AdminUsersQuery {
  search?: string;
  page?: number;
  size?: number;
}

export async function getAdminStats(): Promise<AdminStatsResponse> {
  const { data } = await api.get<AdminStatsResponse>("/admin/stats");
  return data;
}

export async function getAdminRevenue(params: { from: string; to: string; groupBy: "day" | "week" | "month" }): Promise<RevenuePoint[]> {
  const { data } = await api.get<RevenuePoint[]>("/admin/revenue", { params });
  return data;
}

export async function getBookingsByCategory(): Promise<CategoryBookingPoint[]> {
  const { data } = await api.get<CategoryBookingPoint[]>("/admin/bookings/category");
  return data;
}

export async function getBusiestTimeSlots(): Promise<TimeSlotPoint[]> {
  const { data } = await api.get<TimeSlotPoint[]>("/admin/bookings/time-slots");
  return data;
}

export async function getRecentBookings(limit = 10): Promise<AdminBooking[]> {
  const { data } = await api.get<AdminBooking[]>("/admin/bookings/recent", { params: { limit } });
  return data;
}

export async function getAdminBookings(params: AdminBookingsQuery): Promise<PagedResponse<AdminBooking>> {
  const { data } = await api.get<PagedResponse<AdminBooking>>("/admin/bookings", { params });
  return data;
}

export async function updateBookingStatus(bookingId: number, status: string): Promise<void> {
  await api.patch(`/admin/bookings/${bookingId}/status`, { status });
}

export async function getAdminServices(params?: { page?: number; size?: number }): Promise<PagedResponse<AdminServiceItem>> {
  const { data } = await api.get<PagedResponse<AdminServiceItem>>("/admin/services", { params });
  return data;
}

export async function createAdminService(payload: AdminServicePayload): Promise<AdminServiceItem> {
  const { data } = await api.post<AdminServiceItem>("/admin/services", payload);
  return data;
}

export async function updateAdminService(serviceId: number, payload: AdminServicePayload): Promise<AdminServiceItem> {
  const { data } = await api.put<AdminServiceItem>(`/admin/services/${serviceId}`, payload);
  return data;
}

export async function toggleAdminServiceStatus(serviceId: number, active: boolean): Promise<void> {
  await api.patch(`/admin/services/${serviceId}/status`, { active });
}

export async function softDeleteAdminService(serviceId: number): Promise<void> {
  await api.delete(`/admin/services/${serviceId}`);
}

export async function getProvidersForSelect(): Promise<Array<{ id: number; name: string }>> {
  const { data } = await api.get<Array<{ id: number; name: string }>>("/admin/providers/select");
  return data;
}

export async function getAdminUsers(params: AdminUsersQuery): Promise<PagedResponse<AdminUserListItem>> {
  const { data } = await api.get<PagedResponse<AdminUserListItem>>("/admin/users", { params });
  return data;
}

export async function toggleUserActive(userId: number, active: boolean): Promise<void> {
  await api.patch(`/admin/users/${userId}/active`, { active });
}

export async function getAdminUserById(userId: number): Promise<UserDetailResponse> {
  const { data } = await api.get<UserDetailResponse>(`/admin/users/${userId}`);
  return data;
}

export async function getPendingProviders(): Promise<ProviderApprovalItem[]> {
  const { data } = await api.get<ProviderApprovalItem[]>("/admin/providers/pending");
  return data;
}

export async function getApprovedProviders(params?: { page?: number; size?: number }): Promise<PagedResponse<ApprovedProviderItem>> {
  const { data } = await api.get<PagedResponse<ApprovedProviderItem>>("/admin/providers/approved", { params });
  return data;
}

export async function approveProvider(providerId: number): Promise<void> {
  await api.post(`/admin/providers/${providerId}/approve`);
}

export async function rejectProvider(providerId: number): Promise<void> {
  await api.post(`/admin/providers/${providerId}/reject`);
}

export async function getCoupons(params?: { page?: number; size?: number }): Promise<PagedResponse<CouponItem>> {
  const { data } = await api.get<PagedResponse<CouponItem>>("/admin/coupons", { params });
  return data;
}
