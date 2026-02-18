import { get, post, put, del } from '../client';
import { User, Permission } from '../types';

interface CreateUserRequest {
  name: string;
  email: string;
  password: string;
  roleId: string;
}

interface UpdateUserRequest {
  name?: string;
  email?: string;
  roleId?: string;
  isActive?: boolean;
}

export const userService = {
  // Users
  async getUsers() {
    return get<User[]>('/users');
  },

  async getUser(id: string) {
    return get<User>(`/users/${id}`);
  },

  async createUser(data: CreateUserRequest) {
    return post<User>('/users', data);
  },

  async updateUser(id: string, data: UpdateUserRequest) {
    return put<User>(`/users/${id}`, data);
  },

  async deleteUser(id: string) {
    return del<void>(`/users/${id}`);
  },

  async deactivateUser(id: string) {
    return put<User>(`/users/${id}/deactivate`);
  },

  async activateUser(id: string) {
    return put<User>(`/users/${id}/activate`);
  },

  // User Permissions
  async getUserPermissions(userId: string) {
    return get<Permission[]>(`/users/${userId}/permissions`);
  },

  async updateUserPermissions(userId: string, permissions: Permission[]) {
    return put<User>(`/users/${userId}/permissions`, { permissions });
  },

  // Change Password
  async changePassword(userId: string, currentPassword: string, newPassword: string) {
    return put(`/users/${userId}/change-password`, {
      currentPassword,
      newPassword,
    });
  },
};
