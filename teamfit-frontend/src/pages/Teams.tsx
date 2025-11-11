import Layout from '@/components/common/Layout';
import EmptyState from '@/components/common/EmptyState';

export default function Teams() {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Teams</h1>
          <button className="btn-primary">Create Team</button>
        </div>
        <EmptyState
          icon="👥"
          title="No teams yet"
          description="Create your first team to get started with team-building activities"
          action={
            <button className="btn-primary">Create Your First Team</button>
          }
        />
      </div>
    </Layout>
  );
}
