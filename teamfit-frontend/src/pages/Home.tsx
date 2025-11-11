import { Link } from 'react-router-dom';
import { useAuth } from '@clerk/clerk-react';

export default function Home() {
  const { isSignedIn } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-10">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-primary-600">TeamFit</div>
            <div className="space-x-4">
              {isSignedIn ? (
                <Link to="/dashboard" className="btn-primary">
                  Go to Dashboard
                </Link>
              ) : (
                <>
                  <Link to="/sign-in" className="btn-outline">
                    Sign In
                  </Link>
                  <Link to="/sign-up" className="btn-primary">
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Build Better Teams with
            <span className="text-primary-600"> AI-Powered</span>
            <br />
            Team Building
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            TeamFit profiles your team's personalities and work styles to automatically generate
            customized team-building activities. Say goodbye to generic icebreakers.
          </p>
          <div className="flex justify-center space-x-4">
            <Link to="/sign-up" className="btn-primary text-lg px-8 py-4">
              Start Free Trial
            </Link>
            <button className="btn-outline text-lg px-8 py-4">
              Watch Demo
            </button>
          </div>

          {/* Features Grid */}
          <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-left">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                AI-Powered Recommendations
              </h3>
              <p className="text-gray-600">
                Our AI analyzes team preferences to suggest the perfect activities for your group.
              </p>
            </div>

            <div className="card text-left">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Track Engagement
              </h3>
              <p className="text-gray-600">
                Monitor participation rates and satisfaction scores to improve team cohesion.
              </p>
            </div>

            <div className="card text-left">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Easy Scheduling
              </h3>
              <p className="text-gray-600">
                Schedule activities with built-in calendar integration and automatic reminders.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
