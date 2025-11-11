# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

TeamFit is an AI-powered team-building platform with a React TypeScript frontend and backend API. The frontend uses Vite, Tailwind CSS v3, Clerk authentication, and React Query for state management.

## Development Commands

```bash
# Frontend development (from teamfit-frontend/)
npm run dev          # Start dev server (http://localhost:5173)
npm run build        # Type check (tsc -b) then build for production
npm run lint         # Run ESLint
npm run preview      # Preview production build

# Backend development (when implemented)
# Commands TBD based on backend framework choice
```

## Architecture Overview

### Frontend Architecture

**Entry Point & Providers**: [main.tsx](teamfit-frontend/src/main.tsx) sets up the provider hierarchy:
1. `ErrorBoundary` - Global error handling
2. `ClerkProvider` - Authentication (requires VITE_CLERK_PUBLISHABLE_KEY)
3. `QueryClientProvider` - React Query for data fetching (5min stale time, 1 retry)
4. `BrowserRouter` - React Router v6
5. `Toaster` - react-hot-toast notifications

**Routing**: [App.tsx](teamfit-frontend/src/App.tsx) defines route structure:
- Public routes: `/`, `/sign-in/*`, `/sign-up/*`
- Protected routes (wrapped in `AuthGuard`): `/dashboard`, `/teams`, `/activities`, `/schedule`, `/analytics`, `/billing`, `/settings`
- `AuthGuard` uses Clerk's `useAuth()` to check authentication, redirects to `/sign-in` if not authenticated

**API Layer**: [services/api.ts](teamfit-frontend/src/services/api.ts) configures Axios:
- Base URL: `${VITE_API_URL}/api/${VITE_API_VERSION}` (default: `http://localhost:8000/api/v1`)
- Request interceptor: Automatically adds Clerk session token as `Bearer` token via `window.Clerk.session?.getToken()`
- Response interceptor: Transforms HTTP errors into consistent `ApiError` format with user-friendly messages
- Exports `apiService` with typed methods: `get<T>()`, `post<T>()`, `put<T>()`, `patch<T>()`, `delete<T>()`

**Service Pattern**: Each domain has a service file (teamService.ts, activityService.ts, schedulingService.ts, feedbackService.ts, billingService.ts) that:
- Imports `apiService` from api.ts
- Exports domain-specific functions that call API endpoints
- Returns typed responses matching backend API contracts

### Type System

**verbatimModuleSyntax**: TypeScript is configured with `verbatimModuleSyntax: true`, which means:
- Type-only imports MUST use `import type` syntax: `import type { User } from '@/types'`
- Value imports use regular syntax: `import { apiService } from '@/services/api'`
- Mixing types and values requires separate import statements

**Type Organization**: [src/types/](teamfit-frontend/src/types/) contains domain-specific type files:
- team.types.ts - Team, TeamMember, TeamStats
- activity.types.ts - Activity, ActivityRecommendation, ActivityFilters
- schedule.types.ts - ScheduledEvent, ZoomMeetingDetails
- feedback.types.ts - Feedback, FeedbackStats
- billing.types.ts - PricingPlan, Subscription, Invoice
- index.ts - Exports all types + common types (ApiResponse, PaginatedResponse, ApiError, User, Organization, SelectOption)

### Path Aliases

Both [vite.config.ts](teamfit-frontend/vite.config.ts) and [tsconfig.app.json](teamfit-frontend/tsconfig.app.json) define identical path aliases:
- `@/` → `src/`
- `@/components/` → `src/components/`
- `@/pages/` → `src/pages/`
- `@/services/` → `src/services/`
- `@/hooks/` → `src/hooks/`
- `@/types/` → `src/types/`
- `@/contexts/` → `src/contexts/`
- `@/utils/` → `src/utils/`
- `@/styles/` → `src/styles/`

Always use these aliases in imports for consistency.

### Constants & Configuration

[utils/constants.ts](teamfit-frontend/src/utils/constants.ts) is the single source of truth for:
- API configuration (API_BASE_URL, API_VERSION, API_TIMEOUT)
- Feature flags (ENABLE_ANALYTICS, ENABLE_BILLING)
- React Query keys (QUERY_KEYS object)
- Route paths (ROUTES object)
- Select options for forms (TEAM_TYPES, WORK_STYLES, ACTIVITY_CATEGORIES, etc.)
- Date formats, status colors, error/success messages

