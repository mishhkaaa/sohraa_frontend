'use client';

import { ProtectedRoute } from '@/components/protected-route';
import { LayoutWrapper } from '@/components/layout/layout-wrapper';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { ArrowLeft, Users, Calendar, DoorOpen } from 'lucide-react';
import { useState } from 'react';

export default function CreateBookingPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    property: '',
    checkIn: '',
    checkOut: '',
    rooms: [] as string[],
    guestName: '',
    guestEmail: '',
    guestPhone: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 4) {
      setStep(step + 1);
    } else {
      // Submit booking
      console.log('Submitting booking:', formData);
    }
  };

  return (
    <ProtectedRoute>
      <LayoutWrapper title="Create Booking">
        <div className="space-y-6">
          {/* Back Button */}
          <Link href="/bookings">
            <Button variant="ghost" size="sm" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Bookings
            </Button>
          </Link>

          {/* Progress Steps */}
          <div className="flex gap-2">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex-1">
                <button
                  onClick={() => s <= step && setStep(s)}
                  className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                    s === step
                      ? 'bg-blue-600 text-white'
                      : s < step
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {s === 1 && 'Property'}
                  {s === 2 && 'Dates & Rooms'}
                  {s === 3 && 'Guest'}
                  {s === 4 && 'Review'}
                </button>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            {/* Step 1: Property Selection */}
            {step === 1 && (
              <Card className="p-6 bg-white">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">
                  Select Property
                </h2>
                <div className="space-y-3">
                  <label className="p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500 transition-colors">
                    <input
                      type="radio"
                      name="property"
                      value="prop1"
                      checked={formData.property === 'prop1'}
                      onChange={handleInputChange}
                      className="mr-3"
                    />
                    <span className="font-semibold text-gray-900">Grand Hotel Downtown</span>
                  </label>
                  <label className="p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-blue-500 transition-colors">
                    <input
                      type="radio"
                      name="property"
                      value="prop2"
                      checked={formData.property === 'prop2'}
                      onChange={handleInputChange}
                      className="mr-3"
                    />
                    <span className="font-semibold text-gray-900">Riverside Resort</span>
                  </label>
                </div>
              </Card>
            )}

            {/* Step 2: Dates & Rooms */}
            {step === 2 && (
              <Card className="p-6 bg-white">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">
                  Dates & Rooms
                </h2>
                <div className="space-y-4">
                  <div>
                    <Label className="text-gray-700">Check-in Date</Label>
                    <Input
                      type="date"
                      name="checkIn"
                      value={formData.checkIn}
                      onChange={handleInputChange}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label className="text-gray-700">Check-out Date</Label>
                    <Input
                      type="date"
                      name="checkOut"
                      value={formData.checkOut}
                      onChange={handleInputChange}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label className="text-gray-700">Select Rooms</Label>
                    <div className="mt-2 space-y-2">
                      <label className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                        <input type="checkbox" className="mr-3" />
                        <span>Room 301 - Deluxe Suite - $150/night</span>
                      </label>
                      <label className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                        <input type="checkbox" className="mr-3" />
                        <span>Room 302 - Standard - $100/night</span>
                      </label>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Step 3: Guest Information */}
            {step === 3 && (
              <Card className="p-6 bg-white">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">
                  Guest Information
                </h2>
                <div className="space-y-4">
                  <div>
                    <Label className="text-gray-700">Guest Name</Label>
                    <Input
                      type="text"
                      name="guestName"
                      value={formData.guestName}
                      onChange={handleInputChange}
                      placeholder="Enter guest name"
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label className="text-gray-700">Email</Label>
                    <Input
                      type="email"
                      name="guestEmail"
                      value={formData.guestEmail}
                      onChange={handleInputChange}
                      placeholder="Enter email"
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label className="text-gray-700">Phone</Label>
                    <Input
                      type="tel"
                      name="guestPhone"
                      value={formData.guestPhone}
                      onChange={handleInputChange}
                      placeholder="Enter phone number"
                      className="mt-2"
                    />
                  </div>
                </div>
              </Card>
            )}

            {/* Step 4: Review */}
            {step === 4 && (
              <Card className="p-6 bg-white">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">
                  Review Booking
                </h2>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-700">Property</p>
                    <p className="font-semibold text-blue-900">
                      {formData.property === 'prop1'
                        ? 'Grand Hotel Downtown'
                        : 'Riverside Resort'}
                    </p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <p className="text-sm text-green-700">Dates</p>
                    <p className="font-semibold text-green-900">
                      {formData.checkIn} to {formData.checkOut}
                    </p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <p className="text-sm text-purple-700">Guest</p>
                    <p className="font-semibold text-purple-900">{formData.guestName}</p>
                    <p className="text-sm text-purple-700">{formData.guestEmail}</p>
                  </div>
                  <div className="p-4 border-2 border-gray-200 rounded-lg">
                    <div className="flex justify-between mb-2">
                      <span>Subtotal</span>
                      <span className="font-semibold">$300</span>
                    </div>
                    <div className="flex justify-between mb-3">
                      <span>Taxes</span>
                      <span className="font-semibold">$30</span>
                    </div>
                    <div className="border-t border-gray-200 pt-3 flex justify-between">
                      <span className="font-semibold">Total</span>
                      <span className="text-lg font-bold text-blue-600">$330</span>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-3 mt-6">
              {step > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep(step - 1)}
                >
                  Previous
                </Button>
              )}
              <Button
                type="submit"
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
              >
                {step === 4 ? 'Create Booking' : 'Next'}
              </Button>
            </div>
          </form>
        </div>
      </LayoutWrapper>
    </ProtectedRoute>
  );
}
