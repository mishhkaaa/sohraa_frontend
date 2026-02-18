'use client';

import { ProtectedRoute } from '@/components/protected-route';
import { LayoutWrapper } from '@/components/layout/layout-wrapper';
import { Card } from '@/components/ui/card';
import { CheckCircle, Circle } from 'lucide-react';

export default function PermissionsPage() {
  const permissions = [
    {
      type: 'PROPERTY_MANAGEMENT',
      description: 'Manage properties, blocks, and room types',
      levels: ['READ', 'WRITE'],
    },
    {
      type: 'ROOM_MANAGEMENT',
      description: 'Manage rooms and availability',
      levels: ['READ', 'WRITE'],
    },
    {
      type: 'BOOKING_MANAGEMENT',
      description: 'Create and manage bookings',
      levels: ['READ', 'WRITE'],
    },
    {
      type: 'GUEST_MANAGEMENT',
      description: 'Manage guest information',
      levels: ['READ', 'WRITE'],
    },
    {
      type: 'PAYMENT_MANAGEMENT',
      description: 'Record and manage payments',
      levels: ['READ', 'WRITE'],
    },
    {
      type: 'PRICING_MANAGEMENT',
      description: 'Manage pricing and rates',
      levels: ['READ', 'WRITE'],
    },
    {
      type: 'USER_MANAGEMENT',
      description: 'Manage users and roles',
      levels: ['READ', 'WRITE'],
    },
  ];

  return (
    <ProtectedRoute>
      <LayoutWrapper title="Permissions">
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Permissions</h1>
            <p className="text-gray-600 mt-1">
              System permissions available for roles
            </p>
          </div>

          {/* Permissions Table */}
          <Card className="p-6 bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-gray-200">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Permission Type
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Description
                    </th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-700">
                      Access Levels
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {permissions.map((perm) => (
                    <tr
                      key={perm.type}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-3 px-4">
                        <span className="inline-flex px-3 py-1 bg-blue-100 text-blue-800 rounded text-xs font-semibold">
                          {perm.type.replace(/_/g, ' ')}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-700">{perm.description}</td>
                      <td className="py-3 px-4">
                        <div className="flex justify-center gap-4">
                          {perm.levels.map((level) => (
                            <div
                              key={level}
                              className="flex items-center gap-1"
                              title={level}
                            >
                              <CheckCircle className="h-4 w-4 text-green-600" />
                              <span className="text-xs text-gray-600">{level}</span>
                            </div>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Legend */}
          <Card className="p-6 bg-blue-50 border border-blue-200">
            <h3 className="font-semibold text-blue-900 mb-3">Access Levels</h3>
            <div className="space-y-2 text-sm text-blue-900">
              <div className="flex items-center gap-2">
                <Circle className="h-3 w-3 text-gray-600" />
                <span>
                  <strong>DISABLED:</strong> No access to this permission
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-blue-600" />
                <span>
                  <strong>READ:</strong> View-only access
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>
                  <strong>WRITE:</strong> Full read and write access
                </span>
              </div>
            </div>
          </Card>
        </div>
      </LayoutWrapper>
    </ProtectedRoute>
  );
}
