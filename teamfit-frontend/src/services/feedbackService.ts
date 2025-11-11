import { apiService } from './api';
import type { Feedback, CreateFeedbackInput, FeedbackStats, ApiResponse } from '@/types';

export const feedbackService = {
  getFeedback: async (): Promise<Feedback[]> => {
    const response = await apiService.get<ApiResponse<Feedback[]>>('/feedback');
    return response.data;
  },

  submitFeedback: async (data: CreateFeedbackInput): Promise<Feedback> => {
    const response = await apiService.post<ApiResponse<Feedback>>('/feedback', data);
    return response.data;
  },

  getFeedbackStats: async (): Promise<FeedbackStats> => {
    const response = await apiService.get<ApiResponse<FeedbackStats>>('/feedback/stats');
    return response.data;
  },

  getEventFeedback: async (eventId: string): Promise<Feedback[]> => {
    const response = await apiService.get<ApiResponse<Feedback[]>>(`/events/${eventId}/feedback`);
    return response.data;
  },
};
