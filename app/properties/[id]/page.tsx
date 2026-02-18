'use client';

import { ProtectedRoute } from '@/components/protected-route';
import { LayoutWrapper } from '@/components/layout/layout-wrapper';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useApi } from '@/lib/hooks/use-api';
import { propertyService } from '@/lib/api/services/properties';
import { StatusBadge } from '@/components/ui/status-badge';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  DollarSign,
  ArrowLeft,
  DoorOpen,
  Users,
  Boxes,
  Wrench,
  Loader2,
} from 'lucide-react';

export default function PropertyDetailPage() {
  const params = useParams();
  const propertyId = params.id as string;

  const { data: property, isLoading, error } = useApi(
    () => propertyService.getProperty(propertyId),
    [propertyId]
  );

  if (isLoading) {
    return (
      <ProtectedRoute>
        <LayoutWrapper title="Property Details">
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-6 w-6 text-blue-600 animate-spin mr-2" />
            <p className="text-gray-600">Loading property...</p>
          </div>
        </LayoutWrapper>
      </ProtectedRoute>
    );
  }

  if (error || !property) {
    return (
      <ProtectedRoute>
        <LayoutWrapper title="Property Details">
          <Card className="p-6 bg-red-50 border border-red-200">
            <p className="text-red-700">{error || 'Property not found'}</p>
          </Card>
        </LayoutWrapper>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <LayoutWrapper title={property.name}>
        <div className="space-y-6">
          {/* Back Button */}
          <Link href="/properties">
            <Button variant="ghost" size="sm" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Properties
            </Button>
          </Link>

          {/* Header */}
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{property.name}</h1>
              <p className="text-gray-600 mt-2">
                {property.address}, {property.city}, {property.state} {property.zipCode}
              </p>
            </div>
            <StatusBadge status={property.status} />
          </div>

          {/* Main Info */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Contact Info */}
            <Card className="p-6 lg:col-span-1 bg-white">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Contact Information
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-600">Phone</p>
                    <p className="text-gray-900 font-medium">{property.phoneNumber}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="text-gray-900 font-medium">{property.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-600">Country</p>
                    <p className="text-gray-900 font-medium">{property.country}</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Operating Hours & Settings */}
            <Card className="p-6 lg:col-span-1 bg-white">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Operating Hours
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-600">Check-in Time</p>
                    <p className="text-gray-900 font-medium text-lg">
                      {property.checkinTime}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-600">Check-out Time</p>
                    <p className="text-gray-900 font-medium text-lg">
                      {property.checkoutTime}
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Financial Info */}
            <Card className="p-6 lg:col-span-1 bg-white">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Financial Settings
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <DollarSign className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-600">Currency</p>
                    <p className="text-gray-900 font-medium">{property.currency}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <DollarSign className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-600">Tax Percentage</p>
                    <p className="text-gray-900 font-medium">{property.taxPercentage}%</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card className="p-6 bg-white">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Quick Actions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <Link href={`/properties/${propertyId}/rooms`}>
                <Button variant="outline" className="w-full justify-start">
                  <DoorOpen className="h-4 w-4 mr-2" />
                  Rooms
                </Button>
              </Link>
              <Link href={`/properties/${propertyId}/blocks`}>
                <Button variant="outline" className="w-full justify-start">
                  <Boxes className="h-4 w-4 mr-2" />
                  Blocks
                </Button>
              </Link>
              <Link href={`/properties/${propertyId}/room-types`}>
                <Button variant="outline" className="w-full justify-start">
                  <Users className="h-4 w-4 mr-2" />
                  Room Types
                </Button>
              </Link>
              <Link href={`/properties/${propertyId}/maintenance`}>
                <Button variant="outline" className="w-full justify-start">
                  <Wrench className="h-4 w-4 mr-2" />
                  Maintenance
                </Button>
              </Link>
            </div>
          </Card>

          {/* Description */}
          {property.description && (
            <Card className="p-6 bg-white">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Description
              </h2>
              <p className="text-gray-700 leading-relaxed">{property.description}</p>
            </Card>
          )}
        </div>
      </LayoutWrapper>
    </ProtectedRoute>
  );
}
