// Staff dashboard: time-of-day greeting in the hotel's time zone, honest
// dotted-outline "not available yet" stat cards (no invented figures), and
// quick links to portal tools.
import { Link } from 'react-router-dom';
import { HOTEL_TIMEZONE } from '../../config.js';
import { useAuth } from '../../context/AuthContext';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import Badge from '../../components/ui/Badge';
import Card from '../../components/ui/Card';
import Eyebrow from '../../components/ui/Eyebrow';
import { IconArrowRight, IconDashboard, IconTicket, IconUsers } from '../../components/ui/icons';
import './StaffDashboardPage.css';

const PENDING_STATS = [
  { label: 'Arrivals today', note: 'Connects to the Bookings service' },
  { label: 'Departures today', note: 'Connects to the Bookings service' },
  { label: 'Rooms available', note: 'Connects to the Hotel API service' },
  { label: 'Live updates', note: 'Connects to the Realtime service' },
];

function getTimeGreeting() {
  try {
    const hourText = new Intl.DateTimeFormat('en-GB', {
      timeZone: HOTEL_TIMEZONE,
      hour: 'numeric',
      hour12: false,
    }).format(new Date());
    const hour = Number(hourText);
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  } catch {
    return 'Good to see you';
  }
}

export default function StaffDashboardPage() {
  useDocumentTitle('Dashboard · Staff portal');
  const { user } = useAuth();
  const firstName = user?.name?.split(' ')[0] || 'team';

  return (
    <section className="staff-dashboard" aria-labelledby="dashboard-title">
      <header className="staff-dashboard__header">
        <div>
          <Eyebrow>Front desk</Eyebrow>
          <h1 id="dashboard-title">
            {getTimeGreeting()}, <em>{firstName}</em>.
          </h1>
          <p className="text-muted">
            Live hotel metrics are not available yet. They will populate once the rooms and
            bookings services are connected.
          </p>
        </div>
        <Badge tone="sample">Not available yet</Badge>
      </header>

      <div className="staff-stats">
        {PENDING_STATS.map((stat) => (
          <div key={stat.label} className="staff-stat--pending">
            <p className="staff-stat__label">{stat.label}</p>
            <p className="staff-stat__value">Not available yet</p>
            <p className="staff-stat__note">{stat.note}</p>
          </div>
        ))}
      </div>

      <div className="staff-dashboard__grid">
        <Card title="Quick actions">
          <ul className="quick-actions">
            <li>
              <Link to="/staff/bookings">
                <span className="quick-actions__icon" aria-hidden="true">
                  <IconTicket />
                </span>
                <span>
                  <strong>View bookings preview</strong>
                  <small>Arrivals, departures and sample stay schedule</small>
                </span>
                <IconArrowRight />
              </Link>
            </li>
            {user?.role === 'admin' ? (
              <li>
                <Link to="/staff/users">
                  <span className="quick-actions__icon" aria-hidden="true">
                    <IconUsers />
                  </span>
                  <span>
                    <strong>Manage staff users</strong>
                    <small>Create accounts, change roles, remove access</small>
                  </span>
                  <IconArrowRight />
                </Link>
              </li>
            ) : null}
            <li>
              <Link to="/status">
                <span className="quick-actions__icon" aria-hidden="true">
                  <IconDashboard />
                </span>
                <span>
                  <strong>Check service status</strong>
                  <small>Verify each backend service health endpoint</small>
                </span>
                <IconArrowRight />
              </Link>
            </li>
          </ul>
        </Card>

        <Card title="Upcoming modules">
          <ol className="staff-timeline">
            <li>
              <strong>Bookings</strong>
              <p>Search, create and manage guest reservations from this portal.</p>
            </li>
            <li>
              <strong>Room availability</strong>
              <p>Live availability from the hotel API instead of sample room data.</p>
            </li>
            <li>
              <strong>Real-time updates</strong>
              <p>New reservations appear automatically without refreshing.</p>
            </li>
          </ol>
        </Card>
      </div>
    </section>
  );
}
