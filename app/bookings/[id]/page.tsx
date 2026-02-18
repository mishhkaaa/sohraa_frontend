'use client';

import { ProtectedRoute } from '@/components/protected-route';
import { LayoutWrapper } from '@/components/layout/layout-wrapper';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, User, DoorOpen, CreditCard, Calendar } from 'lucide-react';

export default function BookingDetailPage() {
  return (
    <ProtectedRoute>
      <LayoutWrapper title="Booking Details">
        <div className="space-y-6">
          {/* Back Button */}
          <Link href="/bookings">
            <Button variant="ghost" size="sm" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Bookings
            </Button>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Booking Info */}
            <Card className="p-6 lg:col-span-2 bg-white">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Booking Information
              </h2>

              <div className="space-y-4">
                {/* Guest Info */}
                <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
                  <User className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-blue-700 font-semibold">Primary Guest</p>
                    <p className="text-blue-900">John Smith</p>
                    <p className="text-sm text-blue-700">john@example.com</p>
                  </div>
                </div>

                {/* Dates */}
                <div className="flex items-start gap-3 p-4 bg-green-50 rounded-lg">
                  <Calendar className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-green-700 font-semibold">Stay Dates</p>
                    <p className="text-green-900">Feb 20 - Feb 23, 2024 (3 nights)</p>
                  </div>
                </div>

                {/* Rooms */}
                <div className="flex items-start gap-3 p-4 bg-purple-50 rounded-lg">
                  <DoorOpen className="h-5 w-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-purple-700 font-semibold">Rooms</p>
                    <p className="text-purple-900">Room 301 (Deluxe Suite)</p>
                  </div>
                </div>

                {/* Additional Guests */}
                <div className="border-t border-gray-200 pt-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Additional Guests</h3>
                  <div className="space-y-2">
                    <p className="text-gray-700">Sarah Smith (Spouse)</p>
                    <p className="text-gray-700">Emma Smith (Child)</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Summary */}
            <Card className="p-6 bg-white">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Summary
              </h2>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-700">3 nights × $150</span>
                  <span className="font-semibold text-gray-900">$450</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Taxes</span>
                  <span className="font-semibold text-gray-900">$45</span>
                </div>
                <div className="border-t border-gray-200 pt-3 mt-3">
                  <div className="flex justify-between">
                    <span className="font-semibold text-gray-900">Total</span>
                    <span className="text-xl font-bold text-blue-600">$495</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-200">
                  <div className="flex justify-between mb-3">
                    <span className="text-gray-700">Paid</span>
                    <span className="font-semibold text-green-600">$250</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Remaining</span>
                    <span className="font-semibold text-orange-600">$245</span>
                  </div>
                </div>

                <div className="pt-4 space-y-2">
                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                    Check In
                  </Button>
                  <Button variant="outline" className="w-full">
                    Record Payment
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Payments */}
          <Card className="p-6 bg-white">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Payment History
            </h2>
            <div className="space-y-2">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-semibold text-gray-900">Cash Payment</p>
                  <p className="text-sm text-gray-600">Feb 15, 2024</p>
                </div>
                <span className="font-semibold text-green-600">+$250</span>
              </div>
            </div>
          </Card>
        </div>
      </LayoutWrapper>
    </ProtectedRoute>
  );
}
