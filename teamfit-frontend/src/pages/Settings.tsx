import Layout from '@/components/common/Layout';

export default function Settings() {
  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Account Settings</h2>
          <p className="text-gray-600">Manage your account preferences and settings</p>
        </div>
      </div>
    </Layout>
  );
}
