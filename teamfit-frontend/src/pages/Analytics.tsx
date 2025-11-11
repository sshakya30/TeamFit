import Layout from '@/components/common/Layout';
import EmptyState from '@/components/common/EmptyState';

export default function Analytics() {
  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
        <EmptyState
          icon="📊"
          title="No analytics data yet"
          description="Analytics will appear once you start running team activities"
        />
      </div>
    </Layout>
  );
}
