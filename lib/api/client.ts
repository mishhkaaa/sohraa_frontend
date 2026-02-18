import { ApiResponse } from './types';
import {
  mockUsers,
  mockRoles,
  mockPermissions,
  mockProperties,
  mockRoomTypes,
  mockRooms,
  mockBlocks,
  mockGuests,
  mockBookings,
  mockPayments,
  mockRatePlans,
  mockRateRules,
  mockPricingConfig,
  mockMaintenanceRequests,
  mockLoginResponse,
  simulateDelay,
} from './mock-data';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080';
const API_TIMEOUT = parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '30000');

// Toggle this to switch between mock and real API
const USE_MOCK_DATA = true;

class ApiError extends Error {
  constructor(
    public statusCode: number,
    public apiMessage: string,
    public data?: any
  ) {
    super(apiMessage);
    this.name = 'ApiError';
  }
}

async function handleResponse<T>(response: Response): Promise<T> {
  const contentType = response.headers.get('content-type');
  let data: any;

  if (contentType?.includes('application/json')) {
    data = await response.json();
  } else {
    data = await response.text();
  }

  if (!response.ok) {
    throw new ApiError(
      response.status,
      data?.message || 'An error occurred',
      data
    );
  }

  // If it's wrapped in ApiResponse envelope
  if (data && typeof data === 'object' && 'success' in data) {
    return data.data || data;
  }

  return data;
}

