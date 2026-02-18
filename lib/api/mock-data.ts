// Mock Data for Development
import {
  User,
  Role,
  Permission,
  Property,
  RoomType,
  Room,
  Block,
  Guest,
  Booking,
  Payment,
  RatePlan,
  RateRule,
  PricingConfig,
  MaintenanceRequest,
  LoginResponse,
} from './types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@sohraa.com',
    role: {
      id: '1',
      name: 'Admin',
      permissions: [],
    },
    permissions: [
      { id: '1', type: 'BOOKINGS', accessLevel: 'WRITE' },
      { id: '2', type: 'PROPERTIES', accessLevel: 'WRITE' },
      { id: '3', type: 'GUESTS', accessLevel: 'WRITE' },
      { id: '4', type: 'ROOMS', accessLevel: 'WRITE' },
      { id: '5', type: 'USERS', accessLevel: 'WRITE' },
    ],
    isActive: true,
    lastLogin: '2026-02-18T10:00:00Z',
  },
  {
    id: '2',
    name: 'Manager User',
    email: 'manager@sohraa.com',
    role: {
      id: '2',
      name: 'Manager',
      permissions: [],
    },
    permissions: [
      { id: '1', type: 'BOOKINGS', accessLevel: 'WRITE' },
      { id: '2', type: 'PROPERTIES', accessLevel: 'READ' },
      { id: '3', type: 'GUESTS', accessLevel: 'WRITE' },
    ],
    isActive: true,
    lastLogin: '2026-02-17T14:30:00Z',
  },
  {
    id: '3',
    name: 'Staff User',
    email: 'staff@sohraa.com',
    role: {
      id: '3',
      name: 'Staff',
      permissions: [],
    },
    permissions: [
      { id: '1', type: 'BOOKINGS', accessLevel: 'READ' },
      { id: '3', type: 'GUESTS', accessLevel: 'READ' },
    ],
    isActive: true,
  },
];

// Mock Roles
export const mockRoles: Role[] = [
  {
    id: '1',
    name: 'Admin',
    permissions: [
      { id: '1', type: 'BOOKINGS', accessLevel: 'WRITE' },
      { id: '2', type: 'PROPERTIES', accessLevel: 'WRITE' },
      { id: '3', type: 'GUESTS', accessLevel: 'WRITE' },
      { id: '4', type: 'ROOMS', accessLevel: 'WRITE' },
      { id: '5', type: 'USERS', accessLevel: 'WRITE' },
      { id: '6', type: 'ROLES', accessLevel: 'WRITE' },
    ],
  },
  {
    id: '2',
    name: 'Manager',
    permissions: [
      { id: '1', type: 'BOOKINGS', accessLevel: 'WRITE' },
      { id: '2', type: 'PROPERTIES', accessLevel: 'READ' },
      { id: '3', type: 'GUESTS', accessLevel: 'WRITE' },
      { id: '4', type: 'ROOMS', accessLevel: 'WRITE' },
    ],
  },
  {
    id: '3',
    name: 'Staff',
    permissions: [
      { id: '1', type: 'BOOKINGS', accessLevel: 'READ' },
      { id: '3', type: 'GUESTS', accessLevel: 'READ' },
      { id: '4', type: 'ROOMS', accessLevel: 'READ' },
    ],
  },
];

// Mock Permissions
export const mockPermissions: Permission[] = [
  { id: '1', type: 'BOOKINGS', accessLevel: 'WRITE' },
  { id: '2', type: 'PROPERTIES', accessLevel: 'WRITE' },
  { id: '3', type: 'GUESTS', accessLevel: 'WRITE' },
  { id: '4', type: 'ROOMS', accessLevel: 'WRITE' },
  { id: '5', type: 'USERS', accessLevel: 'WRITE' },
  { id: '6', type: 'ROLES', accessLevel: 'WRITE' },
  { id: '7', type: 'PAYMENTS', accessLevel: 'WRITE' },
  { id: '8', type: 'PRICING', accessLevel: 'WRITE' },
];

// Mock Properties
export const mockProperties: Property[] = [
  {
    id: '1',
    name: 'Grand Hotel Downtown',
    address: '123 Main Street',
    city: 'Mumbai',
    state: 'Maharashtra',
    zipCode: '400001',
    country: 'India',
    phoneNumber: '+91 22 1234 5678',
    email: 'info@grandhotelmumbai.com',
    status: 'ACTIVE',
    checkinTime: '14:00',
    checkoutTime: '11:00',
    currency: 'INR',
    taxPercentage: 18,
    description: 'A luxurious hotel in the heart of Mumbai',
    isDeleted: false,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-02-15T00:00:00Z',
  },
  {
    id: '2',
    name: 'Beach Resort Goa',
    address: '456 Beach Road',
    city: 'Goa',
    state: 'Goa',
    zipCode: '403001',
    country: 'India',
    phoneNumber: '+91 832 1234 5678',
    email: 'info@beachresortgoa.com',
    status: 'ACTIVE',
    checkinTime: '15:00',
    checkoutTime: '12:00',
    currency: 'INR',
    taxPercentage: 18,
    description: 'A beautiful beachfront resort',
    isDeleted: false,
    createdAt: '2026-01-15T00:00:00Z',
    updatedAt: '2026-02-10T00:00:00Z',
  },
];

