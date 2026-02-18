// API Request/Response Types

// Standard API Response Envelope
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  timestamp: string;
  statusCode?: number;
}

// Pagination
export interface PaginatedResponse<T> {
  items: T[];
  totalPages: number;
  totalElements: number;
  currentPage: number;
  pageSize: number;
}

// Auth
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  permissions: Permission[];
  isActive: boolean;
  lastLogin?: string;
}

// Role and Permission
export interface Role {
  id: string;
  name: string;
  permissions: Permission[];
}

export interface Permission {
  id: string;
  type: string;
  accessLevel: 'DISABLED' | 'READ' | 'WRITE';
}

// Property
export interface Property {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phoneNumber: string;
  email: string;
  status: 'ACTIVE' | 'INACTIVE';
  checkinTime: string;
  checkoutTime: string;
  currency: string;
  taxPercentage: number;
  description?: string;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePropertyRequest {
  name: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phoneNumber: string;
  email: string;
  checkinTime: string;
  checkoutTime: string;
  currency: string;
  taxPercentage: number;
  description?: string;
}

// Room Type
export interface RoomType {
  id: string;
  propertyId: string;
  name: string;
  description?: string;
  basePrice: number;
  maxOccupancy: number;
  amenities: string[];
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateRoomTypeRequest {
  propertyId: string;
  name: string;
  description?: string;
  basePrice: number;
  maxOccupancy: number;
  amenities: string[];
}

// Room
export interface Room {
  id: string;
  propertyId: string;
  roomTypeId: string;
  roomNumber: string;
  floor: number;
  status: 'AVAILABLE' | 'OCCUPIED' | 'MAINTENANCE' | 'OUT_OF_SERVICE';
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  roomType?: RoomType;
}

export interface CreateRoomRequest {
  propertyId: string;
  roomTypeId: string;
  roomNumber: string;
  floor: number;
}

// Block
export interface Block {
  id: string;
  propertyId: string;
  blockName: string;
  description?: string;
  totalRooms: number;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateBlockRequest {
  propertyId: string;
  blockName: string;
  description?: string;
  totalRooms: number;
}

// Guest
export interface Guest {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  documentType?: string;
  documentNumber?: string;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateGuestRequest {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  documentType?: string;
  documentNumber?: string;
}

// Booking
export interface Booking {
  id: string;
  propertyId: string;
  bookingNumber: string;
  checkInDate: string;
  checkOutDate: string;
  status: 'DRAFT' | 'CONFIRMED' | 'CHECKED_IN' | 'CHECKED_OUT' | 'CANCELLED';
  totalPrice: number;
  advancePayment: number;
  notes?: string;
  primaryGuest?: Guest;
  guests: Guest[];
  rooms: Room[];
  payments: Payment[];
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateBookingRequest {
  propertyId: string;
  checkInDate: string;
  checkOutDate: string;
  rooms: string[]; // Room IDs
  primaryGuestId: string;
  guestIds: string[];
  totalPrice?: number;
  advancePayment?: number;
  notes?: string;
}

export interface UpdateBookingRequest {
  checkInDate?: string;
  checkOutDate?: string;
  rooms?: string[];
  primaryGuestId?: string;
  guestIds?: string[];
  totalPrice?: number;
  advancePayment?: number;
  notes?: string;
  status?: string;
}

// Payment
export interface Payment {
  id: string;
  bookingId: string;
  amount: number;
  method: 'CASH' | 'UPI' | 'CARD' | 'BANK_TRANSFER' | 'CHEQUE' | 'CRYPTO';
  status: 'PENDING' | 'PARTIAL' | 'PAID';
  transactionId?: string;
  notes?: string;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePaymentRequest {
  bookingId: string;
  amount: number;
  method: 'CASH' | 'UPI' | 'CARD' | 'BANK_TRANSFER' | 'CHEQUE' | 'CRYPTO';
  transactionId?: string;
  notes?: string;
}

// Rate Plan
export interface RatePlan {
  id: string;
  propertyId: string;
  name: string;
  currency: string;
  status: string;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  rateRules?: RateRule[];
}

export interface CreateRatePlanRequest {
  propertyId: string;
  name: string;
  currency: string;
}

// Rate Rule
export interface RateRule {
  id: string;
  ratePlanId: string;
  roomTypeId: string;
  weekdayPrice: number;
  weekendPrice: number;
  minStay?: number;
  maxStay?: number;
  priority: number;
  startDate?: string;
  endDate?: string;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateRateRuleRequest {
  ratePlanId: string;
  roomTypeId: string;
  weekdayPrice: number;
  weekendPrice: number;
  minStay?: number;
  maxStay?: number;
  priority: number;
  startDate?: string;
  endDate?: string;
}

// Pricing Config
export interface PricingConfig {
  id: string;
  propertyId: string;
  weekendDays: string[]; // Day names (FRIDAY, SATURDAY, etc.)
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UpdatePricingConfigRequest {
  weekendDays: string[];
}

// Maintenance
export interface MaintenanceRequest {
  id: string;
  roomId: string;
  type: string;
  description?: string;
  priority: string;
  status: string;
  startDate: string;
  endDate?: string;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateMaintenanceRequest {
  roomId: string;
  type: string;
  description?: string;
  priority: string;
  startDate: string;
  endDate?: string;
}

// Availability
export interface AvailabilityResponse {
  propertyId: string;
  startDate: string;
  endDate: string;
  rooms: RoomAvailability[];
}

export interface RoomAvailability {
  roomId: string;
  roomNumber: string;
  availableDates: string[];
  bookedDates: string[];
  maintenanceDates: string[];
}
