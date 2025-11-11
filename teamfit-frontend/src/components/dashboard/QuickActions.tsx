import { Link } from 'react-router-dom';

export default function QuickActions() {
  const actions = [
    {
      title: 'Schedule Activity',
      description: 'Plan a new team-building event',
      icon: '📅',
      link: '/activities',
      color: 'bg-blue-500',
    },
    {
      title: 'Create Team',
      description: 'Set up a new team',
      icon: '👥',
      link: '/teams',
      color: 'bg-purple-500',
    },
    {
      title: 'View Analytics',
      description: 'Check engagement metrics',
      icon: '📊',
      link: '/analytics',
      color: 'bg-green-500',
    },
  ];

  return (
    <div className="card">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {actions.map((action) => (
          <Link
            key={action.title}
            to={action.link}
            className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:shadow-md transition-all group"
          >
            <div className={`${action.color} w-12 h-12 rounded-lg flex items-center justify-center text-2xl mb-3`}>
              {action.icon}
            </div>
            <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 mb-1">
              {action.title}
            </h3>
            <p className="text-sm text-gray-600">{action.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
