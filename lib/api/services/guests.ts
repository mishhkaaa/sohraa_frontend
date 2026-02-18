import { get, post, put, del } from '../client';
import { Guest, CreateGuestRequest } from '../types';

export const guestService = {
  // Guests
  async getGuests() {
    return get<Guest[]>('/guests');
  },

  async getGuest(id: string) {
    return get<Guest>(`/guests/${id}`);
  },

  async createGuest(data: CreateGuestRequest) {
    return post<Guest>('/guests', data);
  },

  async updateGuest(id: string, data: Partial<CreateGuestRequest>) {
    return put<Guest>(`/guests/${id}`, data);
  },

  async deleteGuest(id: string) {
    return del<void>(`/guests/${id}`);
  },

  // Search guests
  async searchGuests(query: string) {
    return get<Guest[]>(`/guests/search?q=${query}`);
  },

  // Get guest's booking history
  async getGuestBookings(guestId: string) {
    return get(`/guests/${guestId}/bookings`);
  },
};
