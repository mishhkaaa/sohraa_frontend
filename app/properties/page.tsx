'use client';

import { ProtectedRoute } from '@/components/protected-route';
import { LayoutWrapper } from '@/components/layout/layout-wrapper';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { StatusBadge } from '@/components/ui/status-badge';
import { useApi } from '@/lib/hooks/use-api';
import { propertyService } from '@/lib/api/services/properties';
import { Property } from '@/lib/api/types';
import Link from 'next/link';
import {
  Plus,
  MapPin,
  Phone,
  Mail,
  ChevronRight,
  Loader2,
} from 'lucide-react';

export default function PropertiesPage() {
  const { data: properties, isLoading, error } = useApi(
    () => propertyService.getProperties(),
    []
  );

  return (
    <ProtectedRoute>
      <LayoutWrapper title="Properties">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Properties</h1>
              <p className="text-gray-600 mt-1">
                Manage all your hotel properties
              </p>
            </div>
            <Link href="/properties/create">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Add Property
              </Button>
            </Link>
          </div>

          {/* Properties Grid */}
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-6 w-6 text-blue-600 animate-spin mr-2" />
              <p className="text-gray-600">Loading properties...</p>
            </div>
          ) : error ? (
            <Card className="p-6 bg-red-50 border border-red-200">
              <p className="text-red-700">{error}</p>
            </Card>
          ) : properties && properties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {properties.map((property) => (
                <Link key={property.id} href={`/properties/${property.id}`}>
                  <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer bg-white">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {property.name}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">
                          {property.city}, {property.state}
                        </p>
                      </div>
                      <StatusBadge status={property.status} />
                    </div>

                    <div className="space-y-3 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="h-4 w-4 flex-shrink-0" />
                        <span>{property.address}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Phone className="h-4 w-4 flex-shrink-0" />
                        <span>{property.phoneNumber}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Mail className="h-4 w-4 flex-shrink-0" />
                        <span>{property.email}</span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between">
                      <div className="text-sm">
                        <p className="text-gray-600">Check-in: {property.checkinTime}</p>
                        <p className="text-gray-600">Check-out: {property.checkoutTime}</p>
                      </div>
                      <ChevronRight className="h-5 w-5 text-gray-400" />
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <Card className="p-12 text-center bg-white">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No properties yet
              </h3>
              <p className="text-gray-600 mb-4">
                Create your first property to get started
              </p>
              <Link href="/properties/create">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Create First Property
                </Button>
              </Link>
            </Card>
          )}
        </div>
      </LayoutWrapper>
    </ProtectedRoute>
  );
}
