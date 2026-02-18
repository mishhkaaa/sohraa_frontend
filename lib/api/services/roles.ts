import { get, post, put, del } from '../client';
import { Role, Permission } from '../types';

interface CreateRoleRequest {
  name: string;
  permissions: Permission[];
}

interface UpdateRoleRequest {
  name?: string;
  permissions?: Permission[];
}

export const roleService = {
  // Roles
  async getRoles() {
    return get<Role[]>('/roles');
  },

  async getRole(id: string) {
    return get<Role>(`/roles/${id}`);
  },

  async createRole(data: CreateRoleRequest) {
    return post<Role>('/roles', data);
  },

  async updateRole(id: string, data: UpdateRoleRequest) {
    return put<Role>(`/roles/${id}`, data);
  },

  async deleteRole(id: string) {
    return del<void>(`/roles/${id}`);
  },

  // Role Permissions
  async getRolePermissions(roleId: string) {
    return get<Permission[]>(`/roles/${roleId}/permissions`);
  },

  async updateRolePermissions(roleId: string, permissions: Permission[]) {
    return put<Role>(`/roles/${roleId}/permissions`, { permissions });
  },

  // Get all available permissions
  async getAvailablePermissions() {
    return get<Permission[]>('/permissions');
  },
};
