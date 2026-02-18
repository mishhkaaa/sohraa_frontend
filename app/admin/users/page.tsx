'use client';

import { ProtectedRoute } from '@/components/protected-route';
import { LayoutWrapper } from '@/components/layout/layout-wrapper';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Plus } from 'lucide-react';

export default function UsersPage() {
  return (
    <ProtectedRoute>
      <LayoutWrapper title="Users">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Users</h1>
              <p className="text-gray-600 mt-1">Manage system users</p>
            </div>
            <Link href="/admin/users/create">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Add User
              </Button>
            </Link>
          </div>

          {/* Users Table */}
          <Card className="p-6 bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-gray-200">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Name
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Email
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Role
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Status
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Last Login
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      id: '1',
                      name: 'Admin User',
                      email: 'admin@example.com',
                      role: 'Administrator',
                      status: 'ACTIVE',
                      lastLogin: '2024-02-18 14:30',
                    },
                    {
                      id: '2',
                      name: 'Manager',
                      email: 'manager@example.com',
                      role: 'Manager',
                      status: 'ACTIVE',
                      lastLogin: '2024-02-18 10:15',
                    },
                    {
                      id: '3',
                      name: 'Front Desk',
                      email: 'desk@example.com',
                      role: 'Front Desk',
                      status: 'ACTIVE',
                      lastLogin: '2024-02-17 16:45',
                    },
                  ].map((user) => (
                    <tr
                      key={user.id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-3 px-4 text-gray-900 font-medium">
                        {user.name}
                      </td>
                      <td className="py-3 px-4 text-gray-700">{user.email}</td>
                      <td className="py-3 px-4 text-gray-700">{user.role}</td>
                      <td className="py-3 px-4">
                        <span className="inline-flex px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                          Active
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-700">{user.lastLogin}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </LayoutWrapper>
    </ProtectedRoute>
  );
}
