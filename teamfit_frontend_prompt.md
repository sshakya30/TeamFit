# Frontend MVP Development Prompt - TEAMFIT

## Project Overview
TEAMFIT is an AI-powered team-building platform that profiles team personalities and work styles to automatically generate customized team activities. This MVP frontend will serve HR managers and team leads to schedule, run, and track personalized team-building events, replacing generic activities with engaging, tailored experiences.

## Tech Stack Requirements
- React 18+ with TypeScript
- Clerk for authentication (with organization support)
- Tailwind CSS for styling
- Axios for API calls
- React Router v6 for navigation
- React Query for data fetching and caching
- React Hook Form for form management
- Recharts for analytics charts
- date-fns for date manipulation
- React Hot Toast for notifications

## File Structure
```
src/
├── components/
│   ├── auth/
│   │   ├── SignIn.tsx
│   │   ├── SignUp.tsx
│   │   ├── AuthGuard.tsx
│   │   └── OrganizationSetup.tsx
│   ├── dashboard/
│   │   ├── DashboardLayout.tsx
│   │   ├── StatsCard.tsx
│   │   ├── UpcomingActivities.tsx
│   │   ├── EngagementChart.tsx
│   │   └── QuickActions.tsx
│   ├── teams/
│   │   ├── TeamList.tsx
│   │   ├── TeamCard.tsx
│   │   ├── TeamSetupWizard.tsx
│   │   ├── TeamMemberList.tsx
│   │   ├── InviteMemberModal.tsx
│   │   └── TeamProfileView.tsx
│   ├── activities/
│   │   ├── ActivityLibrary.tsx
│   │   ├── ActivityCard.tsx
│   │   ├── ActivityDetails.tsx
│   │   ├── ActivityScheduler.tsx
│   │   ├── RecommendationEngine.tsx
│   │   └── ActivityFilters.tsx
│   ├── scheduling/
│   │   ├── ScheduleCalendar.tsx
│   │   ├── TimeSlotPicker.tsx
│   │   ├── EventDetails.tsx
│   │   ├── ZoomIntegration.tsx
│   │   └── EmailPreview.tsx
│   ├── feedback/
│   │   ├── FeedbackWidget.tsx
│   │   ├── RatingStars.tsx
│   │   ├── FeedbackResults.tsx
│   │   └── SatisfactionChart.tsx
│   ├── billing/
│   │   ├── PricingPlans.tsx
│   │   ├── SubscriptionManager.tsx
│   │   ├── PaymentForm.tsx
│   │   └── UsageTracker.tsx
│   └── common/
│       ├── Layout.tsx
│       ├── Navbar.tsx
│       ├── Sidebar.tsx
│       ├── LoadingSpinner.tsx
│       ├── ErrorBoundary.tsx
│       ├── EmptyState.tsx
│       └── ConfirmDialog.tsx
├── pages/
│   ├── Home.tsx
│   ├── Dashboard.tsx
│   ├── Teams.tsx
│   ├── Activities.tsx
│   ├── Schedule.tsx
│   ├── Analytics.tsx
│   ├── Settings.tsx
│   └── Billing.tsx
├── services/
│   ├── api.ts
│   ├── teamService.ts
│   ├── activityService.ts
│   ├── schedulingService.ts
│   ├── feedbackService.ts
│   ├── billingService.ts
│   └── zoomService.ts
├── hooks/
│   ├── useAuth.ts
│   ├── useTeam.ts
│   ├── useActivities.ts
│   ├── useSchedule.ts
│   ├── useFeedback.ts
│   └── useBilling.ts
├── utils/
│   ├── constants.ts
│   ├── helpers.ts
│   ├── validators.ts
│   ├── formatters.ts
│   └── dateUtils.ts
├── types/
│   ├── index.ts
│   ├── team.types.ts
│   ├── activity.types.ts
│   ├── schedule.types.ts
│   ├── feedback.types.ts
│   └── billing.types.ts
├── contexts/
│   ├── AuthContext.tsx
│   ├── TeamContext.tsx
│   └── NotificationContext.tsx
├── styles/
│   └── globals.css
├── App.tsx
└── main.tsx
```

## Complete Implementation Instructions

