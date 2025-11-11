import axios, { AxiosError } from 'axios';
import type { AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import { API_BASE_URL, API_VERSION, API_TIMEOUT } from '@/utils/constants';
import type { ApiError } from '@/types';

// Create axios instance
const api: AxiosInstance = axios.create({
  baseURL: `${API_BASE_URL}/api/${API_VERSION}`,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Add auth token
api.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    try {
      // Get Clerk session token
      if (typeof window !== 'undefined' && (window as any).Clerk) {
        const token = await (window as any).Clerk.session?.getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      }
    } catch (error) {
      console.error('Error getting auth token:', error);
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error: AxiosError) => {
    const apiError: ApiError = {
      message: 'An unexpected error occurred',
      status: error.response?.status,
    };

    if (error.response) {
      const data = error.response.data as any;
      apiError.message = data?.message || data?.error || error.message;
      apiError.code = data?.code;
      apiError.errors = data?.errors;
    } else if (error.request) {
      apiError.message = 'No response from server. Please check your connection.';
    } else {
      apiError.message = error.message;
    }

    if (error.response?.status === 401) {
      apiError.message = 'Session expired. Please sign in again.';
    }

    if (error.response?.status === 403) {
      apiError.message = 'You do not have permission to perform this action.';
    }

    if (error.response?.status === 404) {
      apiError.message = 'The requested resource was not found.';
    }

    if (error.response?.status === 422) {
      apiError.message = 'Validation failed. Please check your input.';
    }

    if (error.response?.status && error.response.status >= 500) {
      apiError.message = 'Server error. Please try again later.';
    }

    return Promise.reject(apiError);
  }
);

export async function apiCall<T>(
  method: 'get' | 'post' | 'put' | 'patch' | 'delete',
  url: string,
  data?: any,
  config?: any
): Promise<T> {
  try {
    const response = await api[method](url, data, config);
    return response.data;
  } catch (error) {
    throw error;
  }
}

export const apiService = {
  get: <T = any>(url: string, config?: any) => apiCall<T>('get', url, undefined, config),
  post: <T = any>(url: string, data?: any, config?: any) => apiCall<T>('post', url, data, config),
  put: <T = any>(url: string, data?: any, config?: any) => apiCall<T>('put', url, data, config),
  patch: <T = any>(url: string, data?: any, config?: any) =>
    apiCall<T>('patch', url, data, config),
  delete: <T = any>(url: string, config?: any) => apiCall<T>('delete', url, undefined, config),
};

export default api;
