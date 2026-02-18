# HMS - Hotel Management System

A professional, full-featured Hotel Management System frontend built with Next.js, TypeScript, React, and Tailwind CSS.

## Features

### Authentication & Authorization
- JWT-based authentication with HTTP-only cookies
- Role-based access control with granular permissions
- Protected routes with automatic redirect to login
- Session management and token refresh

### Property Management
- Create and manage multiple properties
- Configure check-in/check-out times
- Set tax rates and currency
- Manage property contact information

### Room & Inventory Management
- Create and manage room types with amenities
- Track room status (available, occupied, maintenance, out of service)
- Create property blocks
- Monitor room availability

### Booking System
- Multi-step booking creation wizard
- Search and filter bookings
- Track booking status through lifecycle
- Support for multiple guests per booking
- Check-in and check-out management

### Guest Management
- Create and manage guest profiles
- Guest information and contact details
- Booking history tracking
- Document verification support

### Payment Processing
- Record payments with multiple methods (Cash, UPI, Card, Bank Transfer, Cheque, Crypto)
- Track payment status (Pending, Partial, Paid)
- Payment history and reconciliation

### Pricing Management
- Create multiple rate plans
- Set pricing rules by room type and date
- Weekday/weekend pricing differentiation
- Seasonal and promotional pricing support

### User & Role Management
- Create and manage system users
- Define custom roles with granular permissions
- Assign permissions (Property, Room, Booking, Guest, Payment, Pricing, User management)
- Permission access levels (Disabled, Read, Write)

## Tech Stack

- **Frontend Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **API Client**: Fetch API with custom wrapper
- **State Management**: React Context + custom hooks
- **Form Handling**: React Hook Form
- **Icons**: Lucide React

## Project Structure

```
app/
├── dashboard/              # Dashboard with KPIs and quick actions
├── properties/            # Property management
├── rooms/                 # Room and inventory management
├── bookings/              # Booking system
├── guests/                # Guest management
├── payments/              # Payment tracking
├── pricing/               # Pricing configuration
└── admin/                 # User and role management

components/
├── layout/                # Layout components (sidebar, header)
├── auth/                  # Authentication components
├── ui/                    # Reusable UI components
└── protected-route.tsx    # Protected route wrapper

lib/
├── api/
│   ├── client.ts         # API client with error handling
│   ├── types.ts          # TypeScript types for all entities
│   └── services/         # API service layer
├── auth/
│   └── context.tsx       # Auth context and hooks
├── hooks/                # Custom React hooks
└── utils/                # Utility functions
```

## Environment Variables

Create a `.env.local` file with the following variables:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
NEXT_PUBLIC_API_TIMEOUT=30000
```

## API Integration

The frontend connects to a Spring Boot backend API. All API calls are strongly typed using TypeScript interfaces. The API response format follows a standard envelope:

```typescript
{
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
}
```

## Authentication Flow

1. User logs in with email and password
2. Backend returns JWT tokens (accessToken, refreshToken)
3. Tokens are stored in HTTP-only cookies
4. Subsequent requests include the token via cookie
5. On token expiration, refresh token is used to get new tokens
6. Failed authentication redirects to login

## Error Handling

- API errors are caught and displayed with user-friendly messages
- Network errors trigger retry logic
- Form validation provides field-level feedback
- Global error alerts for critical failures

## Loading States

- Skeleton loaders for list and table views
- Disabled buttons during form submission
- Loading indicators for async operations
- Optimistic UI updates where applicable

## Hooks & Utilities

### Custom Hooks
- `useAuth()` - Authentication context
- `useApi()` - Data fetching with loading/error states
- `useMutation()` - Data mutations
- `usePagination()` - Pagination logic
- `useDebounce()` - Debounce values for search
- `usePermission()` - Permission checking

### Utilities
- `formatDate()`, `formatDateTime()`, `formatTime()` - Date formatting
- `formatCurrency()` - Currency formatting
- `formatStatus()` - Status text formatting
- `validateEmail()`, `validatePhone()` - Input validation
- `getDaysDifference()` - Date calculations

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   # or
   pnpm install
   ```

2. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```

3. Run the development server:
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

4. Open http://localhost:3000 in your browser

## Demo Credentials

Login with the following credentials:

- **Email**: admin@example.com
- **Password**: password

## API Endpoints

The application integrates with the following API endpoints:

- `POST /auth/login` - User login
- `POST /auth/logout` - User logout
- `GET /properties` - List properties
- `GET /properties/:id` - Get property details
- `GET /properties/:id/rooms` - List rooms
- `GET /bookings` - List bookings
- `POST /bookings` - Create booking
- `GET /guests` - List guests
- `POST /payments` - Record payment
- `GET /rate-plans` - List rate plans
- `GET /users` - List users
- `GET /roles` - List roles

See the full API documentation in the `api-documentation.md` file.

## Development

- Components are organized by feature in the `components/` directory
- Hooks are stored in `lib/hooks/` for reusability
- Utilities are organized by function in `lib/utils/`
- API services are in `lib/api/services/`
- TypeScript types are centralized in `lib/api/types.ts`

## Best Practices

- Use TypeScript strictly for type safety
- Leverage custom hooks for common patterns
- Keep components focused and reusable
- Use the auth context for user information
- Handle errors gracefully with user-friendly messages
- Optimize API calls with debouncing and pagination
- Follow the shadcn/ui component patterns

## Security Considerations

- JWT tokens are stored in HTTP-only cookies
- CSRF protection via same-site cookie policy
- Input validation and sanitization
- Role-based access control enforced
- Protected routes with authentication checks
- Secure API client with error handling

## License

All rights reserved © 2024 Sohraa HMS

## Support

For issues and support, please contact the development team or open an issue in the project repository.
