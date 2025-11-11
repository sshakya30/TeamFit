// Re-export all types from domain-specific type files
export * from './team.types';
export * from './activity.types';
export * from './schedule.types';
export * from './feedback.types';
export * from './billing.types';

// Common/Shared types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

export interface ApiError {
  message: string;
  code?: string;
  status?: number;
  errors?: Record<string, string[]>;
}

export interface SelectOption<T = string> {
  value: T;
  label: string;
  description?: string;
  icon?: string;
  disabled?: boolean;
}

export interface DateRange {
  startDate: string;
  endDate: string;
}

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message: string;
  duration?: number;
  createdAt: string;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  organizationId?: string;
  role?: 'Owner' | 'Admin' | 'Member';
  createdAt: string;
  updatedAt: string;
}

export interface Organization {
  id: string;
  name: string;
  industry?: string;
  size?: string;
  plan: string;
  metadata?: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

export interface AnalyticsData {
  engagementMetrics: EngagementMetrics;
  satisfactionTrends: SatisfactionTrend[];
  activityPerformance: ActivityPerformance[];
  teamInsights: TeamInsights;
}

export interface EngagementMetrics {
  participationRate: number;
  activeTeams: number;
  totalActivities: number;
  averageAttendance: number;
  trend: 'up' | 'down' | 'stable';
  changePercentage: number;
}

export interface SatisfactionTrend {
  date: string;
  averageRating: number;
  responseCount: number;
}

export interface ActivityPerformance {
  activityId: string;
  activityTitle: string;
  timesScheduled: number;
  averageRating: number;
  participationRate: number;
  category: string;
}

export interface TeamInsights {
  mostEngaged: { teamId: string; teamName: string; score: number }[];
  leastEngaged: { teamId: string; teamName: string; score: number }[];
  preferencePatterns: Record<string, number>;
}

export interface DashboardStats {
  totalTeams: number;
  upcomingActivities: number;
  averageSatisfaction: number;
  activeUsers: number;
  trends: {
    teams: number;
    activities: number;
    satisfaction: number;
    users: number;
  };
}

export interface RouteConfig {
  path: string;
  name: string;
  icon?: string;
  protected?: boolean;
  showInNav?: boolean;
}
