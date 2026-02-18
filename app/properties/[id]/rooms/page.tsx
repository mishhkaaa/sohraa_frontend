'use client';

import { ProtectedRoute } from '@/components/protected-route';
import { LayoutWrapper } from '@/components/layout/layout-wrapper';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { StatusBadge } from '@/components/ui/status-badge';
import { useApi } from '@/lib/hooks/use-api';
import { roomService } from '@/lib/api/services/rooms';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Plus, ArrowLeft, Grid, Loader2 } from 'lucide-react';
import { useState } from 'react';

export default function RoomsPage() {
  const params = useParams();
  const propertyId = params.id as string;
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const { data: rooms, isLoading, error } = useApi(
    () => roomService.getRooms(propertyId),
    [propertyId]
  );

  return (
    <ProtectedRoute>
      <LayoutWrapper title="Rooms">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <Link href={`/properties/${propertyId}`}>
                <Button variant="ghost" size="sm" className="mb-2">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">Rooms</h1>
              <p className="text-gray-600 mt-1">
                Manage rooms in this property
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setViewMode('grid')}>
                <Grid className="h-4 w-4" />
              </Button>
              <Link href={`/properties/${propertyId}/rooms/create`}>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Room
                </Button>
              </Link>
            </div>
          </div>

          {/* Rooms Grid */}
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-6 w-6 text-blue-600 animate-spin mr-2" />
              <p className="text-gray-600">Loading rooms...</p>
            </div>
          ) : error ? (
            <Card className="p-6 bg-red-50 border border-red-200">
              <p className="text-red-700">{error}</p>
            </Card>
          ) : rooms && rooms.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {rooms.map((room) => (
                <Link
                  key={room.id}
                  href={`/properties/${propertyId}/rooms/${room.id}`}
                >
                  <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer bg-white">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">
                          Room {room.roomNumber}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          Floor {room.floor}
                        </p>
                      </div>
                      <StatusBadge status={room.status} />
                    </div>

                    {room.roomType && (
                      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                        <p className="text-sm text-blue-900 font-medium">
                          {room.roomType.name}
                        </p>
                        <p className="text-sm text-blue-700 mt-1">
                          Max {room.roomType.maxOccupancy} guests
                        </p>
                      </div>
                    )}

                    {room.roomType?.amenities && room.roomType.amenities.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1">
                        {room.roomType.amenities.slice(0, 3).map((amenity) => (
                          <span
                            key={amenity}
                            className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded"
                          >
                            {amenity}
                          </span>
                        ))}
                        {room.roomType.amenities.length > 3 && (
                          <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">
                            +{room.roomType.amenities.length - 3}
                          </span>
                        )}
                      </div>
                    )}
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <Card className="p-12 text-center bg-white">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Grid className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No rooms yet
              </h3>
              <p className="text-gray-600 mb-4">
                Create your first room to get started
              </p>
              <Link href={`/properties/${propertyId}/rooms/create`}>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Create First Room
                </Button>
              </Link>
            </Card>
          )}
        </div>
      </LayoutWrapper>
    </ProtectedRoute>
  );
}
