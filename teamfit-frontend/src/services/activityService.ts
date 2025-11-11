import { apiService } from './api';
import type {
  Activity,
  ActivityRecommendation,
  RecommendationRequest,
  ActivityFilters,
  ApiResponse,
} from '@/types';

export const activityService = {
  getActivities: async (filters?: ActivityFilters): Promise<Activity[]> => {
    const response = await apiService.get<ApiResponse<Activity[]>>('/activities', {
      params: filters,
    });
    return response.data;
  },

  getActivity: async (id: string): Promise<Activity> => {
    const response = await apiService.get<ApiResponse<Activity>>(`/activities/${id}`);
    return response.data;
  },

  getRecommendations: async (
    request: RecommendationRequest
  ): Promise<ActivityRecommendation[]> => {
    const response = await apiService.post<ApiResponse<ActivityRecommendation[]>>(
      '/activities/recommend',
      request
    );
    return response.data;
  },

  toggleFavorite: async (activityId: string): Promise<void> => {
    await apiService.post('/activities/favorite', { activityId });
  },
};