// Mock Room Types
export const mockRoomTypes: RoomType[] = [
  {
    id: '1',
    propertyId: '1',
    name: 'Deluxe Room',
    description: 'Spacious deluxe room with city view',
    basePrice: 5000,
    maxOccupancy: 2,
    amenities: ['WiFi', 'TV', 'Air Conditioning', 'Mini Bar'],
    isDeleted: false,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-02-01T00:00:00Z',
  },
  {
    id: '2',
    propertyId: '1',
    name: 'Executive Suite',
    description: 'Luxurious suite with separate living area',
    basePrice: 10000,
    maxOccupancy: 4,
    amenities: ['WiFi', 'TV', 'Air Conditioning', 'Mini Bar', 'Jacuzzi', 'Balcony'],
    isDeleted: false,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-02-01T00:00:00Z',
  },
  {
    id: '3',
    propertyId: '2',
    name: 'Ocean View Room',
    description: 'Room with stunning ocean views',
    basePrice: 6000,
    maxOccupancy: 2,
    amenities: ['WiFi', 'TV', 'Air Conditioning', 'Beach Access'],
    isDeleted: false,
    createdAt: '2026-01-15T00:00:00Z',
    updatedAt: '2026-02-05T00:00:00Z',
  },
];

// Mock Rooms
export const mockRooms: Room[] = [
  {
    id: '1',
    propertyId: '1',
    roomTypeId: '1',
    roomNumber: '101',
    floor: 1,
    status: 'AVAILABLE',
    isDeleted: false,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-02-18T00:00:00Z',
    roomType: mockRoomTypes[0],
  },
  {
    id: '2',
    propertyId: '1',
    roomTypeId: '1',
    roomNumber: '102',
    floor: 1,
    status: 'OCCUPIED',
    isDeleted: false,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-02-16T00:00:00Z',
    roomType: mockRoomTypes[0],
  },
  {
    id: '3',
    propertyId: '1',
    roomTypeId: '2',
    roomNumber: '201',
    floor: 2,
    status: 'AVAILABLE',
    isDeleted: false,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-02-18T00:00:00Z',
    roomType: mockRoomTypes[1],
  },
  {
    id: '4',
    propertyId: '1',
    roomTypeId: '1',
    roomNumber: '103',
    floor: 1,
    status: 'MAINTENANCE',
    isDeleted: false,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-02-17T00:00:00Z',
    roomType: mockRoomTypes[0],
  },
];

// Mock Blocks
export const mockBlocks: Block[] = [
  {
    id: '1',
    propertyId: '1',
    blockName: 'Main Building',
    description: 'Primary building with lobby and reception',
    totalRooms: 50,
    isDeleted: false,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z',
  },
  {
    id: '2',
    propertyId: '1',
    blockName: 'Annex Building',
    description: 'Secondary building with premium rooms',
    totalRooms: 30,
    isDeleted: false,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z',
  },
];

// Mock Guests
export const mockGuests: Guest[] = [
  {
    id: '1',
    firstName: 'Rajesh',
    lastName: 'Kumar',
    email: 'rajesh.kumar@email.com',
    phoneNumber: '+91 98765 43210',
    address: '789 Park Avenue',
    city: 'Delhi',
    state: 'Delhi',
    zipCode: '110001',
    country: 'India',
    documentType: 'PASSPORT',
    documentNumber: 'P1234567',
    isDeleted: false,
    createdAt: '2026-01-10T00:00:00Z',
    updatedAt: '2026-01-10T00:00:00Z',
  },
  {
    id: '2',
    firstName: 'Priya',
    lastName: 'Sharma',
    email: 'priya.sharma@email.com',
    phoneNumber: '+91 98765 43211',
    address: '456 Lake View',
    city: 'Bangalore',
    state: 'Karnataka',
    zipCode: '560001',
    country: 'India',
    documentType: 'AADHAR',
    documentNumber: '1234 5678 9012',
    isDeleted: false,
    createdAt: '2026-01-15T00:00:00Z',
    updatedAt: '2026-01-15T00:00:00Z',
  },
  {
    id: '3',
    firstName: 'Amit',
    lastName: 'Patel',
    email: 'amit.patel@email.com',
    phoneNumber: '+91 98765 43212',
    address: '123 Hill Road',
    city: 'Pune',
    state: 'Maharashtra',
    zipCode: '411001',
    country: 'India',
    documentType: 'DRIVING_LICENSE',
    documentNumber: 'DL1234567890',
    isDeleted: false,
    createdAt: '2026-02-01T00:00:00Z',
    updatedAt: '2026-02-01T00:00:00Z',
  },
];

