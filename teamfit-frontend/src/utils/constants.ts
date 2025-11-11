import type { SelectOption } from '@/types';
import type { TeamType, WorkStyle, ActivityCategory, ActivityComplexity, ActivityDuration } from '@/types';

// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
export const API_VERSION = import.meta.env.VITE_API_VERSION || 'v1';
export const API_TIMEOUT = 30000; // 30 seconds

// Clerk Configuration
export const CLERK_PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY || '';

// Zoom Configuration
export const ZOOM_CLIENT_ID = import.meta.env.VITE_ZOOM_CLIENT_ID || '';
export const ZOOM_REDIRECT_URI = import.meta.env.VITE_ZOOM_REDIRECT_URI || '';

// Stripe Configuration
export const STRIPE_PUBLISHABLE_KEY = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || '';

// Feature Flags
export const ENABLE_ANALYTICS = import.meta.env.VITE_ENABLE_ANALYTICS === 'true';
export const ENABLE_BILLING = import.meta.env.VITE_ENABLE_BILLING === 'true';

// Pagination
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

// Date Formats
export const DATE_FORMAT = 'MMM d, yyyy';
export const DATE_TIME_FORMAT = 'MMM d, yyyy h:mm a';
export const TIME_FORMAT = 'h:mm a';
export const ISO_DATE_FORMAT = 'yyyy-MM-dd';

// Team Options
export const TEAM_TYPES: SelectOption<TeamType>[] = [
  { value: 'Engineering', label: 'Engineering', description: 'Software development teams' },
  { value: 'Sales', label: 'Sales', description: 'Sales and business development' },
  { value: 'Marketing', label: 'Marketing', description: 'Marketing and creative teams' },
  { value: 'Mixed', label: 'Mixed', description: 'Cross-functional teams' },
  { value: 'Other', label: 'Other', description: 'Other team types' },
];

export const WORK_STYLES: SelectOption<WorkStyle>[] = [
  { value: 'Remote', label: 'Remote', description: 'Fully remote team' },
  { value: 'Hybrid', label: 'Hybrid', description: 'Mix of remote and in-office' },
  { value: 'In-Office', label: 'In-Office', description: 'Fully in-office team' },
];

export const TEAM_SIZE_OPTIONS: SelectOption[] = [
  { value: 'small', label: '1-10 members' },
  { value: 'medium', label: '11-50 members' },
  { value: 'large', label: '51+ members' },
];

// Activity Options
export const ACTIVITY_CATEGORIES: SelectOption<ActivityCategory>[] = [
  { value: 'Icebreaker', label: 'Icebreaker', description: 'Get to know each other' },
  { value: 'Problem Solving', label: 'Problem Solving', description: 'Collaborative challenges' },
  { value: 'Creative', label: 'Creative', description: 'Creative exercises' },
  { value: 'Social', label: 'Social', description: 'Social bonding activities' },
  { value: 'Learning', label: 'Learning', description: 'Educational workshops' },
  { value: 'Physical', label: 'Physical', description: 'Physical activities' },
  { value: 'Virtual', label: 'Virtual', description: 'Virtual-friendly activities' },
];

export const COMPLEXITY_LEVELS: SelectOption<ActivityComplexity>[] = [
  { value: 'Low', label: 'Low', description: 'Simple and easy to execute' },
  { value: 'Medium', label: 'Medium', description: 'Moderate planning required' },
  { value: 'High', label: 'High', description: 'Complex with detailed planning' },
];

export const DURATION_OPTIONS: SelectOption<ActivityDuration>[] = [
  { value: 'Short', label: 'Short (15-30 min)' },
  { value: 'Medium', label: 'Medium (30-60 min)' },
  { value: 'Long', label: 'Long (60+ min)' },
];

// Timezones (common ones - can be expanded)
export const TIMEZONES: SelectOption[] = [
  { value: 'America/New_York', label: 'Eastern Time (ET)' },
  { value: 'America/Chicago', label: 'Central Time (CT)' },
  { value: 'America/Denver', label: 'Mountain Time (MT)' },
  { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
  { value: 'America/Phoenix', label: 'Arizona Time (AZ)' },
  { value: 'Europe/London', label: 'London (GMT/BST)' },
  { value: 'Europe/Paris', label: 'Central European Time (CET)' },
  { value: 'Asia/Tokyo', label: 'Japan Time (JST)' },
  { value: 'Asia/Shanghai', label: 'China Time (CST)' },
  { value: 'Australia/Sydney', label: 'Australian Eastern Time (AET)' },
];

// Rating Stars
export const RATING_LABELS = {
  1: 'Poor',
  2: 'Fair',
  3: 'Good',
  4: 'Very Good',
  5: 'Excellent',
};

// Status Colors
export const STATUS_COLORS = {
  success: 'text-green-600 bg-green-100',
  warning: 'text-yellow-600 bg-yellow-100',
  error: 'text-red-600 bg-red-100',
  info: 'text-blue-600 bg-blue-100',
};

// Event Status Colors
export const EVENT_STATUS_COLORS = {
  Scheduled: 'text-blue-600 bg-blue-100',
  'In Progress': 'text-green-600 bg-green-100',
  Completed: 'text-gray-600 bg-gray-100',
  Cancelled: 'text-red-600 bg-red-100',
};

// Routes
export const ROUTES = {
  HOME: '/',
  SIGN_IN: '/sign-in',
  SIGN_UP: '/sign-up',
  DASHBOARD: '/dashboard',
  TEAMS: '/teams',
  TEAM_DETAIL: '/teams/:id',
  ACTIVITIES: '/activities',
  ACTIVITY_DETAIL: '/activities/:id',
  SCHEDULE: '/schedule',
  ANALYTICS: '/analytics',
  BILLING: '/billing',
  SETTINGS: '/settings',
};

// Local Storage Keys
export const STORAGE_KEYS = {
  THEME: 'teamfit_theme',
  SIDEBAR_STATE: 'teamfit_sidebar_state',
  USER_PREFERENCES: 'teamfit_user_preferences',
};

// Query Keys (for React Query)
export const QUERY_KEYS = {
  TEAMS: 'teams',
  TEAM_DETAIL: 'team_detail',
  TEAM_MEMBERS: 'team_members',
  ACTIVITIES: 'activities',
  ACTIVITY_DETAIL: 'activity_detail',
  RECOMMENDATIONS: 'recommendations',
  SCHEDULES: 'schedules',
  SCHEDULE_DETAIL: 'schedule_detail',
  FEEDBACK: 'feedback',
  ANALYTICS: 'analytics',
  SUBSCRIPTION: 'subscription',
  USAGE: 'usage',
  INVOICES: 'invoices',
  USER: 'user',
  ORGANIZATION: 'organization',
};

// Error Messages
export const ERROR_MESSAGES = {
  GENERIC: 'Something went wrong. Please try again.',
  NETWORK: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
  NOT_FOUND: 'The requested resource was not found.',
  VALIDATION: 'Please check your input and try again.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  TEAM_CREATED: 'Team created successfully!',
  TEAM_UPDATED: 'Team updated successfully!',
  TEAM_DELETED: 'Team deleted successfully!',
  MEMBER_ADDED: 'Member added successfully!',
  MEMBER_REMOVED: 'Member removed successfully!',
  ACTIVITY_SCHEDULED: 'Activity scheduled successfully!',
  ACTIVITY_CANCELLED: 'Activity cancelled successfully!',
  FEEDBACK_SUBMITTED: 'Feedback submitted successfully!',
  SETTINGS_SAVED: 'Settings saved successfully!',
};
