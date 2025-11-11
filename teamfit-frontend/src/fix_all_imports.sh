#!/bin/bash

# Fix services - read then write
for file in services/*.ts; do
  # Skip api.ts as it's already fixed
  if [[ "$file" == "services/api.ts" ]]; then
    continue
  fi
  
  # Fix type imports
  sed -i 's/^import {/import type {/' "$file"
  # Restore apiService import
  sed -i '1s/import type { apiService }/import { apiService }/' "$file"
done

# Fix type files
sed -i 's/^import { Activity }/import type { Activity }/' types/schedule.types.ts
sed -i 's/, Team, TeamMember/, type Team, type TeamMember/' types/schedule.types.ts

# Fix utils/constants.ts
sed -i 's/^import { SelectOption }/import type { SelectOption }/' utils/constants.ts
sed -i 's/{ TeamType, WorkStyle, ActivityCategory, ActivityComplexity, ActivityDuration }/type { TeamType, WorkStyle, ActivityCategory, ActivityComplexity, ActivityDuration }/' utils/constants.ts

# Fix components/common/Layout.tsx
sed -i 's/^import { ReactNode }/import type { ReactNode }/' components/common/Layout.tsx

# Fix components/dashboard/UpcomingActivities.tsx
sed -i 's/^import { ScheduledEvent }/import type { ScheduledEvent }/' components/dashboard/UpcomingActivities.tsx

# Fix pages/Dashboard.tsx  
sed -i 's/{ ScheduledEvent }/type { ScheduledEvent }/' pages/Dashboard.tsx

# Fix App.tsx - remove unused imports
sed -i '/SignedIn, SignedOut/d' App.tsx

# Fix unused imports in dateUtils.ts
sed -i 's/formatRelative,//' utils/dateUtils.ts
sed -i 's/isThisMonth,//' utils/dateUtils.ts
sed -i 's/startOfDay,//' utils/dateUtils.ts
sed -i 's/endOfDay,//' utils/dateUtils.ts
sed -i 's/addWeeks,//' utils/dateUtils.ts
sed -i 's/addMonths,//' utils/dateUtils.ts
sed -i 's/subWeeks,//' utils/dateUtils.ts
sed -i 's/subMonths,//' utils/dateUtils.ts

# Fix helpers.ts NodeJS namespace issue
sed -i 's/NodeJS.Timeout/ReturnType<typeof setTimeout>/' utils/helpers.ts

echo "All imports fixed!"
