export type TeamType = 'Engineering' | 'Sales' | 'Marketing' | 'Mixed' | 'Other';
export type TeamSize = 'Small' | 'Medium' | 'Large';
export type WorkStyle = 'Remote' | 'Hybrid' | 'In-Office';
export type MemberRole = 'Admin' | 'Manager' | 'Member';

export interface TeamMember {
  id: string;
  userId?: string;
  email: string;
  firstName: string;
  lastName: string;
  role: MemberRole;
  joinedAt: string;
  preferences?: MemberPreferences;
  avatar?: string;
  status: 'Active' | 'Invited' | 'Inactive';
}

export interface MemberPreferences {
  activityTypes: string[];
  complexity: 'Low' | 'Medium' | 'High';
  duration: 'Short' | 'Medium' | 'Long';
  groupSize: 'Small' | 'Medium' | 'Large';
  interests: string[];
  communicationStyle?: string;
  workStyle?: string;
}

export interface Team {
  id: string;
  name: string;
  description?: string;
  type: TeamType;
  size: number;
  workStyle: WorkStyle;
  members: TeamMember[];
  createdAt: string;
  updatedAt: string;
  organizationId: string;
  aggregatedPreferences?: TeamPreferences;
  activityHistory?: string[];
  tags?: string[];
}

export interface TeamPreferences {
  popularActivityTypes: string[];
  averageComplexity: 'Low' | 'Medium' | 'High';
  preferredDuration: 'Short' | 'Medium' | 'Long';
  optimalGroupSize: number;
  commonInterests: string[];
}

export interface CreateTeamInput {
  name: string;
  description?: string;
  type: TeamType;
  workStyle: WorkStyle;
  members?: CreateTeamMemberInput[];
  tags?: string[];
}

export interface UpdateTeamInput {
  name?: string;
  description?: string;
  type?: TeamType;
  workStyle?: WorkStyle;
  tags?: string[];
}

export interface CreateTeamMemberInput {
  email: string;
  firstName: string;
  lastName: string;
  role: MemberRole;
}

export interface BulkImportResult {
  successful: number;
  failed: number;
  errors: { row: number; email: string; error: string }[];
}

export interface TeamStats {
  totalMembers: number;
  activeMembers: number;
  activitiesCompleted: number;
  averageSatisfaction: number;
  engagementRate: number;
}
