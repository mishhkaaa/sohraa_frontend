# Mock API Guide

## Overview

The project is now configured to use **mock data** instead of making actual API calls. This allows you to view and test the frontend without needing a backend server running.

## Current Status

✅ Mock data is **ENABLED** by default
- All API calls will return mock data
- No backend server needed
- Console logs will show `[MOCK API]` prefix for all API calls

## How to Toggle Between Mock and Real API

### Option 1: Change the Code (Recommended)

Edit `lib/api/client.ts` and change the `USE_MOCK_DATA` constant:

```typescript
// Use mock data (no backend needed)
const USE_MOCK_DATA = true;

// Use real API (backend required)
const USE_MOCK_DATA = false;
```

### Option 2: Environment Variable (Future Enhancement)

You can also set up an environment variable in `.env.local`:

```env
NEXT_PUBLIC_USE_MOCK_API=true
```

Then update `lib/api/client.ts` to read from the environment variable.

## Mock Data Available

The following mock data is available in `lib/api/mock-data.ts`:

### Users & Authentication
- ✅ 3 mock users (Admin, Manager, Staff)
- ✅ Login/Logout
- ✅ User permissions
- ✅ Roles and permissions

### Properties & Rooms
- ✅ 2 mock properties (Grand Hotel Downtown, Beach Resort Goa)
- ✅ 3 room types (Deluxe Room, Executive Suite, Ocean View Room)
- ✅ 4 rooms with different statuses
- ✅ 2 blocks

### Guests & Bookings
- ✅ 3 mock guests
- ✅ 3 bookings with different statuses (Confirmed, Checked In, Draft)
- ✅ Booking payments

### Pricing
- ✅ Rate plans
- ✅ Rate rules
- ✅ Pricing configuration

### Maintenance
- ✅ 2 maintenance requests

## Test Credentials

Use any email/password combination for login. The mock API will always return the Admin user:

```
Email: admin@sohraa.com
Password: (any password)
```

## Features Working with Mock Data

All CRUD operations are simulated:
- ✅ GET requests return mock data
- ✅ POST requests return the created object with a new ID
- ✅ PUT requests return the updated object
- ✅ DELETE requests succeed silently
- ✅ Search and filter operations work on mock data

## Customizing Mock Data

To add or modify mock data:

1. Open `lib/api/mock-data.ts`
2. Edit the mock arrays (e.g., `mockBookings`, `mockProperties`)
3. Save the file
4. Refresh your browser

## Console Debugging

All mock API calls are logged to the browser console with the format:

```
[MOCK API] GET /bookings
[MOCK API] POST /properties { body: {...} }
```

This helps you see what API calls your components are making.

## Switching to Real API

When you're ready to connect to the real backend:

1. Set `USE_MOCK_DATA = false` in `lib/api/client.ts`
2. Configure `NEXT_PUBLIC_API_BASE_URL` in `.env.local`:
   ```env
   NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
   ```
3. Start your backend server
4. Refresh the application

## Notes

- Mock data simulates a 300ms network delay for realism
- All mock operations log warnings for unhandled endpoints
- Mock data persists only in memory (resets on page refresh)
- For production, always set `USE_MOCK_DATA = false`

## Roadmap

Future enhancements:
- [ ] Persistent mock data using localStorage
- [ ] Configurable delay times
- [ ] Mock error scenarios for testing
- [ ] Faker.js integration for dynamic data generation
