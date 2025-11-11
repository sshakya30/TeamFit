import type { Activity } from './activity.types';
import type { Team, TeamMember } from './team.types';

export type EventStatus = 'Scheduled' | 'In Progress' | 'Completed' | 'Cancelled';
export type RecurrenceType = 'None' | 'Daily' | 'Weekly' | 'Biweekly' | 'Monthly';

export interface ScheduledEvent {
  id: string;
  activityId: string;
  activity?: Activity;
  teamId: string;
  team?: Team;
  title: string;
  description?: string;
  scheduledDate: string;
  scheduledTime: string;
  duration: number; // in minutes
  timezone: string;
  status: EventStatus;
  participants: EventParticipant[];
  location?: string;
  isVirtual: boolean;
  zoomMeetingId?: string;
  zoomJoinUrl?: string;
  recurrence?: EventRecurrence;
  emailNotificationSent: boolean;
  remindersSent: boolean;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
}

export interface EventParticipant {
  memberId: string;
  member?: TeamMember;
  status: 'Invited' | 'Accepted' | 'Declined' | 'Tentative';
  respondedAt?: string;
}

export interface EventRecurrence {
  type: RecurrenceType;
  interval: number;
  endDate?: string;
  occurrences?: number;
}

export interface CreateScheduledEventInput {
  activityId: string;
  teamId: string;
  title?: string;
  description?: string;
  scheduledDate: string;
  scheduledTime: string;
  duration: number;
  timezone: string;
  participantIds?: string[];
  isVirtual: boolean;
  createZoomMeeting?: boolean;
  recurrence?: EventRecurrence;
  sendEmailNotification?: boolean;
}

export interface UpdateScheduledEventInput {
  title?: string;
  description?: string;
  scheduledDate?: string;
  scheduledTime?: string;
  duration?: number;
  timezone?: string;
  participantIds?: string[];
  status?: EventStatus;
}

export interface ZoomMeetingConfig {
  topic: string;
  duration: number;
  startTime: string;
  timezone: string;
  agenda?: string;
}

export interface ZoomMeetingDetails {
  id: string;
  joinUrl: string;
  startUrl: string;
  password?: string;
  hostEmail: string;
}

export interface EmailNotificationConfig {
  subject: string;
  body: string;
  includeCalendarInvite: boolean;
  reminderMinutesBefore?: number[];
}

export interface CalendarView {
  month: number;
  year: number;
  events: ScheduledEvent[];
}

export interface TimeSlot {
  date: string;
  time: string;
  isAvailable: boolean;
  hasConflict?: boolean;
  conflictingEvents?: ScheduledEvent[];
}

export interface ScheduleStats {
  upcomingEvents: number;
  completedThisMonth: number;
  totalParticipants: number;
  averageAttendance: number;
}
