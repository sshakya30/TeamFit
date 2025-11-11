# TeamFit Frontend - AI-Powered Team Building Platform

A modern React application built with TypeScript, Vite, and Tailwind CSS for managing team-building activities with AI-powered recommendations.

## 🚀 Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Clerk** - Authentication
- **React Router v6** - Navigation
- **React Query** - Data fetching
- **React Hook Form** - Form management
- **Recharts** - Charts and analytics
- **date-fns** - Date utilities
- **React Hot Toast** - Notifications
- **Axios** - HTTP client

## 📦 Getting Started

### Prerequisites

- Node.js 18+ installed
- Clerk account (for authentication)
- Backend API running (optional for development)

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**

   Edit `.env.local` and add your Clerk publishable key:
   ```env
   VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
   ```

   Get your Clerk keys from: https://dashboard.clerk.com

3. **Start development server:**
   ```bash
   npm run dev
   ```

   The app will open at http://localhost:5173

## 🏗️ Project Structure

```
src/
├── components/
│   ├── auth/         # Authentication components
│   ├── common/       # Reusable components
│   ├── dashboard/    # Dashboard components
│   ├── teams/        # Team management
│   ├── activities/   # Activity library
│   ├── scheduling/   # Scheduling
│   ├── feedback/     # Feedback
│   └── billing/      # Billing
├── pages/            # Page components
├── services/         # API service layer
├── hooks/            # Custom React hooks
├── contexts/         # React context providers
├── types/            # TypeScript types
├── utils/            # Utility functions
└── styles/           # Global styles
```

## ✅ Features Implemented

- ✅ Authentication with Clerk
- ✅ Protected routes
- ✅ Responsive layout
- ✅ Dashboard with stats
- ✅ Navigation system
- ✅ API service layer
- ✅ Type system
- ✅ Utility functions

## 🔨 Available Scripts

```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## 🎨 Design System

### Colors
- Primary: Indigo (indigo-600)
- Secondary: Purple (purple-600)
- Success: Green (green-500)
- Warning: Yellow (yellow-500)
- Error: Red (red-500)

### Common Classes
- `btn-primary` - Primary button
- `btn-secondary` - Secondary button
- `btn-outline` - Outline button
- `card` - Card container
- `badge` - Badge component

## 📄 License

MIT
