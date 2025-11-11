import { apiService } from './api';
import type {
  ScheduledEvent,
  CreateScheduledEventInput,
  UpdateScheduledEventInput,
  ApiResponse,
} from '@/types';

export const schedulingService = {
  getSchedules: async (): Promise<ScheduledEvent[]> => {
    const response = await apiService.get<ApiResponse<ScheduledEvent[]>>('/schedules');
    return response.data;
  },

  getSchedule: async (id: string): Promise<ScheduledEvent> => {
    const response = await apiService.get<ApiResponse<ScheduledEvent>>(`/schedules/${id}`);
    return response.data;
  },

  createSchedule: async (data: CreateScheduledEventInput): Promise<ScheduledEvent> => {
    const response = await apiService.post<ApiResponse<ScheduledEvent>>('/schedules', data);
    return response.data;
  },

  updateSchedule: async (id: string, data: UpdateScheduledEventInput): Promise<ScheduledEvent> => {
    const response = await apiService.put<ApiResponse<ScheduledEvent>>(`/schedules/${id}`, data);
    return response.data;
  },

  cancelSchedule: async (id: string): Promise<void> => {
    await apiService.delete(`/schedules/${id}`);
  },
};
