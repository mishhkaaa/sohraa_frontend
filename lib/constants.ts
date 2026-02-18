// Enums and constants from HMS API

// Property Status
export enum PropertyStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

// Room Status
export enum RoomStatus {
  AVAILABLE = 'AVAILABLE',
  OCCUPIED = 'OCCUPIED',
  MAINTENANCE = 'MAINTENANCE',
  OUT_OF_SERVICE = 'OUT_OF_SERVICE',
}

// Booking Status
export enum BookingStatus {
  DRAFT = 'DRAFT',
  CONFIRMED = 'CONFIRMED',
  CHECKED_IN = 'CHECKED_IN',
  CHECKED_OUT = 'CHECKED_OUT',
  CANCELLED = 'CANCELLED',
}

// Payment Status
export enum PaymentStatus {
  PENDING = 'PENDING',
  PARTIAL = 'PARTIAL',
  PAID = 'PAID',
}

// Payment Method
export enum PaymentMethod {
  CASH = 'CASH',
  UPI = 'UPI',
  CARD = 'CARD',
  BANK_TRANSFER = 'BANK_TRANSFER',
  CHEQUE = 'CHEQUE',
  CRYPTO = 'CRYPTO',
}

// Permission Access Level
export enum AccessLevel {
  DISABLED = 'DISABLED',
  READ = 'READ',
  WRITE = 'WRITE',
}

// Permission Types
export enum PermissionType {
  PROPERTY_MANAGEMENT = 'PROPERTY_MANAGEMENT',
  ROOM_MANAGEMENT = 'ROOM_MANAGEMENT',
  BOOKING_MANAGEMENT = 'BOOKING_MANAGEMENT',
  GUEST_MANAGEMENT = 'GUEST_MANAGEMENT',
  PAYMENT_MANAGEMENT = 'PAYMENT_MANAGEMENT',
  PRICING_MANAGEMENT = 'PRICING_MANAGEMENT',
  USER_MANAGEMENT = 'USER_MANAGEMENT',
}

// Status Colors
export const STATUS_COLORS: Record<string, string> = {
  [RoomStatus.AVAILABLE]: 'bg-green-100 text-green-800',
  [RoomStatus.OCCUPIED]: 'bg-red-100 text-red-800',
  [RoomStatus.MAINTENANCE]: 'bg-orange-100 text-orange-800',
  [RoomStatus.OUT_OF_SERVICE]: 'bg-gray-100 text-gray-800',
  [BookingStatus.DRAFT]: 'bg-blue-100 text-blue-800',
  [BookingStatus.CONFIRMED]: 'bg-green-100 text-green-800',
  [BookingStatus.CHECKED_IN]: 'bg-purple-100 text-purple-800',
  [BookingStatus.CHECKED_OUT]: 'bg-gray-100 text-gray-800',
  [BookingStatus.CANCELLED]: 'bg-red-100 text-red-800',
  [PaymentStatus.PENDING]: 'bg-yellow-100 text-yellow-800',
  [PaymentStatus.PARTIAL]: 'bg-orange-100 text-orange-800',
  [PaymentStatus.PAID]: 'bg-green-100 text-green-800',
};

// Navigation structure
export const NAVIGATION_ITEMS = [
  { label: 'Dashboard', href: '/dashboard' },
  {
    label: 'Properties & Inventory',
    items: [
      { label: 'Properties', href: '/properties' },
      { label: 'Rooms & Blocks', href: '/rooms' },
      { label: 'Room Types', href: '/room-types' },
      { label: 'Maintenance', href: '/maintenance' },
    ],
  },
  {
    label: 'Bookings & Guests',
    items: [
      { label: 'Bookings', href: '/bookings' },
      { label: 'Guests', href: '/guests' },
      { label: 'Payments', href: '/payments' },
    ],
  },
  {
    label: 'Pricing & Rates',
    items: [
      { label: 'Rate Plans', href: '/pricing/plans' },
      { label: 'Rate Rules', href: '/pricing/rules' },
      { label: 'Pricing Config', href: '/pricing/config' },
    ],
  },
  {
    label: 'Administration',
    items: [
      { label: 'Users', href: '/admin/users' },
      { label: 'Roles', href: '/admin/roles' },
      { label: 'Permissions', href: '/admin/permissions' },
    ],
  },
];
