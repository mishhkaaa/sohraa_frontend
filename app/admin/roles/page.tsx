'use client';

import { ProtectedRoute } from '@/components/protected-route';
import { LayoutWrapper } from '@/components/layout/layout-wrapper';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Plus, Users, Lock, Eye } from 'lucide-react';

export default function RolesPage() {
  return (
    <ProtectedRoute>
      <LayoutWrapper title="Roles">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Roles</h1>
              <p className="text-gray-600 mt-1">Manage user roles and permissions</p>
            </div>
            <Link href="/admin/roles/create">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Create Role
              </Button>
            </Link>
          </div>

          {/* Roles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                id: '1',
                name: 'Administrator',
                description: 'Full system access',
                users: 1,
                permissions: 7,
              },
              {
                id: '2',
                name: 'Manager',
                description: 'Property and booking management',
                users: 3,
                permissions: 5,
              },
              {
                id: '3',
                name: 'Front Desk',
                description: 'Booking and guest management',
                users: 5,
                permissions: 3,
              },
            ].map((role) => (
              <Card key={role.id} className="p-6 hover:shadow-lg transition-shadow bg-white">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {role.name}
                </h3>
                <p className="text-sm text-gray-600 mb-4">{role.description}</p>
                <div className="space-y-2 mb-4 py-4 border-y border-gray-200">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Users className="h-4 w-4 text-blue-600" />
                    <span>{role.users} users</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Lock className="h-4 w-4 text-blue-600" />
                    <span>{role.permissions} permissions</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  <Eye className="h-4 w-4 mr-2" />
                  View Details
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </LayoutWrapper>
    </ProtectedRoute>
  );
}
