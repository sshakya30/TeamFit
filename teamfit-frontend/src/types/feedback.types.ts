export type FeedbackType = 'Rating' | 'Quick' | 'Detailed';
export type FeedbackSentiment = 'Positive' | 'Neutral' | 'Negative';

export interface Feedback {
  id: string;
  eventId: string;
  memberId: string;
  memberName?: string;
  rating: number; // 1-5
  comment?: string;
  sentiment?: FeedbackSentiment;
  isAnonymous: boolean;
  type: FeedbackType;
  responses?: FeedbackResponse[];
  createdAt: string;
  updatedAt: string;
}

export interface FeedbackResponse {
  question: string;
  answer: string;
}

export interface CreateFeedbackInput {
  eventId: string;
  rating: number;
  comment?: string;
  isAnonymous?: boolean;
  type?: FeedbackType;
  responses?: FeedbackResponse[];
}

export interface FeedbackStats {
  totalResponses: number;
  averageRating: number;
  ratingDistribution: Record<number, number>;
  sentimentBreakdown: Record<FeedbackSentiment, number>;
  responseRate: number;
  recentFeedback: Feedback[];
}

export interface EventFeedbackSummary {
  eventId: string;
  eventTitle: string;
  totalResponses: number;
  averageRating: number;
  responsesCollected: number;
  responsesExpected: number;
  topComments: string[];
  sentiment: FeedbackSentiment;
}

export interface FeedbackTrend {
  date: string;
  averageRating: number;
  totalResponses: number;
}

export interface FeedbackFilters {
  eventIds?: string[];
  teamIds?: string[];
  dateFrom?: string;
  dateTo?: string;
  minRating?: number;
  maxRating?: number;
  sentiment?: FeedbackSentiment;
  type?: FeedbackType;
}

export interface QuickFeedback {
  eventId: string;
  thumbsUp: boolean;
}

export interface FeedbackWidget {
  isOpen: boolean;
  eventId: string;
  eventTitle: string;
  dueDate?: string;
}
