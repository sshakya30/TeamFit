import { Link } from 'react-router-dom';
import type { ScheduledEvent } from '@/types';
import { getFriendlyDate } from '@/utils/dateUtils';
import EmptyState from '../common/EmptyState';

interface UpcomingActivitiesProps {
  events: ScheduledEvent[];
}

export default function UpcomingActivities({ events }: UpcomingActivitiesProps) {
  if (events.length === 0) {
    return (
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Activities</h2>
        <EmptyState
          icon="📅"
          title="No upcoming activities"
          description="Schedule your first team activity to get started"
          action={
            <Link to="/activities" className="btn-primary">
              Browse Activities
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Upcoming Activities</h2>
        <Link to="/schedule" className="text-sm text-primary-600 hover:text-primary-700">
          View all →
        </Link>
      </div>
      <div className="space-y-3">
        {events.slice(0, 5).map((event) => (
          <div
            key={event.id}
            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className="flex-1">
              <p className="font-medium text-gray-900">{event.title}</p>
              <p className="text-sm text-gray-600">
                {getFriendlyDate(event.scheduledDate)} • {event.participants.length} participants
              </p>
            </div>
            <span className="badge badge-info">{event.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
