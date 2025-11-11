import Layout from '@/components/common/Layout';

export default function Billing() {
  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">Billing & Subscription</h1>
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Current Plan</h2>
          <p className="text-gray-600">Free Trial - 14 days remaining</p>
          <button className="btn-primary mt-4">Upgrade to Pro</button>
        </div>
      </div>
    </Layout>
  );
}
