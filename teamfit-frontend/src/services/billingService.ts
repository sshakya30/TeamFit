import { apiService } from './api';
import type {
  PricingPlan,
  Subscription,
  UsageStats,
  Invoice,
  CreateSubscriptionInput,
  UpdateSubscriptionInput,
  ApiResponse,
} from '@/types';

export const billingService = {
  getPlans: async (): Promise<PricingPlan[]> => {
    const response = await apiService.get<ApiResponse<PricingPlan[]>>('/billing/plans');
    return response.data;
  },

  getSubscription: async (): Promise<Subscription> => {
    const response = await apiService.get<ApiResponse<Subscription>>('/billing/subscription');
    return response.data;
  },

  createSubscription: async (data: CreateSubscriptionInput): Promise<Subscription> => {
    const response = await apiService.post<ApiResponse<Subscription>>('/billing/subscribe', data);
    return response.data;
  },

  updateSubscription: async (data: UpdateSubscriptionInput): Promise<Subscription> => {
    const response = await apiService.put<ApiResponse<Subscription>>(
      '/billing/subscription',
      data
    );
    return response.data;
  },

  cancelSubscription: async (): Promise<void> => {
    await apiService.post('/billing/cancel');
  },

  getUsageStats: async (): Promise<UsageStats> => {
    const response = await apiService.get<ApiResponse<UsageStats>>('/billing/usage');
    return response.data;
  },

  getInvoices: async (): Promise<Invoice[]> => {
    const response = await apiService.get<ApiResponse<Invoice[]>>('/billing/invoices');
    return response.data;
  },
};
