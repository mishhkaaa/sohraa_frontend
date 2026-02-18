'use client';

import { useAuth } from '@/lib/auth/context';
import { Permission } from '@/lib/api/types';

export function usePermission() {
  const { user } = useAuth();

  const hasPermission = (
    permissionType: string,
    minAccessLevel: 'READ' | 'WRITE' = 'READ'
  ): boolean => {
    if (!user?.permissions) {
      return false;
    }

    const permission = user.permissions.find(
      (p: Permission) => p.type === permissionType
    );

    if (!permission || permission.accessLevel === 'DISABLED') {
      return false;
    }

    if (minAccessLevel === 'WRITE') {
      return permission.accessLevel === 'WRITE';
    }

    return permission.accessLevel === 'READ' || permission.accessLevel === 'WRITE';
  };

  const canRead = (permissionType: string): boolean => {
    return hasPermission(permissionType, 'READ');
  };

  const canWrite = (permissionType: string): boolean => {
    return hasPermission(permissionType, 'WRITE');
  };

  const getAllPermissions = (): Permission[] => {
    return user?.permissions || [];
  };

  return {
    hasPermission,
    canRead,
    canWrite,
    getAllPermissions,
  };
}
