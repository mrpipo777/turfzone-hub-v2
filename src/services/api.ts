/**
 * API Service Layer
 * 
 * This file abstracts all API calls to make it easy to switch from mock data
 * to Django REST API endpoints. Simply update the BASE_URL and implement
 * the actual fetch calls.
 * 
 * Django API Integration Guide:
 * 1. Set USE_DJANGO_API to true
 * 2. Update BASE_URL to your Django server URL
 * 3. Each function maps to a Django REST endpoint
 */

import { Venue, TimeSlot } from '@/context/BookingContext';
import { Product } from '@/context/CartContext';
import { venues, sports, products, categories, brands, generateTimeSlots } from '@/data/mockData';

// ============= CONFIGURATION =============
// Toggle this to switch between mock data and Django API
const USE_DJANGO_API = false;

// Django API base URL - update this when deploying
const BASE_URL = import.meta.env.VITE_DJANGO_API_URL || 'http://localhost:8000/api';

// ============= TYPES =============
export interface BookingRequest {
  venue_id: string;
  venue_name: string;
  sport: string;
  date: string; // YYYY-MM-DD format
  start_time: string;
  end_time: string;
  total_price: number;
  payment_method: 'online' | 'onsite';
  user_id?: string;
  user_email?: string;
  user_name?: string;
}

export interface BookingResponse {
  id: string;
  status: 'pending' | 'approved' | 'denied' | 'cancelled';
  created_at: string;
  message?: string;
}

export interface OrderRequest {
  items: Array<{
    product_id: string;
    product_name: string;
    quantity: number;
    price: number;
    size?: string;
    color?: string;
  }>;
  shipping: {
    full_name: string;
    phone: string;
    address: string;
    city: string;
    postal_code: string;
    notes?: string;
  };
  payment_method: string;
  total: number;
  user_id?: string;
}

export interface OrderResponse {
  id: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  created_at: string;
}

// ============= HELPER FUNCTIONS =============
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'API Error' }));
    throw new Error(error.message || `HTTP ${response.status}`);
  }

  return response.json();
}

// ============= VENUE API =============
/**
 * Django endpoint: GET /api/venues/
 */
export async function fetchVenues(): Promise<Venue[]> {
  if (!USE_DJANGO_API) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return venues;
  }
  
  return apiRequest<Venue[]>('/venues/');
}

/**
 * Django endpoint: GET /api/venues/:id/
 */
export async function fetchVenueById(id: string): Promise<Venue | undefined> {
  if (!USE_DJANGO_API) {
    await new Promise(resolve => setTimeout(resolve, 200));
    return venues.find(v => v.id === id);
  }
  
  return apiRequest<Venue>(`/venues/${id}/`);
}

/**
 * Django endpoint: GET /api/venues/:venueId/slots/?date=YYYY-MM-DD
 */
export async function fetchTimeSlots(venueId: string, date: Date): Promise<TimeSlot[]> {
  if (!USE_DJANGO_API) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return generateTimeSlots(date);
  }
  
  const dateStr = date.toISOString().split('T')[0];
  return apiRequest<TimeSlot[]>(`/venues/${venueId}/slots/?date=${dateStr}`);
}

// ============= BOOKING API =============
/**
 * Django endpoint: POST /api/bookings/
 * Admin can approve/deny via Django Admin panel
 */
export async function createBooking(booking: BookingRequest): Promise<BookingResponse> {
  if (!USE_DJANGO_API) {
    // Mock response - booking starts as "pending" for admin approval
    await new Promise(resolve => setTimeout(resolve, 500));
    return {
      id: `BK-${Date.now()}`,
      status: 'pending',
      created_at: new Date().toISOString(),
      message: 'Your booking is pending admin approval'
    };
  }
  
  return apiRequest<BookingResponse>('/bookings/', {
    method: 'POST',
    body: JSON.stringify(booking),
  });
}

/**
 * Django endpoint: GET /api/bookings/?user_id=xxx
 */
export async function fetchUserBookings(userId: string): Promise<BookingResponse[]> {
  if (!USE_DJANGO_API) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [];
  }
  
  return apiRequest<BookingResponse[]>(`/bookings/?user_id=${userId}`);
}

/**
 * Django endpoint: PATCH /api/bookings/:id/cancel/
 */
export async function cancelBooking(bookingId: string): Promise<{ success: boolean }> {
  if (!USE_DJANGO_API) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return { success: true };
  }
  
  return apiRequest<{ success: boolean }>(`/bookings/${bookingId}/cancel/`, {
    method: 'PATCH',
  });
}

// ============= PRODUCT API =============
/**
 * Django endpoint: GET /api/products/
 */
export async function fetchProducts(): Promise<Product[]> {
  if (!USE_DJANGO_API) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return products;
  }
  
  return apiRequest<Product[]>('/products/');
}

/**
 * Django endpoint: GET /api/products/:id/
 */
export async function fetchProductById(id: string): Promise<Product | undefined> {
  if (!USE_DJANGO_API) {
    await new Promise(resolve => setTimeout(resolve, 200));
    return products.find(p => p.id === id);
  }
  
  return apiRequest<Product>(`/products/${id}/`);
}

// ============= ORDER API =============
/**
 * Django endpoint: POST /api/orders/
 */
export async function createOrder(order: OrderRequest): Promise<OrderResponse> {
  if (!USE_DJANGO_API) {
    await new Promise(resolve => setTimeout(resolve, 500));
    return {
      id: `ORD-${Date.now()}`,
      status: 'pending',
      created_at: new Date().toISOString(),
    };
  }
  
  return apiRequest<OrderResponse>('/orders/', {
    method: 'POST',
    body: JSON.stringify(order),
  });
}

/**
 * Django endpoint: GET /api/orders/?user_id=xxx
 */
export async function fetchUserOrders(userId: string): Promise<OrderResponse[]> {
  if (!USE_DJANGO_API) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [];
  }
  
  return apiRequest<OrderResponse[]>(`/orders/?user_id=${userId}`);
}

// ============= STATIC DATA =============
export function getSports() {
  return sports;
}

export function getCategories() {
  return categories;
}

export function getBrands() {
  return brands;
}

// Export for direct access when needed
export { venues, products };
