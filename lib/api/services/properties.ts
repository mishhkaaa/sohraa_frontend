import { get, post, put, del } from '../client';
import {
  Property,
  CreatePropertyRequest,
  RoomType,
  CreateRoomTypeRequest,
  Block,
  CreateBlockRequest,
} from '../types';

export const propertyService = {
  // Properties
  async getProperties() {
    return get<Property[]>('/properties');
  },

  async getProperty(id: string) {
    return get<Property>(`/properties/${id}`);
  },

  async createProperty(data: CreatePropertyRequest) {
    return post<Property>('/properties', data);
  },

  async updateProperty(id: string, data: Partial<CreatePropertyRequest>) {
    return put<Property>(`/properties/${id}`, data);
  },

  async deleteProperty(id: string) {
    return del<void>(`/properties/${id}`);
  },

  // Room Types
  async getRoomTypes(propertyId: string) {
    return get<RoomType[]>(`/properties/${propertyId}/room-types`);
  },

  async getRoomType(propertyId: string, id: string) {
    return get<RoomType>(`/properties/${propertyId}/room-types/${id}`);
  },

  async createRoomType(propertyId: string, data: CreateRoomTypeRequest) {
    return post<RoomType>(`/properties/${propertyId}/room-types`, data);
  },

  async updateRoomType(
    propertyId: string,
    id: string,
    data: Partial<CreateRoomTypeRequest>
  ) {
    return put<RoomType>(`/properties/${propertyId}/room-types/${id}`, data);
  },

  async deleteRoomType(propertyId: string, id: string) {
    return del<void>(`/properties/${propertyId}/room-types/${id}`);
  },

  // Blocks
  async getBlocks(propertyId: string) {
    return get<Block[]>(`/properties/${propertyId}/blocks`);
  },

  async getBlock(propertyId: string, id: string) {
    return get<Block>(`/properties/${propertyId}/blocks/${id}`);
  },

  async createBlock(propertyId: string, data: CreateBlockRequest) {
    return post<Block>(`/properties/${propertyId}/blocks`, data);
  },

  async updateBlock(propertyId: string, id: string, data: Partial<CreateBlockRequest>) {
    return put<Block>(`/properties/${propertyId}/blocks/${id}`, data);
  },

  async deleteBlock(propertyId: string, id: string) {
    return del<void>(`/properties/${propertyId}/blocks/${id}`);
  },
};
