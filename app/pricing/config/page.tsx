'use client';

import { ProtectedRoute } from '@/components/protected-route';
import { LayoutWrapper } from '@/components/layout/layout-wrapper';
import { Card } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function PricingConfigPage() {
  return (
    <ProtectedRoute>
      <LayoutWrapper title="Pricing Configuration">
        <div className="space-y-6">
          <Link href="/pricing">
            <Button variant="ghost" size="sm" className="mb-2">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Pricing
            </Button>
          </Link>
          <Card className="p-12 text-center bg-white">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Pricing Configuration</h2>
            <p className="text-gray-600">Coming soon...</p>
          </Card>
        </div>
      </LayoutWrapper>
    </ProtectedRoute>
  );
}
