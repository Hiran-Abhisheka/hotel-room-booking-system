// Floating rounded header bar. An IntersectionObserver sentinel detects scroll
// without a scroll listener. Below 900px, opens a full-screen staggered menu.
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { HOTEL_NAME } from '../../config.js';
import { BrandMark } from '../ornaments/Ornaments';
import { ArrowAction } from '../ui/Button';
import { IconClose, IconLock, IconMenu } from '../ui/icons';
import ThemeToggle from './ThemeToggle';
import './SiteHeader.css';

const LINKS = [
  { to: '/', label: 'Home', end: true, nav: true },
  { to: '/rooms', label: 'Rooms', nav: true },
  { to: '/#experience', label: 'Experiences' },
  { to: '/#faq', label: 'FAQ' },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const sentinelRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting), {
      threshold: 0,
    });
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <div ref={sentinelRef} className="site-header__sentinel" aria-hidden="true" />
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
        <div className="site-header__inner">
          <Link to="/" className="site-header__brand">
            <BrandMark size={30} className="site-header__mark" />
            <span className="site-header__name">{HOTEL_NAME}</span>
          </Link>

          <div className="site-header__mobile-controls">
            <ThemeToggle />
            <button
              type="button"
              className="site-header__menu"
              aria-expanded={open}
              aria-controls="primary-navigation"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((current) => !current)}
            >
              {open ? <IconClose /> : <IconMenu />}
            </button>
          </div>

          <nav
            id="primary-navigation"
            className={`site-header__nav${open ? ' is-open' : ''}`}
            aria-label="Primary"
          >
            <div className="site-header__links">
              {LINKS.map((link, index) => (
                <div className="site-header__item" key={link.to} style={{ '--i': index }}>
                  {link.nav ? (
                    <NavLink
                      to={link.to}
                      end={link.end}
                      className={({ isActive }) =>
                        `site-header__link${isActive ? ' is-active' : ''}`
                      }
                    >
                      {link.label}
                    </NavLink>
                  ) : (
                    <Link to={link.to} className="site-header__link" onClick={() => setOpen(false)}>
                      {link.label}
                    </Link>
                  )}
                </div>
              ))}
              <div
                className="site-header__item site-header__mobile-only"
                style={{ '--i': LINKS.length }}
              >
                <Link to="/staff/login" className="site-header__link">
                  Staff login
                </Link>
              </div>
            </div>

            <div className="site-header__actions" style={{ '--i': LINKS.length + 1 }}>
              <Link to="/staff/login" className="site-header__staff">
                <IconLock />
                <span>Staff login</span>
              </Link>
              <ArrowAction as={Link} to="/rooms" size="sm">
                Book now
              </ArrowAction>
              <div className="site-header__desktop-toggle">
                <ThemeToggle />
              </div>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
