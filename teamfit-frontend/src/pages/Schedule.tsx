import Layout from '@/components/common/Layout';
import EmptyState from '@/components/common/EmptyState';

export default function Schedule() {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Schedule</h1>
          <button className="btn-primary">Schedule Activity</button>
        </div>
        <EmptyState
          icon="📅"
          title="No scheduled activities"
          description="Plan your first team-building event"
        />
      </div>
    </Layout>
  );
}
