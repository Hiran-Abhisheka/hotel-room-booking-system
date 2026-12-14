// Route guard for the staff portal.
//   - loading   : show a full-page skeleton
//   - anonymous : redirect to /staff/login, remembering where they were going
//   - wrong role: render a friendly access-denied page (no redirect loop)
import { Link, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Moonstone } from '../components/ornaments/Ornaments';
import Eyebrow from '../components/ui/Eyebrow';
import Skeleton from '../components/ui/Skeleton';

export default function ProtectedRoute({ roles, children }) {
  const { status, user } = useAuth();
  const location = useLocation();

  if (status === 'loading') {
    return <Skeleton variant="page" label="Loading page" />;
  }

  if (status !== 'authenticated') {
    return <Navigate to="/staff/login" replace state={{ from: location }} />;
  }

  if (Array.isArray(roles) && roles.length > 0 && !roles.includes(user.role)) {
    return (
      <section className="forbidden" role="region" aria-labelledby="forbidden-title">
        <Moonstone size={76} />
        <Eyebrow>Restricted</Eyebrow>
        <h1 id="forbidden-title">Access denied</h1>
        <p className="lead">
          Your account does not have permission to view this page. Sign in with an administrator
          account or return to your dashboard.
        </p>
        <Link className="btn btn--primary btn--md" to="/staff">
          Back to dashboard
        </Link>
      </section>
    );
  }

  return children;
}
