// Staff dashboard. The numbers are placeholders until bookings are built, and
// the page says so rather than presenting sample numbers as live data.
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import Badge from '../../components/ui/Badge';
import Card from '../../components/ui/Card';
import { IconArrowRight, IconTicket, IconUsers } from '../../components/ui/icons';
import './StaffDashboardPage.css';

const SAMPLE_STATS = [
  { label: 'Arrivals today', value: '12', note: 'sample' },
  { label: 'Departures today', value: '8', note: 'sample' },
  { label: 'Rooms occupied', value: '76%', note: 'sample' },
  { label: 'Open requests', value: '3', note: 'sample' },
];

export default function StaffDashboardPage() {
  useDocumentTitle('Dashboard · Staff portal');
  const { user } = useAuth();

  return (
    <section className="staff-dashboard" aria-labelledby="dashboard-title">
      <header className="staff-dashboard__header">
        <div>
          <p className="eyebrow">Front desk</p>
          <h1 id="dashboard-title">Good to see you, {user?.name?.split(' ')[0]}.</h1>
          <p className="text-muted">
            A quick view of the day. Booking figures will become live once the hotel API and
            bookings service are connected.
          </p>
        </div>
        <Badge tone="warning" dot>
          Sample figures
        </Badge>
      </header>

      <div className="staff-stats">
        {SAMPLE_STATS.map((stat) => (
          <Card key={stat.label} className="staff-stat">
            <p className="staff-stat__label">{stat.label}</p>
            <p className="staff-stat__value">{stat.value}</p>
            <p className="staff-stat__note">{stat.note} data</p>
          </Card>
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
                  <strong>View bookings</strong>
                  <small>Arrivals, departures and in-house guests</small>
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
                    <strong>Manage staff accounts</strong>
                    <small>Create accounts, change roles, remove access</small>
                  </span>
                  <IconArrowRight />
                </Link>
              </li>
            ) : null}
            <li>
              <Link to="/status">
                <span className="quick-actions__icon" aria-hidden="true">
                  <IconTicket />
                </span>
                <span>
                  <strong>Check service status</strong>
                  <small>See whether each backend service is reachable</small>
                </span>
                <IconArrowRight />
              </Link>
            </li>
          </ul>
        </Card>

        <Card title="What is next">
          <ol className="staff-timeline">
            <li>
              <strong>Bookings</strong>
              <p>Search, create and manage reservations from this portal.</p>
            </li>
            <li>
              <strong>Room availability</strong>
              <p>Live availability from the hotel API instead of sample room data.</p>
            </li>
            <li>
              <strong>Real-time updates</strong>
              <p>New bookings appear without refreshing the page.</p>
            </li>
          </ol>
        </Card>
      </div>
    </section>
  );
}
