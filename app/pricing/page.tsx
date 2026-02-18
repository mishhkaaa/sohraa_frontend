'use client';

import { ProtectedRoute } from '@/components/protected-route';
import { LayoutWrapper } from '@/components/layout/layout-wrapper';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Plus, DollarSign, TrendingUp } from 'lucide-react';

export default function PricingPage() {
  return (
    <ProtectedRoute>
      <LayoutWrapper title="Pricing Management">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Pricing Management</h1>
              <p className="text-gray-600 mt-1">Configure rate plans and pricing rules</p>
            </div>
          </div>

          {/* Pricing Options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/pricing/plans">
              <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer bg-white">
                <DollarSign className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Rate Plans
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Create and manage pricing plans for your properties
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  Manage Plans
                </Button>
              </Card>
            </Link>

            <Link href="/pricing/rules">
              <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer bg-white">
                <TrendingUp className="h-8 w-8 text-green-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Rate Rules
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Set pricing rules for different room types and dates
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  Manage Rules
                </Button>
              </Card>
            </Link>

            <Link href="/pricing/config">
              <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer bg-white">
                <Plus className="h-8 w-8 text-purple-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Configuration
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Configure pricing settings and weekend days
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  Configure
                </Button>
              </Card>
            </Link>
          </div>

          {/* Recent Rate Plans */}
          <Card className="p-6 bg-white">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Recent Rate Plans
            </h2>
            <div className="space-y-2">
              {[
                { name: 'Standard Rates 2024', property: 'Grand Hotel Downtown', active: true },
                { name: 'Summer Promotion', property: 'Riverside Resort', active: true },
                { name: 'Seasonal Rates', property: 'Mountain View Lodge', active: false },
              ].map((plan, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
                >
                  <div>
                    <p className="font-semibold text-gray-900">{plan.name}</p>
                    <p className="text-sm text-gray-600">{plan.property}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      plan.active
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {plan.active ? 'Active' : 'Inactive'}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </LayoutWrapper>
    </ProtectedRoute>
  );
}