// Mock API Handler
async function handleMockRequest<T>(path: string, method: string, body?: any): Promise<T> {
  await simulateDelay(300); // Simulate network delay

  console.log(`[MOCK API] ${method} ${path}`, body ? { body } : '');

  // Auth endpoints
  if (path === '/auth/login' && method === 'POST') {
    return mockLoginResponse as T;
  }
  if (path === '/auth/logout' && method === 'POST') {
    return undefined as T;
  }
  if (path === '/auth/refresh-token' && method === 'POST') {
    return mockLoginResponse as T;
  }
  if (path === '/auth/me' && method === 'POST') {
    return mockUsers[0] as T;
  }

  // Users endpoints
  if (path === '/users' && method === 'GET') {
    return mockUsers as T;
  }
  if (path.match(/^\/users\/\w+$/) && method === 'GET') {
    const id = path.split('/')[2];
    return mockUsers.find(u => u.id === id) as T;
  }
  if (path === '/users' && method === 'POST') {
    return { ...body, id: String(mockUsers.length + 1) } as T;
  }
  if (path.match(/^\/users\/\w+$/) && method === 'PUT') {
    const id = path.split('/')[2];
    const user = mockUsers.find(u => u.id === id);
    return { ...user, ...body } as T;
  }

  // Roles endpoints
  if (path === '/roles' && method === 'GET') {
    return mockRoles as T;
  }
  if (path.match(/^\/roles\/\w+$/) && method === 'GET') {
    const id = path.split('/')[2];
    return mockRoles.find(r => r.id === id) as T;
  }
  if (path === '/roles' && method === 'POST') {
    return { ...body, id: String(mockRoles.length + 1) } as T;
  }
  if (path === '/permissions' && method === 'GET') {
    return mockPermissions as T;
  }

  // Properties endpoints
  if (path === '/properties' && method === 'GET') {
    return mockProperties as T;
  }
  if (path.match(/^\/properties\/\w+$/) && method === 'GET') {
    const id = path.split('/')[2];
    return mockProperties.find(p => p.id === id) as T;
  }
  if (path === '/properties' && method === 'POST') {
    return { ...body, id: String(mockProperties.length + 1), isDeleted: false } as T;
  }
  if (path.match(/^\/properties\/\w+$/) && method === 'PUT') {
    const id = path.split('/')[2];
    const property = mockProperties.find(p => p.id === id);
    return { ...property, ...body } as T;
  }

  // Room Types endpoints
  if (path.match(/^\/properties\/\w+\/room-types$/) && method === 'GET') {
    const propertyId = path.split('/')[2];
    return mockRoomTypes.filter(rt => rt.propertyId === propertyId) as T;
  }
  if (path.match(/^\/properties\/\w+\/room-types\/\w+$/) && method === 'GET') {
    const id = path.split('/')[4];
    return mockRoomTypes.find(rt => rt.id === id) as T;
  }
  if (path.match(/^\/properties\/\w+\/room-types$/) && method === 'POST') {
    return { ...body, id: String(mockRoomTypes.length + 1), isDeleted: false } as T;
  }

  // Rooms endpoints
  if (path.match(/^\/properties\/\w+\/rooms$/) && method === 'GET') {
    const propertyId = path.split('/')[2];
    return mockRooms.filter(r => r.propertyId === propertyId) as T;
  }
  if (path.match(/^\/properties\/\w+\/rooms\/\w+$/) && method === 'GET') {
    const id = path.split('/')[4];
    return mockRooms.find(r => r.id === id) as T;
  }
  if (path.match(/^\/properties\/\w+\/rooms$/) && method === 'POST') {
    return { ...body, id: String(mockRooms.length + 1), status: 'AVAILABLE', isDeleted: false } as T;
  }
  if (path.match(/^\/properties\/\w+\/rooms\/\w+$/) && method === 'PUT') {
    const id = path.split('/')[4];
    const room = mockRooms.find(r => r.id === id);
    return { ...room, ...body } as T;
  }

  // Blocks endpoints
  if (path.match(/^\/properties\/\w+\/blocks$/) && method === 'GET') {
    const propertyId = path.split('/')[2];
    return mockBlocks.filter(b => b.propertyId === propertyId) as T;
  }
  if (path.match(/^\/properties\/\w+\/blocks\/\w+$/) && method === 'GET') {
    const id = path.split('/')[4];
    return mockBlocks.find(b => b.id === id) as T;
  }

  // Guests endpoints
  if (path === '/guests' || path.match(/^\/guests\?/) && method === 'GET') {
    return mockGuests as T;
  }
  if (path.match(/^\/guests\/\w+$/) && method === 'GET') {
    const id = path.split('/')[2];
    return mockGuests.find(g => g.id === id) as T;
  }
  if (path === '/guests' && method === 'POST') {
    return { ...body, id: String(mockGuests.length + 1), isDeleted: false } as T;
  }
  if (path.match(/^\/guests\/\w+$/) && method === 'PUT') {
    const id = path.split('/')[2];
    const guest = mockGuests.find(g => g.id === id);
    return { ...guest, ...body } as T;
  }
  if (path.match(/^\/guests\/\w+\/bookings$/) && method === 'GET') {
    const guestId = path.split('/')[2];
    return mockBookings.filter(b => b.primaryGuest?.id === guestId) as T;
  }

  // Bookings endpoints
  if (path === '/bookings' || path.match(/^\/bookings\?/) && method === 'GET') {
    return mockBookings as T;
  }
  if (path.match(/^\/bookings\/\w+$/) && method === 'GET') {
    const id = path.split('/')[2];
    return mockBookings.find(b => b.id === id) as T;
  }
  if (path === '/bookings' && method === 'POST') {
    return { 
      ...body, 
      id: String(mockBookings.length + 1), 
      bookingNumber: `BK-2026-${String(mockBookings.length + 1).padStart(3, '0')}`,
      status: 'DRAFT',
      isDeleted: false 
    } as T;
  }
  if (path.match(/^\/bookings\/\w+$/) && method === 'PUT') {
    const id = path.split('/')[2];
    const booking = mockBookings.find(b => b.id === id);
    return { ...booking, ...body } as T;
  }
  if (path.match(/^\/bookings\/\w+\/(confirm|check-in|check-out|cancel)$/) && method === 'PUT') {
    const id = path.split('/')[2];
    const action = path.split('/')[3];
    const booking = mockBookings.find(b => b.id === id);
    const statusMap: any = {
      'confirm': 'CONFIRMED',
      'check-in': 'CHECKED_IN',
      'check-out': 'CHECKED_OUT',
      'cancel': 'CANCELLED',
    };
    return { ...booking, status: statusMap[action] } as T;
  }

  // Payments endpoints
  if (path === '/payments' || path.match(/^\/payments\?/) && method === 'GET') {
    return mockPayments as T;
  }
  if (path.match(/^\/payments\/\w+$/) && method === 'GET') {
    const id = path.split('/')[2];
    return mockPayments.find(p => p.id === id) as T;
  }
  if (path === '/payments' && method === 'POST') {
    return { ...body, id: String(mockPayments.length + 1), status: 'PAID', isDeleted: false } as T;
  }
  if (path.match(/^\/bookings\/\w+\/payments$/) && method === 'GET') {
    const bookingId = path.split('/')[2];
    return mockPayments.filter(p => p.bookingId === bookingId) as T;
  }

  // Rate Plans endpoints
  if (path.match(/^\/properties\/\w+\/rate-plans$/) && method === 'GET') {
    const propertyId = path.split('/')[2];
    return mockRatePlans.filter(rp => rp.propertyId === propertyId) as T;
  }
  if (path.match(/^\/properties\/\w+\/rate-plans\/\w+$/) && method === 'GET') {
    const id = path.split('/')[4];
    return mockRatePlans.find(rp => rp.id === id) as T;
  }
  if (path.match(/^\/properties\/\w+\/rate-plans$/) && method === 'POST') {
    return { ...body, id: String(mockRatePlans.length + 1), status: 'ACTIVE', isDeleted: false } as T;
  }

  // Rate Rules endpoints
  if (path.match(/^\/properties\/\w+\/rate-plans\/\w+\/rate-rules$/) && method === 'GET') {
    const ratePlanId = path.split('/')[4];
    return mockRateRules.filter(rr => rr.ratePlanId === ratePlanId) as T;
  }
  if (path.match(/^\/properties\/\w+\/rate-plans\/\w+\/rate-rules$/) && method === 'POST') {
    return { ...body, id: String(mockRateRules.length + 1), isDeleted: false } as T;
  }

  // Pricing Config endpoints
  if (path.match(/^\/properties\/\w+\/pricing-config$/) && method === 'GET') {
    return mockPricingConfig as T;
  }
  if (path.match(/^\/properties\/\w+\/pricing-config$/) && method === 'PUT') {
    return { ...mockPricingConfig, ...body } as T;
  }

  // Maintenance endpoints
  if (path.match(/^\/properties\/\w+\/maintenance$/) && method === 'GET') {
    return mockMaintenanceRequests as T;
  }
  if (path.match(/^\/properties\/\w+\/maintenance$/) && method === 'POST') {
    return { ...body, id: String(mockMaintenanceRequests.length + 1), status: 'PENDING', isDeleted: false } as T;
  }

  // Availability endpoint
  if (path.match(/^\/properties\/\w+\/availability\?/) && method === 'GET') {
    const propertyId = path.split('/')[2];
    return {
      propertyId,
      startDate: '2026-02-18',
      endDate: '2026-02-28',
      rooms: mockRooms
        .filter(r => r.propertyId === propertyId)
        .map(room => ({
          roomId: room.id,
          roomNumber: room.roomNumber,
          availableDates: ['2026-02-18', '2026-02-19', '2026-02-20'],
          bookedDates: ['2026-02-21', '2026-02-22'],
          maintenanceDates: ['2026-02-23'],
        })),
    } as T;
  }

  // Default response for unhandled endpoints
  console.warn(`[MOCK API] Unhandled endpoint: ${method} ${path}`);
  return {} as T;
}

