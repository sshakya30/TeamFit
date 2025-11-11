import { apiService } from './api';
import type {
  Team,
  TeamMember,
  CreateTeamInput,
  UpdateTeamInput,
  CreateTeamMemberInput,
  BulkImportResult,
  TeamStats,
  ApiResponse,
} from '@/types';

export const teamService = {
  // Get all teams
  getTeams: async (): Promise<Team[]> => {
    const response = await apiService.get<ApiResponse<Team[]>>('/teams');
    return response.data;
  },

  // Get team by ID
  getTeam: async (id: string): Promise<Team> => {
    const response = await apiService.get<ApiResponse<Team>>(`/teams/${id}`);
    return response.data;
  },

  // Create team
  createTeam: async (data: CreateTeamInput): Promise<Team> => {
    const response = await apiService.post<ApiResponse<Team>>('/teams', data);
    return response.data;
  },

  // Update team
  updateTeam: async (id: string, data: UpdateTeamInput): Promise<Team> => {
    const response = await apiService.put<ApiResponse<Team>>(`/teams/${id}`, data);
    return response.data;
  },

  // Delete team
  deleteTeam: async (id: string): Promise<void> => {
    await apiService.delete(`/teams/${id}`);
  },

  // Get team members
  getTeamMembers: async (teamId: string): Promise<TeamMember[]> => {
    const response = await apiService.get<ApiResponse<TeamMember[]>>(`/teams/${teamId}/members`);
    return response.data;
  },

  // Add team member
  addTeamMember: async (teamId: string, data: CreateTeamMemberInput): Promise<TeamMember> => {
    const response = await apiService.post<ApiResponse<TeamMember>>(
      `/teams/${teamId}/members`,
      data
    );
    return response.data;
  },

  // Remove team member
  removeTeamMember: async (teamId: string, memberId: string): Promise<void> => {
    await apiService.delete(`/teams/${teamId}/members/${memberId}`);
  },

  // Bulk import members
  bulkImportMembers: async (teamId: string, file: File): Promise<BulkImportResult> => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await apiService.post<ApiResponse<BulkImportResult>>(
      `/teams/${teamId}/members/bulk-import`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response.data;
  },

  // Send preference survey
  sendPreferenceSurvey: async (teamId: string, memberIds?: string[]): Promise<void> => {
    await apiService.post(`/teams/${teamId}/survey`, { memberIds });
  },

  // Get team stats
  getTeamStats: async (teamId: string): Promise<TeamStats> => {
    const response = await apiService.get<ApiResponse<TeamStats>>(`/teams/${teamId}/stats`);
    return response.data;
  },
};
