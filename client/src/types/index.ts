export type UserRole = "USER" | "ADMIN" | "PROVIDER";

export interface AuthUser {
  id: number;
  fullName: string;
  email: string;
  phone?: string;
  role: UserRole;
  avatarUrl?: string;
  points?: number;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse {
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
}

export interface RegisterRequest {
  fullName: string;
  email: string;
  phone: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface ServiceCategory {
  id: number;
  name: string;
  icon?: string;
}

export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  category: string;
  basePrice: number;
  durationMinutes: number;
  imageUrl?: string;
  providerName?: string;
  rating?: number;
  reviewCount?: number;
  location?: string;
}

export interface BookingItem {
  id: number;
  serviceId: number;
  serviceTitle: string;
  bookingDate: string;
  slot: string;
  status: "PENDING" | "CONFIRMED" | "COMPLETED" | "CANCELLED";
  amount: number;
  paymentStatus: "PENDING" | "PAID" | "FAILED";
}

export interface PaymentInitResponse {
  paymentUrl: string;
  bookingId: number;
}

export interface ApiErrorResponse {
  message: string;
  timestamp?: string;
  path?: string;
}
