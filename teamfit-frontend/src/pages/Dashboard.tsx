import { useState, useEffect } from 'react';
import Layout from '@/components/common/Layout';
import StatsCard from '@/components/dashboard/StatsCard';
import UpcomingActivities from '@/components/dashboard/UpcomingActivities';
import QuickActions from '@/components/dashboard/QuickActions';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import type { ScheduledEvent } from '@/types';

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [upcomingEvents, setUpcomingEvents] = useState<ScheduledEvent[]>([]);

  useEffect(() => {
    // Simulate data fetch
    setTimeout(() => {
      setUpcomingEvents([]);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <Layout>
        <LoadingSpinner size="lg" className="py-20" />
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with your teams.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Total Teams"
            value="0"
            icon="👥"
            trend={{ value: 0, isPositive: true }}
          />
          <StatsCard
            title="Upcoming Activities"
            value="0"
            icon="📅"
            trend={{ value: 0, isPositive: true }}
          />
          <StatsCard
            title="Avg Satisfaction"
            value="0.0"
            icon="⭐"
          />
          <StatsCard
            title="Active Users"
            value="0"
            icon="👤"
          />
        </div>

        {/* Quick Actions */}
        <QuickActions />

        {/* Upcoming Activities */}
        <UpcomingActivities events={upcomingEvents} />
      </div>
    </Layout>
  );
}