export async function apiCall<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  // Use mock data if enabled
  if (USE_MOCK_DATA) {
    try {
      const method = options.method || 'GET';
      const body = options.body ? JSON.parse(options.body as string) : undefined;
      return await handleMockRequest<T>(path, method, body);
    } catch (error) {
      console.error('[MOCK API] Error:', error);
      throw new ApiError(500, 'Mock API error');
    }
  }

  // Original API call logic
  const url = `${API_BASE_URL}${path}`;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
      credentials: 'include', // Include cookies (JWT tokens)
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    clearTimeout(timeoutId);
    return await handleResponse<T>(response);
  } catch (error) {
    clearTimeout(timeoutId);

    if (error instanceof ApiError) {
      throw error;
    }

    if (error instanceof TypeError && error.message.includes('Failed to fetch')) {
      throw new ApiError(0, 'Network error: Unable to connect to the server');
    }

    throw error;
  }
}

export async function get<T>(path: string, options: RequestInit = {}): Promise<T> {
  return apiCall<T>(path, {
    ...options,
    method: 'GET',
  });
}

export async function post<T>(path: string, body?: any, options: RequestInit = {}): Promise<T> {
  return apiCall<T>(path, {
    ...options,
    method: 'POST',
    body: body ? JSON.stringify(body) : undefined,
  });
}

export async function put<T>(path: string, body?: any, options: RequestInit = {}): Promise<T> {
  return apiCall<T>(path, {
    ...options,
    method: 'PUT',
    body: body ? JSON.stringify(body) : undefined,
  });
}

export async function patch<T>(
  path: string,
  body?: any,
  options: RequestInit = {}
): Promise<T> {
  return apiCall<T>(path, {
    ...options,
    method: 'PATCH',
    body: body ? JSON.stringify(body) : undefined,
  });
}

export async function del<T>(path: string, options: RequestInit = {}): Promise<T> {
  return apiCall<T>(path, {
    ...options,
    method: 'DELETE',
  });
}

export { ApiError };
