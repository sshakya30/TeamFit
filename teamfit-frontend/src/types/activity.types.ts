export type ActivityCategory =
  | 'Icebreaker'
  | 'Problem Solving'
  | 'Creative'
  | 'Social'
  | 'Learning'
  | 'Physical'
  | 'Virtual';

export type ActivityComplexity = 'Low' | 'Medium' | 'High';
export type ActivityDuration = 'Short' | 'Medium' | 'Long'; // 15-30min, 30-60min, 60+min

export interface Activity {
  id: string;
  title: string;
  description: string;
  category: ActivityCategory;
  complexity: ActivityComplexity;
  duration: number; // in minutes
  durationLabel: ActivityDuration;
  idealTeamSize: {
    min: number;
    max: number;
  };
  materials: string[];
  instructions: string[];
  facilitationTips?: string[];
  tags: string[];
  imageUrl?: string;
  isPopular?: boolean;
  isFavorite?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ActivityRecommendation {
  activity: Activity;
  matchScore: number; // 0-100
  reasoning: string[];
  teamFit: {
    sizeMatch: boolean;
    preferenceMatch: number;
    historyMatch: boolean;
  };
}

export interface RecommendationRequest {
  teamId: string;
  count?: number;
  filters?: ActivityFilters;
  excludeRecent?: boolean;
}

export interface ActivityFilters {
  categories?: ActivityCategory[];
  complexity?: ActivityComplexity[];
  duration?: ActivityDuration[];
  teamSize?: number;
  search?: string;
  tags?: string[];
  favoritesOnly?: boolean;
}

export interface ActivityStats {
  totalActivities: number;
  byCategory: Record<ActivityCategory, number>;
  byComplexity: Record<ActivityComplexity, number>;
  popularActivities: Activity[];
  recentlyAdded: Activity[];
}

export interface FavoriteActivityRequest {
  activityId: string;
  isFavorite: boolean;
}
