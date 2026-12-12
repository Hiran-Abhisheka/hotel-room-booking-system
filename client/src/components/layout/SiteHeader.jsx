// Public site header. A 1px sentinel above the sticky bar tells us when the
// page has scrolled (IntersectionObserver, not a scroll listener). The mobile
// menu locks scrolling and staggers its links in.
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { HOTEL_NAME } from '../../config';
import ThemeToggle from './ThemeToggle';
import { IconClose, IconMenu } from '../ui/icons';
import './SiteHeader.css';

const LINKS = [
  { to: '/rooms', label: 'Rooms', nav: true },
  { to: '/#experience', label: 'Experience' },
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
        <div className="container site-header__inner">
          <Link to="/" className="site-header__brand">
            <span className="site-header__monogram" aria-hidden="true">
              M
            </span>
            <span className="site-header__name">{HOTEL_NAME}</span>
          </Link>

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

          <nav
            id="primary-navigation"
            className={`site-header__nav${open ? ' is-open' : ''}`}
            aria-label="Primary"
          >
            {LINKS.map((link, index) => (
              <div className="site-header__item" key={link.to} style={{ '--i': index }}>
                {link.nav ? (
                  <NavLink
                    to={link.to}
                    className={({ isActive }) => `site-header__link${isActive ? ' is-active' : ''}`}
                  >
                    {link.label}
                  </NavLink>
                ) : (
                  <Link to={link.to} className="site-header__link">
                    {link.label}
                  </Link>
                )}
              </div>
            ))}

            <div className="site-header__actions">
              <ThemeToggle />
              <Link to="/rooms" className="btn btn--primary btn--sm">
                Book now
              </Link>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
