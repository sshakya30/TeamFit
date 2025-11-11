import Layout from '@/components/common/Layout';
import EmptyState from '@/components/common/EmptyState';

export default function Activities() {
  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Activity Library</h1>
          <p className="text-gray-600 mt-1">Browse and schedule team-building activities</p>
        </div>
        <EmptyState
          icon="🎯"
          title="Activity library coming soon"
          description="We're building an amazing collection of team-building activities for you"
        />
      </div>
    </Layout>
  );
}