// Mock Payments
export const mockPayments: Payment[] = [
  {
    id: '1',
    bookingId: '1',
    amount: 5000,
    method: 'UPI',
    status: 'PAID',
    transactionId: 'UPI123456789',
    notes: 'Advance payment',
    isDeleted: false,
    createdAt: '2026-02-10T00:00:00Z',
    updatedAt: '2026-02-10T00:00:00Z',
  },
  {
    id: '2',
    bookingId: '2',
    amount: 3000,
    method: 'CARD',
    status: 'PARTIAL',
    transactionId: 'CARD987654321',
    notes: 'Partial payment',
    isDeleted: false,
    createdAt: '2026-02-15T00:00:00Z',
    updatedAt: '2026-02-15T00:00:00Z',
  },
];

// Mock Bookings
export const mockBookings: Booking[] = [
  {
    id: '1',
    propertyId: '1',
    bookingNumber: 'BK-2026-001',
    checkInDate: '2026-02-20',
    checkOutDate: '2026-02-23',
    status: 'CONFIRMED',
    totalPrice: 15000,
    advancePayment: 5000,
    notes: 'Early check-in requested',
    primaryGuest: mockGuests[0],
    guests: [mockGuests[0]],
    rooms: [mockRooms[0]],
    payments: [mockPayments[0]],
    isDeleted: false,
    createdAt: '2026-02-10T00:00:00Z',
    updatedAt: '2026-02-10T00:00:00Z',
  },
  {
    id: '2',
    propertyId: '1',
    bookingNumber: 'BK-2026-002',
    checkInDate: '2026-02-18',
    checkOutDate: '2026-02-20',
    status: 'CHECKED_IN',
    totalPrice: 10000,
    advancePayment: 3000,
    notes: 'Honeymoon package',
    primaryGuest: mockGuests[1],
    guests: [mockGuests[1]],
    rooms: [mockRooms[1]],
    payments: [mockPayments[1]],
    isDeleted: false,
    createdAt: '2026-02-15T00:00:00Z',
    updatedAt: '2026-02-18T00:00:00Z',
  },
  {
    id: '3',
    propertyId: '1',
    bookingNumber: 'BK-2026-003',
    checkInDate: '2026-02-25',
    checkOutDate: '2026-02-28',
    status: 'DRAFT',
    totalPrice: 20000,
    advancePayment: 0,
    notes: 'Corporate booking',
    primaryGuest: mockGuests[2],
    guests: [mockGuests[2]],
    rooms: [mockRooms[2]],
    payments: [],
    isDeleted: false,
    createdAt: '2026-02-17T00:00:00Z',
    updatedAt: '2026-02-17T00:00:00Z',
  },
];

// Mock Rate Plans
export const mockRatePlans: RatePlan[] = [
  {
    id: '1',
    propertyId: '1',
    name: 'Standard Rate',
    currency: 'INR',
    status: 'ACTIVE',
    isDeleted: false,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-02-01T00:00:00Z',
  },
  {
    id: '2',
    propertyId: '1',
    name: 'Weekend Special',
    currency: 'INR',
    status: 'ACTIVE',
    isDeleted: false,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-02-01T00:00:00Z',
  },
];

// Mock Rate Rules
export const mockRateRules: RateRule[] = [
  {
    id: '1',
    ratePlanId: '1',
    roomTypeId: '1',
    weekdayPrice: 5000,
    weekendPrice: 6500,
    minStay: 1,
    maxStay: 7,
    priority: 1,
    isDeleted: false,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-02-01T00:00:00Z',
  },
  {
    id: '2',
    ratePlanId: '1',
    roomTypeId: '2',
    weekdayPrice: 10000,
    weekendPrice: 12000,
    minStay: 1,
    maxStay: 7,
    priority: 1,
    isDeleted: false,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-02-01T00:00:00Z',
  },
];

// Mock Pricing Config
export const mockPricingConfig: PricingConfig = {
  id: '1',
  propertyId: '1',
  weekendDays: ['FRIDAY', 'SATURDAY', 'SUNDAY'],
  isDeleted: false,
  createdAt: '2026-01-01T00:00:00Z',
  updatedAt: '2026-02-01T00:00:00Z',
};

// Mock Maintenance Requests
export const mockMaintenanceRequests: MaintenanceRequest[] = [
  {
    id: '1',
    roomId: '4',
    type: 'PLUMBING',
    description: 'Leaking faucet in bathroom',
    priority: 'HIGH',
    status: 'IN_PROGRESS',
    startDate: '2026-02-17',
    endDate: '2026-02-19',
    isDeleted: false,
    createdAt: '2026-02-17T00:00:00Z',
    updatedAt: '2026-02-17T00:00:00Z',
  },
  {
    id: '2',
    roomId: '3',
    type: 'ELECTRICAL',
    description: 'Light fixture replacement',
    priority: 'MEDIUM',
    status: 'PENDING',
    startDate: '2026-02-20',
    isDeleted: false,
    createdAt: '2026-02-16T00:00:00Z',
    updatedAt: '2026-02-16T00:00:00Z',
  },
];

// Mock Login Response
export const mockLoginResponse: LoginResponse = {
  accessToken: 'mock-access-token-12345',
  refreshToken: 'mock-refresh-token-67890',
  user: mockUsers[0],
};

// Helper function to simulate API delay
export const simulateDelay = (ms: number = 500) =>
  new Promise(resolve => setTimeout(resolve, ms));
