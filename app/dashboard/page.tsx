'use client';

import { ProtectedRoute } from '@/components/protected-route';
import { LayoutWrapper } from '@/components/layout/layout-wrapper';
import { StatCard } from '@/components/ui/stat-card';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Building2,
  DoorOpen,
  Users,
  CreditCard,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <LayoutWrapper title="Dashboard">
        <div className="space-y-6">
          {/* KPI Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              title="Total Properties"
              value="12"
              icon={Building2}
              change="+2 this month"
              changeColor="up"
            />
            <StatCard
              title="Available Rooms"
              value="45"
              icon={DoorOpen}
              change="+8 from yesterday"
              changeColor="up"
            />
            <StatCard
              title="Active Bookings"
              value="28"
              icon={Users}
              change="-3 this week"
              changeColor="down"
            />
            <StatCard
              title="Revenue (Today)"
              value="$4,280"
              icon={CreditCard}
              change="+12% vs yesterday"
              changeColor="up"
            />
          </div>

          {/* Quick Actions & Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Quick Actions */}
            <Card className="p-6 bg-white">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Quick Actions
              </h2>
              <div className="space-y-2">
                <Link href="/bookings/create">
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left"
                  >
                    <span>+ Create New Booking</span>
                    <ArrowRight className="h-4 w-4 ml-auto" />
                  </Button>
                </Link>
                <Link href="/properties">
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left"
                  >
                    <span>View All Properties</span>
                    <ArrowRight className="h-4 w-4 ml-auto" />
                  </Button>
                </Link>
                <Link href="/rooms">
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left"
                  >
                    <span>Room Management</span>
                    <ArrowRight className="h-4 w-4 ml-auto" />
                  </Button>
                </Link>
                <Link href="/bookings">
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left"
                  >
                    <span>View Bookings</span>
                    <ArrowRight className="h-4 w-4 ml-auto" />
                  </Button>
                </Link>
              </div>
            </Card>

            {/* Today's Summary */}
            <Card className="p-6 bg-white">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Today's Summary
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                  <span className="text-gray-700">Check-ins Today</span>
                  <span className="text-2xl font-bold text-gray-900">8</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                  <span className="text-gray-700">Check-outs Today</span>
                  <span className="text-2xl font-bold text-gray-900">5</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                  <span className="text-gray-700">Occupancy Rate</span>
                  <span className="text-2xl font-bold text-green-600">87%</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-gray-700">Pending Payments</span>
                  <span className="text-2xl font-bold text-orange-600">$2,450</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Upcoming Check-ins */}
          <Card className="p-6 bg-white">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">
                Upcoming Check-ins (Next 7 Days)
              </h2>
              <Link href="/bookings">
                <Button variant="ghost" size="sm">
                  View All
                </Button>
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-gray-200">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Guest Name
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Check-in Date
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Room
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Duration
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      name: 'John Smith',
                      checkIn: '2024-02-20',
                      room: '301',
                      duration: '3 nights',
                    },
                    {
                      name: 'Sarah Johnson',
                      checkIn: '2024-02-20',
                      room: '205',
                      duration: '2 nights',
                    },
                    {
                      name: 'Mike Wilson',
                      checkIn: '2024-02-21',
                      room: '401',
                      duration: '4 nights',
                    },
                    {
                      name: 'Emma Davis',
                      checkIn: '2024-02-22',
                      room: '102',
                      duration: '1 night',
                    },
                  ].map((item) => (
                    <tr
                      key={item.name}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-3 px-4 text-gray-900 font-medium">
                        {item.name}
                      </td>
                      <td className="py-3 px-4 text-gray-600">{item.checkIn}</td>
                      <td className="py-3 px-4 text-gray-600">{item.room}</td>
                      <td className="py-3 px-4 text-gray-600">{item.duration}</td>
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