When adding new constants, add them here rather than hardcoding values.

## Design System

### Tailwind Configuration

[tailwind.config.js](teamfit-frontend/tailwind.config.js) extends default Tailwind with:
- Primary colors: Indigo shades (50-950)
- Secondary colors: Purple shades (50-950)

### Custom CSS Classes

[globals.css](teamfit-frontend/src/styles/globals.css) defines reusable component classes:
- Buttons: `.btn-primary`, `.btn-secondary`, `.btn-outline`
- Containers: `.card`
- Forms: `.input-field`
- Badges: `.badge`, `.badge-success`, `.badge-warning`, `.badge-error`, `.badge-info`

Use these classes for consistency rather than applying utility classes inline everywhere.

## Environment Variables

Required in [.env.local](teamfit-frontend/.env.local):
```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...  # Required - get from dashboard.clerk.com
VITE_API_URL=http://localhost:8000      # Optional - defaults to localhost:8000
VITE_API_VERSION=v1                     # Optional - defaults to v1
```

Optional integrations:
```env
VITE_ZOOM_CLIENT_ID=                    # For Zoom meeting integration
VITE_ZOOM_REDIRECT_URI=                 # Zoom OAuth callback
VITE_STRIPE_PUBLISHABLE_KEY=            # For billing features
VITE_ENABLE_ANALYTICS=true              # Feature flag
VITE_ENABLE_BILLING=true                # Feature flag
```

## Common Patterns

### Creating New Pages
1. Create component in `src/pages/PageName.tsx`
2. Import and wrap with `<Layout>` component for consistent navigation
3. Add route in [App.tsx](teamfit-frontend/src/App.tsx) (inside or outside `AuthGuard` as needed)
4. Add route constant to `ROUTES` in [constants.ts](teamfit-frontend/src/utils/constants.ts)

### Adding API Endpoints
1. Define request/response types in appropriate `src/types/*.types.ts` file
2. Create service function in corresponding `src/services/*Service.ts` file
3. Use `apiService.get/post/put/patch/delete` with proper typing
4. Add React Query key to `QUERY_KEYS` in [constants.ts](teamfit-frontend/src/utils/constants.ts)

### Using React Query
```typescript
import { useQuery, useMutation } from '@tanstack/react-query';
import { teamService } from '@/services/teamService';
import { QUERY_KEYS } from '@/utils/constants';

// Fetching data
const { data, isLoading, error } = useQuery({
  queryKey: [QUERY_KEYS.TEAMS],
  queryFn: teamService.getTeams,
});

// Mutating data
const mutation = useMutation({
  mutationFn: teamService.createTeam,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.TEAMS] });
    toast.success('Team created!');
  },
});
```

### Error Handling
- API errors are transformed by response interceptor in [api.ts](teamfit-frontend/src/services/api.ts)
- Display errors using `react-hot-toast`: `toast.error(error.message)`
- Global error boundary in [ErrorBoundary.tsx](teamfit-frontend/src/components/common/ErrorBoundary.tsx) catches React errors
- Error messages centralized in `ERROR_MESSAGES` constant

## Known Issues & Workarounds

### React Version
Must use React 18.3.1 (not React 19.x) due to compatibility with current dependencies. The [package.json](teamfit-frontend/package.json) pins to `"react": "^18.3.1"`.

### Tailwind CSS Version
Must use Tailwind CSS v3 (not v4) as v4 has breaking changes. The [package.json](teamfit-frontend/package.json) pins to `"tailwindcss": "^3.4.18"` and [postcss.config.js](teamfit-frontend/postcss.config.js) uses the v3 format.

### TypeScript Import Syntax
Due to `verbatimModuleSyntax: true`, type-only imports must use `import type` to avoid "All imports are unused" errors:
```typescript
// Correct
import type { User, Team } from '@/types';
import { apiService } from '@/services/api';

// Incorrect - will cause compilation errors
import { User, Team } from '@/types';
```

## MCP Integration

[.mcp.json](.mcp.json) configures Supabase Model Context Protocol for database access. The configuration includes:
- Project reference: `qmidpbfnijcsiqowajkc`
- Authentication via Bearer token in headers
- HTTP-based MCP server at `https://mcp.supabase.com/mcp`

This enables Claude Code to interact with the Supabase database directly via MCP tools.
