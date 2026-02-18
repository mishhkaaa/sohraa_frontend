'use client';

import { ProtectedRoute } from '@/components/protected-route';
import { LayoutWrapper } from '@/components/layout/layout-wrapper';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { StatusBadge } from '@/components/ui/status-badge';
import { useApi } from '@/lib/hooks/use-api';
import { propertyService } from '@/lib/api/services/properties';
import Link from 'next/link';
import { Loader2, DoorOpen } from 'lucide-react';
import { useState } from 'react';

export default function RoomsPage() {
  const { data: properties, isLoading } = useApi(
    () => propertyService.getProperties(),
    []
  );

  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);

  return (
    <ProtectedRoute>
      <LayoutWrapper title="Room Management">
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Room Management</h1>
            <p className="text-gray-600 mt-1">
              Select a property to view and manage its rooms
            </p>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-6 w-6 text-blue-600 animate-spin mr-2" />
              <p className="text-gray-600">Loading properties...</p>
            </div>
          ) : properties && properties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {properties.map((property) => (
                <Link
                  key={property.id}
                  href={`/properties/${property.id}/rooms`}
                >
                  <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer bg-white">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {property.name}
                      </h3>
                      <StatusBadge status={property.status} />
                    </div>
                    <p className="text-sm text-gray-600">
                      {property.city}, {property.state}
                    </p>
                    <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between">
                      <span className="text-sm text-gray-700">View Rooms</span>
                      <DoorOpen className="h-4 w-4 text-blue-600" />
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <Card className="p-12 text-center bg-white">
              <p className="text-gray-600">
                Create properties first to manage rooms
              </p>
              <Link href="/properties">
                <Button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white">
                  Go to Properties
                </Button>
              </Link>
            </Card>
          )}
        </div>
      </LayoutWrapper>
    </ProtectedRoute>
  );
}
