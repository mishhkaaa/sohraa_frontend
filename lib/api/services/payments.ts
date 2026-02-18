import { get, post, put, del } from '../client';
import { Payment, CreatePaymentRequest } from '../types';

export const paymentService = {
  // Payments
  async getPayments(bookingId?: string) {
    const path = bookingId ? `/payments?bookingId=${bookingId}` : '/payments';
    return get<Payment[]>(path);
  },

  async getPayment(id: string) {
    return get<Payment>(`/payments/${id}`);
  },

  async createPayment(data: CreatePaymentRequest) {
    return post<Payment>('/payments', data);
  },

  async updatePayment(id: string, data: Partial<CreatePaymentRequest>) {
    return put<Payment>(`/payments/${id}`, data);
  },

  async deletePayment(id: string) {
    return del<void>(`/payments/${id}`);
  },

  // Get booking payments
  async getBookingPayments(bookingId: string) {
    return get<Payment[]>(`/bookings/${bookingId}/payments`);
  },

  // Payment analytics
  async getPaymentStats(propertyId: string, startDate: string, endDate: string) {
    return get(
      `/properties/${propertyId}/payment-stats?startDate=${startDate}&endDate=${endDate}`
    );
  },
};
