export type PlanTier = 'Free' | 'Pro' | 'Enterprise' | 'Trial';
export type BillingInterval = 'monthly' | 'annually';
export type SubscriptionStatus = 'active' | 'trialing' | 'past_due' | 'canceled' | 'incomplete';
export type PaymentStatus = 'succeeded' | 'pending' | 'failed';

export interface PricingPlan {
  id: string;
  name: PlanTier;
  displayName: string;
  description: string;
  price: {
    monthly: number;
    annually: number;
  };
  features: PlanFeature[];
  limits: PlanLimits;
  isPopular?: boolean;
  stripePriceId?: {
    monthly: string;
    annually: string;
  };
}

export interface PlanFeature {
  name: string;
  included: boolean;
  description?: string;
  limit?: number | string;
}

export interface PlanLimits {
  teams: number;
  members: number;
  activitiesPerMonth: number;
  storageGB: number;
  analyticsRetentionDays: number;
  apiCallsPerMonth: number;
  customActivities: boolean;
  prioritySupport: boolean;
  advancedAnalytics: boolean;
  zoomIntegration: boolean;
  slackIntegration: boolean;
  ssoEnabled: boolean;
}

export interface Subscription {
  id: string;
  organizationId: string;
  plan: PlanTier;
  status: SubscriptionStatus;
  billingInterval: BillingInterval;
  currentPeriodStart: string;
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
  trialEnd?: string;
  stripeSubscriptionId?: string;
  stripeCustomerId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UsageStats {
  currentPlan: PlanTier;
  limits: PlanLimits;
  usage: {
    teams: number;
    members: number;
    activitiesThisMonth: number;
    storageUsedGB: number;
    apiCallsThisMonth: number;
  };
  percentages: {
    teams: number;
    members: number;
    activities: number;
    storage: number;
    apiCalls: number;
  };
  warnings: UsageWarning[];
}

export interface UsageWarning {
  resource: string;
  currentUsage: number;
  limit: number;
  percentage: number;
  severity: 'info' | 'warning' | 'critical';
  message: string;
}

export interface Invoice {
  id: string;
  number: string;
  date: string;
  dueDate: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  description: string;
  pdfUrl?: string;
  hostedInvoiceUrl?: string;
  stripeInvoiceId?: string;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'bank_account';
  last4: string;
  brand?: string;
  expiryMonth?: number;
  expiryYear?: number;
  isDefault: boolean;
  stripePaymentMethodId?: string;
}

export interface CreateSubscriptionInput {
  planId: PlanTier;
  billingInterval: BillingInterval;
  paymentMethodId?: string;
}

export interface UpdateSubscriptionInput {
  planId?: PlanTier;
  billingInterval?: BillingInterval;
  cancelAtPeriodEnd?: boolean;
}

export interface BillingHistory {
  invoices: Invoice[];
  totalPaid: number;
  currency: string;
  nextPaymentDate?: string;
  nextPaymentAmount?: number;
}

export interface TrialInfo {
  isTrialing: boolean;
  trialEndsAt?: string;
  daysRemaining?: number;
  hasTrialed: boolean;
}
