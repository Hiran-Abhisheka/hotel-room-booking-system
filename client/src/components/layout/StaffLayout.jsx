// Staff portal shell: sidebar navigation, theme toggle, signed-in user and a
// logout action. Admin-only links are hidden for receptionists.
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROLE_LABELS } from '../../constants/roles';
import ThemeToggle from './ThemeToggle';
import { IconDashboard, IconLogOut, IconTicket, IconUsers } from '../ui/icons';
import './StaffLayout.css';

const LINKS = [
  { to: '/staff', label: 'Dashboard', icon: IconDashboard, end: true },
  { to: '/staff/bookings', label: 'Bookings', icon: IconTicket },
  { to: '/staff/users', label: 'Staff accounts', icon: IconUsers, adminOnly: true },
];

export default function StaffLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/staff/login', { replace: true });
  }

  const visible = LINKS.filter((link) => !link.adminOnly || user?.role === 'admin');

  return (
    <div className="staff-shell">
      <aside className="staff-sidebar">
        <Link to="/staff" className="staff-sidebar__brand">
          <span className="staff-sidebar__monogram" aria-hidden="true">
            M
          </span>
          <span>
            <span className="staff-sidebar__wordmark">The Meridian</span>
            <span className="staff-sidebar__tagline">Staff portal</span>
          </span>
        </Link>

        <nav className="staff-nav" aria-label="Staff">
          {visible.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => `staff-nav__link${isActive ? ' is-active' : ''}`}
            >
              <link.icon />
              <span>{link.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="staff-sidebar__footer">
          <Link to="/" className="staff-nav__link">
            <IconTicket />
            <span>Public site</span>
          </Link>

          <div className="staff-sidebar__user">
            <div className="staff-sidebar__identity">
              <span className="staff-sidebar__avatar" aria-hidden="true">
                {user?.name?.slice(0, 1).toUpperCase() || '?'}
              </span>
              <span className="staff-sidebar__user-meta">
                <strong>{user?.name}</strong>
                <small>{ROLE_LABELS[user?.role] || user?.role}</small>
              </span>
            </div>
            <div className="staff-sidebar__user-actions">
              <ThemeToggle />
              <button
                type="button"
                className="icon-btn"
                onClick={handleLogout}
                aria-label="Sign out"
              >
                <IconLogOut />
              </button>
            </div>
          </div>
        </div>
      </aside>

      <main className="staff-main" id="staff-content">
        <div className="staff-main__inner">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
