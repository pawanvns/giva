/**
 * API service for making HTTP requests
 */

const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || 'http://localhost:5000/api';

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

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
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
  preferences?: {
    notifications?: {
      email?: boolean;
      sms?: boolean;
      orderUpdates?: boolean;
      promotions?: boolean;
      newsletters?: boolean;
    };
    privacy?: {
      profileVisibility?: 'public' | 'private';
      showEmail?: boolean;
      showPhone?: boolean;
      dataSharing?: boolean;
    };
  };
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
    currentPassword?: string;
    preferences?: {
      notifications?: {
        email?: boolean;
        sms?: boolean;
        orderUpdates?: boolean;
        promotions?: boolean;
        newsletters?: boolean;
      };
      privacy?: {
        profileVisibility?: 'public' | 'private';
        showEmail?: boolean;
        showPhone?: boolean;
        dataSharing?: boolean;
      };
    };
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
  getProductById: (id: string): Promise<BackendProduct> =>
    api.get<BackendProduct>(`/admin/products/${id}`),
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

// Review API
export interface Review {
  _id: string;
  product: string;
  user: {
    _id: string;
    name: string;
    email: string;
  };
  rating: number;
  title?: string;
  comment: string;
  verifiedPurchase: boolean;
  helpful: number;
  images?: string[];
  createdAt: string;
  updatedAt: string;
}

export const reviewAPI = {
  getProductReviews: (
    productId: string,
    params?: {
      page?: number;
      limit?: number;
      sort?: 'newest' | 'oldest' | 'helpful' | 'ratingHigh' | 'ratingLow';
    }
  ): Promise<{
    reviews: Review[];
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
    return api.get(`/reviews/product/${productId}?${queryParams.toString()}`);
  },
  createReview: (data: {
    productId: string;
    rating: number;
    title?: string;
    comment: string;
    images?: string[];
  }): Promise<Review> => api.post('/reviews', data),
  updateReview: (
    reviewId: string,
    data: {
      rating?: number;
      title?: string;
      comment?: string;
      images?: string[];
    }
  ): Promise<Review> => api.put(`/reviews/${reviewId}`, data),
  deleteReview: (reviewId: string): Promise<{ message: string }> =>
    api.delete(`/reviews/${reviewId}`),
  markHelpful: (reviewId: string): Promise<{ helpful: number }> =>
    api.post(`/reviews/${reviewId}/helpful`),
};

// Newsletter API
export const newsletterAPI = {
  subscribe: (email: string): Promise<{ message: string; email: string }> =>
    api.post('/newsletter/subscribe', { email }),
  unsubscribe: (email: string): Promise<{ message: string; email: string }> =>
    api.post('/newsletter/unsubscribe', { email }),
};

// Admin API
export interface DashboardStats {
  stats: {
    totalOrders: number;
    totalProducts: number;
    totalUsers: number;
    totalRevenue: number;
    recentOrders: number;
  };
  ordersByStatus: Record<string, number>;
  topProducts: Array<{
    productId: string;
    productTitle: string;
    productSlug: string;
    totalSold: number;
    totalRevenue: number;
  }>;
  recentOrdersList: Order[];
}

export interface AdminUser {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export const adminAPI = {
  getDashboardStats: (): Promise<DashboardStats> => api.get<DashboardStats>('/admin/stats'),
  getAllOrders: (params?: {
    status?: string;
    page?: number;
    limit?: number;
  }): Promise<{
    orders: Order[];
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
    return api.get(`/admin/orders?${queryParams.toString()}`);
  },
  updateOrderStatus: (orderId: string, data: {
    status?: string;
    isPaid?: boolean;
    isDelivered?: boolean;
  }): Promise<Order> => api.put<Order>(`/admin/orders/${orderId}`, data),
  getAllUsers: (params?: {
    page?: number;
    limit?: number;
    role?: string;
  }): Promise<{
    users: AdminUser[];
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
    return api.get(`/admin/users?${queryParams.toString()}`);
  },
  updateUser: (userId: string, data: { role?: string }): Promise<AdminUser> =>
    api.put<AdminUser>(`/admin/users/${userId}`, data),
  deleteUser: (userId: string): Promise<{ message: string }> =>
    api.delete(`/admin/users/${userId}`),
  getAllProducts: (params?: {
    page?: number;
    limit?: number;
    category?: string;
    search?: string;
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
    return api.get(`/admin/products?${queryParams.toString()}`);
  },
  getProductById: (id: string): Promise<BackendProduct> =>
    api.get<BackendProduct>(`/admin/products/${id}`),
  createProduct: (data: any): Promise<BackendProduct> => api.post<BackendProduct>('/admin/products', data),
  updateProduct: (productId: string, data: any): Promise<BackendProduct> =>
    api.put<BackendProduct>(`/admin/products/${productId}`, data),
  deleteProduct: (productId: string): Promise<{ message: string }> =>
    api.delete(`/admin/products/${productId}`),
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

