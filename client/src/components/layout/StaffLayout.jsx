// Staff portal workspace shell: deep forest sidebar (drawer below 1024px),
// cream content area, topbar with page title, theme toggle, user menu and logout.
import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { HOTEL_NAME } from '../../config.js';
import { ROLE_LABELS } from '../../constants/roles';
import { useAuth } from '../../context/AuthContext';
import { BrandMark } from '../ornaments/Ornaments';
import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';
import IconButton from '../ui/IconButton';
import {
  IconClose,
  IconDashboard,
  IconLogOut,
  IconMenu,
  IconTicket,
  IconUsers,
} from '../ui/icons';
import ThemeToggle from './ThemeToggle';
import './StaffLayout.css';

const LINKS = [
  { to: '/staff', label: 'Dashboard', icon: IconDashboard, end: true },
  { to: '/staff/bookings', label: 'Bookings', icon: IconTicket },
  { to: '/staff/users', label: 'Users', icon: IconUsers, adminOnly: true },
];

const TITLES = {
  '/staff': 'Dashboard',
  '/staff/bookings': 'Bookings',
  '/staff/users': 'Staff users',
};

export default function StaffLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!drawerOpen) return undefined;
    function onKeyDown(event) {
      if (event.key === 'Escape') setDrawerOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  function handleLogout() {
    logout();
    navigate('/staff/login', { replace: true });
  }

  const visible = LINKS.filter((link) => !link.adminOnly || user?.role === 'admin');
  const pageTitle = TITLES[location.pathname] || 'Staff portal';

  return (
    <div className="staff-shell">
      <div
        className={`staff-backdrop${drawerOpen ? ' is-open' : ''}`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />

      <aside className={`staff-sidebar${drawerOpen ? ' is-open' : ''}`} aria-label="Sidebar">
        <div className="staff-sidebar__top">
          <Link to="/staff" className="staff-sidebar__brand">
            <BrandMark size={28} />
            <span>
              <span className="staff-sidebar__wordmark">{HOTEL_NAME}</span>
              <span className="staff-sidebar__tagline">Staff portal</span>
            </span>
          </Link>
          <IconButton
            label="Close navigation"
            className="staff-sidebar__close"
            onClick={() => setDrawerOpen(false)}
          >
            <IconClose />
          </IconButton>
        </div>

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
        </div>
      </aside>

      <div className="staff-workspace">
        <header className="staff-topbar">
          <div className="staff-topbar__left">
            <IconButton
              label="Open navigation"
              className="staff-topbar__menu"
              onClick={() => setDrawerOpen(true)}
            >
              <IconMenu />
            </IconButton>
            <p className="staff-topbar__title">{pageTitle}</p>
          </div>

          <div className="staff-topbar__right">
            <ThemeToggle />
            <div className="staff-topbar__user">
              <Avatar name={user?.name} size="sm" />
              <div className="staff-topbar__user-meta">
                <strong>{user?.name}</strong>
                <Badge tone={user?.role === 'admin' ? 'saffron' : 'neutral'}>
                  {ROLE_LABELS[user?.role] || user?.role}
                </Badge>
              </div>
            </div>
            <IconButton label="Sign out" onClick={handleLogout}>
              <IconLogOut />
            </IconButton>
          </div>
        </header>

        <main className="staff-main" id="staff-content">
          <div className="staff-main__inner">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
