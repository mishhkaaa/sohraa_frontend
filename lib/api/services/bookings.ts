import { get, post, put, del } from '../client';
import { Booking, CreateBookingRequest, UpdateBookingRequest } from '../types';

export const bookingService = {
  // Bookings
  async getBookings(propertyId?: string) {
    const path = propertyId ? `/bookings?propertyId=${propertyId}` : '/bookings';
    return get<Booking[]>(path);
  },

  async getBooking(id: string) {
    return get<Booking>(`/bookings/${id}`);
  },

  async createBooking(data: CreateBookingRequest) {
    return post<Booking>('/bookings', data);
  },

  async updateBooking(id: string, data: UpdateBookingRequest) {
    return put<Booking>(`/bookings/${id}`, data);
  },

  async deleteBooking(id: string) {
    return del<void>(`/bookings/${id}`);
  },

  // Booking Actions
  async confirmBooking(id: string) {
    return put<Booking>(`/bookings/${id}/confirm`);
  },

  async checkIn(id: string) {
    return put<Booking>(`/bookings/${id}/check-in`);
  },

  async checkOut(id: string) {
    return put<Booking>(`/bookings/${id}/check-out`);
  },

  async cancelBooking(id: string, reason?: string) {
    return put<Booking>(`/bookings/${id}/cancel`, { reason });
  },

  // Search and Filter
  async searchBookings(query: string) {
    return get<Booking[]>(`/bookings/search?q=${query}`);
  },

  async getBookingsByDateRange(startDate: string, endDate: string) {
    return get<Booking[]>(
      `/bookings/range?startDate=${startDate}&endDate=${endDate}`
    );
  },
};
