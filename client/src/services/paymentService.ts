import { api } from "@/lib/axios";
import type { PaymentInitResponse } from "@/types";

export async function initPayment(bookingId: string): Promise<PaymentInitResponse> {
  const { data } = await api.post<PaymentInitResponse>(`/payments/${bookingId}/init`);
  return data;
}