### 1. Project Setup & Configuration
```bash
# Create Vite React TypeScript project with all dependencies
npm create vite@latest teamfit-frontend -- --template react-ts
cd teamfit-frontend
npm install @clerk/clerk-react axios react-router-dom @tanstack/react-query
npm install react-hook-form recharts date-fns react-hot-toast
npm install -D @types/react @types/react-dom tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Configure Clerk in main.tsx with organization support enabled. Set up React Query provider, Router, and Toast notifications.

### 2. Authentication Flow Implementation
- **SignUp Component**: Multi-step form with organization creation
  - Step 1: Email, password, full name
  - Step 2: Organization name, size, industry
  - Step 3: Team type (remote/hybrid/in-office)
- **SignIn Component**: Email/password with "Forgot Password" flow
- **AuthGuard**: HOC to protect routes, check organization membership
- **Clerk Webhooks**: Handle user.created, organization.created events

### 3. Dashboard Implementation
Create comprehensive dashboard showing:
- **Stats Cards**: Total teams, upcoming activities, average satisfaction, active users
- **Engagement Chart**: Line graph showing participation trends over time
- **Upcoming Activities**: List of next 5 scheduled events with quick actions
- **Quick Actions**: "Schedule Activity", "Invite Team Members", "View Analytics"
- **Recent Feedback**: Latest ratings and comments from team members

### 4. Team Management System
- **Team Setup Wizard**: 
  - Step 1: Basic info (name, description, size)
  - Step 2: Team type (Engineering, Sales, Marketing, Mixed)
  - Step 3: Member import (CSV upload or manual entry)
  - Step 4: Send optional preference surveys
- **Team Profile**: Display aggregated preferences, work styles, activity history
- **Member Management**: Add, remove, edit members with role assignments
- **Bulk Actions**: Import from CSV, send survey invites to multiple members

### 5. AI Activity Recommendation Engine UI
- **Recommendation Display**: Show 3 recommended activities with match scores
- **Reasoning Display**: Show why each activity was recommended
- **Preference Adjustment**: Allow manual tuning of team preferences
- **History Integration**: Display past successful activities
- **Filter Options**: By duration, complexity, category, group size

### 6. Activity Library Interface
- **Grid/List View Toggle**: Switch between card and detailed list views
- **Activity Cards**: Show title, description, duration, ideal team size, category
- **Detailed Modal**: Full instructions, required materials, facilitation tips
- **Search & Filter**: By category, duration, team size, complexity level
- **Favorites**: Mark activities for quick access
- **Categories**: Icebreakers, Problem Solving, Creative, Social, Learning

### 7. Scheduling System
- **Calendar View**: Monthly calendar with scheduled activities
- **Schedule Modal**:
  - Activity selection (from recommendations or library)
  - Date/time picker with timezone support
  - Duration selection
  - Participant selection (full team or subset)
  - Zoom integration toggle
  - Email customization
- **Recurring Events**: Set up weekly/monthly regular activities
- **Conflict Detection**: Check for overlapping events

### 8. Feedback Collection
- **Post-Event Widget**: Popup/modal after event time
- **Rating System**: 5-star rating with optional comments
- **Quick Feedback**: Thumbs up/down for rapid collection
- **Anonymous Options**: Allow anonymous feedback submission
- **Response Tracking**: Show who has/hasn't submitted feedback

### 9. Analytics Dashboard
- **Engagement Metrics**: Participation rate, satisfaction trends, popular activities
- **Team Insights**: Most/least engaged teams, preference patterns
- **Activity Performance**: Success rate by activity type
- **ROI Calculator**: Show engagement improvement metrics
- **Export Options**: Download reports as PDF/CSV

### 10. Billing & Subscription
- **Pricing Display**: Show three tiers with feature comparison
- **Trial Banner**: Countdown showing days remaining in trial
- **Upgrade Flow**: Seamless upgrade with Stripe integration
- **Usage Tracking**: Show current users vs plan limit
- **Invoice History**: List of past payments with download options

## API Integration Points

### Base Configuration
```typescript
// services/api.ts
const API_BASE_URL = process.env.VITE_API_URL || 'http://localhost:8000/api/v1';

// Axios interceptor to add Clerk auth token
axios.interceptors.request.use(async (config) => {
  const token = await clerk.session?.getToken();
  config.headers.Authorization = `Bearer ${token}`;
  return config;
});
```

### Endpoints to Integrate
```typescript
// Team Management
GET    /teams - List all teams in organization
POST   /teams - Create new team
GET    /teams/{id} - Get team details with member list
PUT    /teams/{id} - Update team details
POST   /teams/{id}/members - Add team members
DELETE /teams/{id}/members/{memberId} - Remove member
POST   /teams/{id}/survey - Send preference survey

