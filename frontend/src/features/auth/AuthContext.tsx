import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authAPI, ApiError } from '@/lib/api';
import { storage } from '@/lib/storage';

export interface User {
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

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, phone?: string) => Promise<void>;
  logout: () => void;
  updateUser: (user: User) => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const TOKEN_KEY = 'token';
const USER_KEY = 'user';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: true,
  });

  // Load user from localStorage on mount
  useEffect(() => {
    const loadUser = async () => {
      try {
        // Get token as plain string (not JSON parsed)
        const token = localStorage.getItem(TOKEN_KEY);
        const user = storage.get<User | null>(USER_KEY, null);

        if (token && user) {
          // Verify token is still valid by fetching profile
          try {
            const updatedUser = await authAPI.getProfile();
            setState({
              user: updatedUser,
              token,
              isAuthenticated: true,
              isLoading: false,
            });
            storage.set(USER_KEY, updatedUser);
          } catch (error) {
            // Token invalid, clear storage
            localStorage.removeItem(TOKEN_KEY);
            storage.remove(USER_KEY);
            setState({
              user: null,
              token: null,
              isAuthenticated: false,
              isLoading: false,
            });
          }
        } else {
          localStorage.removeItem(TOKEN_KEY);
          setState({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
          });
        }
      } catch (error) {
        console.error('Error loading user:', error);
        setState({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false,
        });
      }
    };

    loadUser();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await authAPI.login({ email, password });
      const { token, ...user } = response as { token: string; [key: string]: unknown };

      // Store token as plain string (not JSON)
      localStorage.setItem(TOKEN_KEY, token);
      storage.set(USER_KEY, user);

      setState({
        user,
        token,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error) {
      const apiError = error as ApiError;
      throw new Error(apiError.message || 'Login failed');
    }
  };

  const register = async (
    name: string,
    email: string,
    password: string,
    phone?: string
  ) => {
    try {
      const response = await authAPI.register({ name, email, password, phone });
      const { token, ...user } = response as { token: string; [key: string]: unknown };

      // Store token as plain string (not JSON)
      localStorage.setItem(TOKEN_KEY, token);
      storage.set(USER_KEY, user);

      setState({
        user,
        token,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error) {
      const apiError = error as ApiError;
      throw new Error(apiError.message || 'Registration failed');
    }
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    storage.remove(USER_KEY);
    setState({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
    });
  };

  const updateUser = (user: User) => {
    storage.set(USER_KEY, user);
    setState((prev) => ({
      ...prev,
      user,
    }));
  };

  const refreshUser = async () => {
    try {
      const user = await authAPI.getProfile();
      storage.set(USER_KEY, user);
      setState((prev) => ({
        ...prev,
        user,
      }));
    } catch (error) {
      console.error('Error refreshing user:', error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        register,
        logout,
        updateUser,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

