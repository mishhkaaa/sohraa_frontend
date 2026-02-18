'use client';

import { ProtectedRoute } from '@/components/protected-route';
import { LayoutWrapper } from '@/components/layout/layout-wrapper';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Plus } from 'lucide-react';

export default function BookingsPage() {
  return (
    <ProtectedRoute>
      <LayoutWrapper title="Bookings">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Bookings</h1>
              <p className="text-gray-600 mt-1">Manage all bookings</p>
            </div>
            <Link href="/bookings/create">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Plus className="h-4 w-4 mr-2" />
                New Booking
              </Button>
            </Link>
          </div>

          {/* Bookings Table */}
          <Card className="p-6 bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-gray-200">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Booking #
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Guest Name
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Check-in
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Check-out
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Total Price
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      id: 'BK001',
                      guest: 'John Smith',
                      checkIn: '2024-02-20',
                      checkOut: '2024-02-23',
                      price: '$450',
                      status: 'CONFIRMED',
                    },
                    {
                      id: 'BK002',
                      guest: 'Sarah Johnson',
                      checkIn: '2024-02-20',
                      checkOut: '2024-02-22',
                      price: '$300',
                      status: 'CHECKED_IN',
                    },
                    {
                      id: 'BK003',
                      guest: 'Mike Wilson',
                      checkIn: '2024-02-21',
                      checkOut: '2024-02-25',
                      price: '$600',
                      status: 'DRAFT',
                    },
                  ].map((booking) => (
                    <tr
                      key={booking.id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-3 px-4 text-gray-900 font-medium">
                        {booking.id}
                      </td>
                      <td className="py-3 px-4 text-gray-700">{booking.guest}</td>
                      <td className="py-3 px-4 text-gray-700">{booking.checkIn}</td>
                      <td className="py-3 px-4 text-gray-700">{booking.checkOut}</td>
                      <td className="py-3 px-4 text-gray-900 font-semibold">
                        {booking.price}
                      </td>
                      <td className="py-3 px-4">
                        {booking.status === 'CONFIRMED' && (
                          <span className="inline-flex px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                            Confirmed
                          </span>
                        )}
                        {booking.status === 'CHECKED_IN' && (
                          <span className="inline-flex px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-semibold">
                            Checked In
                          </span>
                        )}
                        {booking.status === 'DRAFT' && (
                          <span className="inline-flex px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">
                            Draft
                          </span>
                        )}
                      </td>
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