// Activities
GET    /activities - List all activities with filters
GET    /activities/{id} - Get activity details
POST   /activities/recommend - Get AI recommendations
POST   /activities/favorite - Add to favorites

// Scheduling
GET    /schedules - List scheduled events
POST   /schedules - Create new scheduled event
PUT    /schedules/{id} - Update schedule
DELETE /schedules/{id} - Cancel event
POST   /schedules/{id}/zoom - Create Zoom meeting
POST   /schedules/{id}/notify - Send email notifications

// Feedback
GET    /feedback - List all feedback
POST   /feedback - Submit feedback
GET    /feedback/stats - Get aggregated statistics
GET    /events/{id}/feedback - Get feedback for specific event

// Billing
GET    /billing/plans - Get available plans
GET    /billing/subscription - Current subscription
POST   /billing/subscribe - Create subscription
PUT    /billing/subscription - Update subscription
POST   /billing/cancel - Cancel subscription

// Analytics
GET    /analytics/engagement - Engagement metrics
GET    /analytics/satisfaction - Satisfaction trends
GET    /analytics/activities - Activity performance
GET    /analytics/export - Export report
```

## Authentication Flow with Clerk

### Initial Setup
```typescript
// main.tsx
import { ClerkProvider } from '@clerk/clerk-react';

const clerkPubKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

<ClerkProvider publishableKey={clerkPubKey}>
  <App />
</ClerkProvider>
```

### Organization Management
```typescript
// Use Clerk's organization features
const { organization, createOrganization } = useOrganization();

// Create organization during signup
await createOrganization({
  name: companyName,
  metadata: {
    plan: 'trial',
    teamCount: 0,
    industry: industry
  }
});
```

### Protected Routes
```typescript
// Implement route protection
<Route element={<AuthGuard />}>
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/teams" element={<Teams />} />
  // ... other protected routes
</Route>
```

## State Management with Context API

### Team Context
```typescript
interface TeamContextValue {
  teams: Team[];
  currentTeam: Team | null;
  loading: boolean;
  createTeam: (data: CreateTeamInput) => Promise<void>;
  updateTeam: (id: string, data: UpdateTeamInput) => Promise<void>;
  selectTeam: (id: string) => void;
  refreshTeams: () => Promise<void>;
}
```

### Notification Context
```typescript
interface NotificationContextValue {
  notifications: Notification[];
  addNotification: (message: string, type: 'success' | 'error' | 'info') => void;
  removeNotification: (id: string) => void;
  clearAll: () => void;
}
```

## UI/UX Requirements

### Design System
- **Colors**: 
  - Primary: Indigo-600
  - Secondary: Purple-600  
  - Success: Green-500
  - Warning: Yellow-500
  - Error: Red-500
- **Typography**: Inter font family, responsive sizing
- **Spacing**: 4px base unit, consistent padding
- **Components**: Rounded corners, subtle shadows, hover states
- **Dark Mode**: Optional, using Tailwind dark: classes

### Responsive Design
- Mobile-first approach
- Breakpoints: sm(640px), md(768px), lg(1024px), xl(1280px)
- Collapsible sidebar on mobile
- Touch-friendly interfaces
- Optimized forms for mobile input

### Loading States
- Skeleton screens for content loading
- Spinner for actions
- Progress bars for multi-step processes
- Optimistic updates where appropriate

### Error Handling
- User-friendly error messages
- Retry mechanisms for failed requests
- Offline state detection
- Form validation with helpful hints

### Accessibility
- ARIA labels on all interactive elements
- Keyboard navigation support
- Focus indicators
- Screen reader compatibility
- Color contrast compliance

## Performance Optimizations
- Lazy load routes with React.lazy()
- Implement virtual scrolling for large lists
- Use React Query for caching and background refetching
- Optimize images with lazy loading
- Debounce search inputs
- Memoize expensive computations

## Environment Variables
```env
VITE_CLERK_PUBLISHABLE_KEY=pk_live_xxx
VITE_API_URL=http://localhost:8000
VITE_ZOOM_CLIENT_ID=xxx
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_xxx
```

## Testing Considerations
- Unit tests for utility functions
- Integration tests for API services  
- Component testing with React Testing Library
- E2E tests for critical user flows
- Accessibility testing with axe-core
