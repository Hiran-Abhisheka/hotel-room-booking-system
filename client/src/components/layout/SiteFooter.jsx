// Public footer with explore links, contact placeholders and the discreet
// staff portal entry point.
import { Link } from 'react-router-dom';
import { HOTEL_NAME } from '../../config';
import './SiteFooter.css';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand-block">
          <p className="site-footer__brand">{HOTEL_NAME}</p>
          <p className="site-footer__note">
            A small harbour hotel with quiet rooms and a front desk that never closes. A university
            group project; room data is sample data until the hotel API is built.
          </p>
        </div>

        <nav className="site-footer__column" aria-label="Explore">
          <h2 className="site-footer__heading">Explore</h2>
          <Link to="/rooms">Rooms</Link>
          <Link to="/#experience">Experience</Link>
          <Link to="/#faq">FAQ</Link>
          <Link to="/status">Service status</Link>
        </nav>

        <div className="site-footer__column">
          <h2 className="site-footer__heading">Contact</h2>
          <p>Harbour Road, Meridian Quay</p>
          <p>Telephone: +44 (0)000 000 0000</p>
          <p>Email: stay@meridian.example</p>
          <p className="text-muted">Placeholders for the project build.</p>
        </div>
      </div>

      <div className="container site-footer__legal">
        <p>
          © {new Date().getFullYear()} {HOTEL_NAME}. All rights reserved.
        </p>
        <Link className="site-footer__staff-link" to="/staff/login">
          Staff login
        </Link>
      </div>
    </footer>
  );
}
