export type BookingStatus =
  | "PENDING"
  | "CONFIRMED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED"
  | "FAILED";

export type PaymentStatus = "PENDING" | "PAID" | "REFUNDED" | "FAILED";

export interface PaginationMeta {
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface PagedResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface AdminStatsResponse {
  totalBookings: number;
  revenueToday: number;
  activeUsers: number;
  pendingApprovals: number;
}

export interface RevenuePoint {
  date: string;
  amount: number;
  bookings: number;
}

export interface CategoryBookingPoint {
  category: string;
  count: number;
}

export interface TimeSlotPoint {
  slot: string;
  count: number;
}

export interface AdminUserSummary {
  id: number;
  fullName: string;
  email: string;
  phone?: string;
}

export interface AdminBooking {
  id: number;
  code: string;
  user: AdminUserSummary;
  serviceName: string;
  serviceCategory?: string;
  providerName?: string;
  startAt: string;
  amount: number;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  address?: string;
  notes?: string;
}

export interface AdminServiceItem {
  id: number;
  name: string;
  description: string;
  category: string;
  providerId: number;
  providerName: string;
  basePrice: number;
  weekendPrice?: number;
  durationMinutes: number;
  active: boolean;
}

export interface AdminServicePayload {
  name: string;
  description: string;
  category: string;
  providerId: number;
  basePrice: number;
  weekendPrice?: number;
  durationMinutes: number;
  active?: boolean;
}

export interface AdminUserListItem {
  id: number;
  fullName: string;
  email: string;
  phone?: string;
  role: "USER" | "ADMIN" | "PROVIDER";
  points: number;
  totalBookings: number;
  joinedAt: string;
  active: boolean;
}

export interface UserBookingHistoryItem {
  id: number;
  code: string;
  date: string;
  serviceName: string;
  amount: number;
  status: BookingStatus;
}

export interface UserDetailResponse extends AdminUserListItem {
  totalSpent: number;
  averageSpend: number;
  bookingHistory: UserBookingHistoryItem[];
}

export interface ProviderApprovalItem {
  id: number;
  businessName: string;
  email: string;
  description: string;
}

export interface ApprovedProviderItem {
  id: number;
  businessName: string;
  rating: number;
  bookings: number;
  revenue: number;
}

export interface CouponItem {
  id: number;
  code: string;
  discountType: "PERCENT" | "FLAT";
  discountValue: number;
  validFrom: string;
  validTo: string;
  active: boolean;
}

export interface ProviderOverviewStats {
  todaysBookings: number;
  todaysEarnings: number;
  weekEarnings: number;
  rating: number;
}

export interface ProviderDashboardResponse {
  stats: ProviderOverviewStats;
  upcomingBookings: ProviderBooking[];
}

export interface ProviderBooking {
  id: number;
  userName: string;
  userEmail?: string;
  serviceName: string;
  dateTime: string;
  status: "CONFIRMED" | "IN_PROGRESS" | "COMPLETED";
  amount: number;
}

export interface BlockSlotPayload {
  date: string;
  startTime: string;
  endTime: string;
}

export interface ProviderCalendarDay {
  date: string;
  availableSlots: number;
  bookedSlots: number;
}

export interface ProviderSlot {
  id: number;
  date: string;
  startTime: string;
  endTime: string;
  status: "AVAILABLE" | "BOOKED" | "BLOCKED";
}

export interface GenerateSlotsPayload {
  fromDate: string;
  toDate: string;
  startTime: string;
  endTime: string;
  durationMinutes: 30 | 60 | 90;
  breakMinutes: number;
}

export interface GenerateSlotsResponse {
  generatedCount: number;
}

export interface ProviderEarningsSummary {
  thisMonth: number;
  lastMonth: number;
  allTime: number;
}

export interface ProviderEarningsPoint {
  date: string;
  amount: number;
}

export interface ProviderEarningsResponse {
  summary: ProviderEarningsSummary;
  trend: ProviderEarningsPoint[];
  bookings: ProviderBooking[];
}
