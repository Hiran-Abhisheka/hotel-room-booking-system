// Public shell: skip link, header, a route-keyed animated main, and footer.
import { Outlet, useLocation } from 'react-router-dom';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';

export default function PublicLayout() {
  const { pathname } = useLocation();

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content" className="site-main" tabIndex={-1}>
        <div className="route-frame" key={pathname}>
          <Outlet />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
