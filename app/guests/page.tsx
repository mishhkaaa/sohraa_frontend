'use client';

import { ProtectedRoute } from '@/components/protected-route';
import { LayoutWrapper } from '@/components/layout/layout-wrapper';
import { Card } from '@/components/ui/card';

export default function GuestsPage() {
  return (
    <ProtectedRoute>
      <LayoutWrapper title="Guests">
        <Card className="p-12 text-center bg-white">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Guests</h2>
          <p className="text-gray-600">Coming soon...</p>
        </Card>
      </LayoutWrapper>
    </ProtectedRoute>
  );
}
