/**
 * API service for making HTTP requests
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export interface ApiError {
  message: string;
  status?: number;
}

class ApiClient {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    // Get token - handle both JSON string and plain string
    let token: string | null = null;
    try {
      const tokenData = localStorage.getItem('token');
      if (tokenData) {
        // Try to parse as JSON first (in case it was stored as JSON)
        try {
          const parsed = JSON.parse(tokenData);
          token = typeof parsed === 'string' ? parsed : tokenData;
        } catch {
          // If not JSON, use as is
          token = tokenData;
        }
      }
    } catch (error) {
      console.error('Error reading token from localStorage:', error);
    }

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
      console.log('Sending request with token:', token.substring(0, 20) + '...');
    } else {
      console.warn('No token found in localStorage for protected endpoint:', endpoint);
    }

    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        ...options,
        headers,
      });

      // Handle network errors
      if (!response.ok) {
        let errorMessage = 'An error occurred';
        let errorData;

        try {
          const text = await response.text();
          console.error(`API Error Response (${response.status}):`, text);
          try {
            errorData = JSON.parse(text);
            errorMessage = errorData.message || errorData.error || errorMessage;
          } catch {
            // If not JSON, use the text as error message
            errorMessage = text || response.statusText || `HTTP ${response.status}`;
          }
        } catch {
          // If response is not JSON, use status text
          errorMessage = response.statusText || `HTTP ${response.status}`;
        }

        const error: ApiError = {
          message: errorMessage,
          status: response.status,
        };
        throw error;
      }

      // Handle empty responses
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const data = await response.json();
        return data;
      }

      // Return empty object for non-JSON responses
      return {} as T;
    } catch (error) {
      // Handle network/fetch errors
      if (error instanceof TypeError && error.message === 'Failed to fetch') {
        const apiError: ApiError = {
          message: 'Unable to connect to server. Please check if the backend is running.',
          status: 0,
        };
        throw apiError;
      }
      throw error;
    }
  }

  get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  post<T>(endpoint: string, body?: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(body),
    });
  }

  put<T>(endpoint: string, body?: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: JSON.stringify(body),
    });
  }

  delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }
}

export const api = new ApiClient(API_BASE_URL);

// Auth API Response Types
export interface AuthResponse {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  role: string;
  token: string;
  addresses?: Array<{
    _id: string;
    name: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
    isDefault: boolean;
  }>;
}

export interface UserProfile {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  role: string;
  addresses?: Array<{
    _id: string;
    name: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
    isDefault: boolean;
  }>;
}

// Auth API
export const authAPI = {
  register: (data: {
    name: string;
    email: string;
    password: string;
    phone?: string;
  }): Promise<AuthResponse> => api.post<AuthResponse>('/users/register', data),

  login: (data: { email: string; password: string }): Promise<AuthResponse> =>
    api.post<AuthResponse>('/users/login', data),

  getProfile: (): Promise<UserProfile> => api.get<UserProfile>('/users/profile'),

  updateProfile: (data: {
    name?: string;
    email?: string;
    phone?: string;
    password?: string;
  }): Promise<AuthResponse> => api.put<AuthResponse>('/users/profile', data),

  addAddress: (data: {
    name: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
    isDefault?: boolean;
  }): Promise<Array<{
    _id: string;
    name: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
    isDefault: boolean;
  }>> => api.post('/users/addresses', data),

  updateAddress: (addressId: string, data: {
    name?: string;
    phone?: string;
    address?: string;
    city?: string;
    state?: string;
    pincode?: string;
    isDefault?: boolean;
  }): Promise<Array<{
    _id: string;
    name: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
    isDefault: boolean;
  }>> => api.put(`/users/addresses/${addressId}`, data),

  deleteAddress: (addressId: string): Promise<Array<{
    _id: string;
    name: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
    isDefault: boolean;
  }>> => api.delete(`/users/addresses/${addressId}`),
};

// Order API
export interface OrderItem {
  product: {
    _id: string;
    title: string;
    slug: string;
    images?: string[];
    price: number;
  };
  quantity: number;
  price: number;
  selectedOptions?: {
    size?: string;
    finish?: string;
  };
}

export interface Order {
  _id: string;
  user: string;
  orderItems: OrderItem[];
  shippingAddress: {
    name: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
  };
  paymentMethod: string;
  subtotal: number;
  discount: number;
  shippingPrice: number;
  totalPrice: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  isPaid: boolean;
  paidAt?: string;
  isDelivered: boolean;
  deliveredAt?: string;
  createdAt: string;
  updatedAt: string;
}

// Product API
export interface BackendProduct {
  _id: string;
  slug: string;
  title: string;
  price: number;
  images?: string[];
}

export const productAPI = {
  getProductBySlug: (slug: string): Promise<BackendProduct> =>
    api.get<BackendProduct>(`/products/${slug}`),
  getProducts: (params?: {
    category?: string;
    collection?: string;
    search?: string;
    page?: number;
    limit?: number;
  }): Promise<{
    products: BackendProduct[];
    page: number;
    pages: number;
    total: number;
  }> => {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, String(value));
        }
      });
    }
    return api.get(`/products?${queryParams.toString()}`);
  },
};

export const orderAPI = {
  getMyOrders: (): Promise<Order[]> => api.get<Order[]>('/orders/myorders'),
  getOrderById: (orderId: string): Promise<Order> => api.get<Order>(`/orders/${orderId}`),
  createOrder: (data: {
    orderItems: Array<{
      product: string;
      quantity: number;
      price: number;
      selectedOptions?: {
        size?: string;
        finish?: string;
      };
    }>;
    shippingAddress: {
      name: string;
      phone: string;
      address: string;
      city: string;
      state: string;
      pincode: string;
    };
    paymentMethod: string;
    subtotal: number;
    discount: number;
    shippingPrice: number;
    totalPrice: number;
  }): Promise<Order> => api.post<Order>('/orders', data),
};

