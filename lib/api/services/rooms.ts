import { get, post, put, del } from '../client';
import { Room, CreateRoomRequest, AvailabilityResponse, MaintenanceRequest, CreateMaintenanceRequest } from '../types';

export const roomService = {
  // Rooms
  async getRooms(propertyId: string) {
    return get<Room[]>(`/properties/${propertyId}/rooms`);
  },

  async getRoom(propertyId: string, id: string) {
    return get<Room>(`/properties/${propertyId}/rooms/${id}`);
  },

  async createRoom(propertyId: string, data: CreateRoomRequest) {
    return post<Room>(`/properties/${propertyId}/rooms`, data);
  },

  async updateRoom(propertyId: string, id: string, data: Partial<CreateRoomRequest>) {
    return put<Room>(`/properties/${propertyId}/rooms/${id}`, data);
  },

  async deleteRoom(propertyId: string, id: string) {
    return del<void>(`/properties/${propertyId}/rooms/${id}`);
  },

  // Room Status
  async updateRoomStatus(propertyId: string, roomId: string, status: string) {
    return put<Room>(`/properties/${propertyId}/rooms/${roomId}/status`, { status });
  },

  // Availability
  async getAvailability(
    propertyId: string,
    startDate: string,
    endDate: string
  ) {
    return get<AvailabilityResponse>(
      `/properties/${propertyId}/availability?startDate=${startDate}&endDate=${endDate}`
    );
  },

  // Maintenance
  async getMaintenance(propertyId: string) {
    return get<MaintenanceRequest[]>(`/properties/${propertyId}/maintenance`);
  },

  async createMaintenance(propertyId: string, data: CreateMaintenanceRequest) {
    return post<MaintenanceRequest>(`/properties/${propertyId}/maintenance`, data);
  },

  async updateMaintenance(
    propertyId: string,
    id: string,
    data: Partial<CreateMaintenanceRequest>
  ) {
    return put<MaintenanceRequest>(`/properties/${propertyId}/maintenance/${id}`, data);
  },

  async deleteMaintenance(propertyId: string, id: string) {
    return del<void>(`/properties/${propertyId}/maintenance/${id}`);
  },
};
