'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import {
  LayoutDashboard,
  Building2,
  DoorOpen,
  Calendar,
  Users,
  CreditCard,
  Percent,
  Shield,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavItem {
  label: string;
  href?: string;
  icon?: any;
  items?: NavItem[];
}

const navigationItems: NavItem[] = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'Properties & Inventory',
    icon: Building2,
    items: [
      { label: 'Properties', href: '/properties' },
      { label: 'Rooms', href: '/rooms' },
      { label: 'Room Types', href: '/room-types' },
      { label: 'Maintenance', href: '/maintenance' },
    ],
  },
  {
    label: 'Bookings & Guests',
    icon: Calendar,
    items: [
      { label: 'Bookings', href: '/bookings' },
      { label: 'Guests', href: '/guests' },
      { label: 'Payments', href: '/payments' },
    ],
  },
  {
    label: 'Pricing & Rates',
    icon: Percent,
    items: [
      { label: 'Rate Plans', href: '/pricing/plans' },
      { label: 'Rate Rules', href: '/pricing/rules' },
      { label: 'Pricing Config', href: '/pricing/config' },
    ],
  },
  {
    label: 'Administration',
    icon: Shield,
    items: [
      { label: 'Users', href: '/admin/users' },
      { label: 'Roles', href: '/admin/roles' },
      { label: 'Permissions', href: '/admin/permissions' },
    ],
  },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function Sidebar({ isOpen = true, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());

  const toggleSection = (label: string) => {
    setExpandedSections((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(label)) {
        newSet.delete(label);
      } else {
        newSet.add(label);
      }
      return newSet;
    });
  };

  const isActive = (href?: string) => {
    if (!href) return false;
    return pathname === href || pathname.startsWith(href + '/');
  };

  const renderNavItem = (item: NavItem, level: number = 0) => {
    if (item.items) {
      const isExpanded = expandedSections.has(item.label);
      return (
        <div key={item.label}>
          <button
            onClick={() => toggleSection(item.label)}
            className="w-full flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors text-sm font-medium"
          >
            {item.icon && <item.icon className="h-4 w-4 flex-shrink-0" />}
            <span className="flex-1 text-left">{item.label}</span>
            <ChevronDown
              className={cn(
                'h-4 w-4 flex-shrink-0 transition-transform',
                isExpanded && 'rotate-180'
              )}
            />
          </button>
          {isExpanded && (
            <div className="ml-4 space-y-1 border-l border-gray-200 pl-3 py-2">
              {item.items.map((subItem) => (
                <Link
                  key={subItem.href}
                  href={subItem.href || '#'}
                  className={cn(
                    'block px-3 py-2 text-sm rounded-lg transition-colors',
                    isActive(subItem.href)
                      ? 'bg-blue-100 text-blue-700 font-semibold'
                      : 'text-gray-600 hover:bg-gray-100'
                  )}
                >
                  {subItem.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      );
    }

    return (
      <Link
        key={item.href}
        href={item.href || '#'}
        className={cn(
          'flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm font-medium',
          isActive(item.href)
            ? 'bg-blue-100 text-blue-700'
            : 'text-gray-700 hover:bg-gray-100'
        )}
      >
        {item.icon && <item.icon className="h-4 w-4 flex-shrink-0" />}
        <span>{item.label}</span>
      </Link>
    );
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 overflow-y-auto transition-transform z-40 lg:translate-x-0 lg:static',
          !isOpen && '-translate-x-full'
        )}
      >
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">H</span>
            </div>
            <span className="font-bold text-gray-900">HMS</span>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-1 hover:bg-gray-100 rounded-lg"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="p-4 space-y-1">
          {navigationItems.map((item) => renderNavItem(item))}
        </nav>
      </aside>
    </>
  );
}
