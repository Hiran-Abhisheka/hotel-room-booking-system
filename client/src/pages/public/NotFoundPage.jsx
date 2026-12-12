// 404 page for unknown public routes.
import { Link } from 'react-router-dom';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import './NotFoundPage.css';

export default function NotFoundPage() {
  useDocumentTitle('Page not found · The Meridian Hotel');

  return (
    <div className="container not-found">
      <p className="not-found__code" aria-hidden="true">
        404
      </p>
      <h1>That page has checked out</h1>
      <p className="lead">
        The link may be old, or the page may have moved. The harbour is still where you left it.
      </p>
      <div className="not-found__actions">
        <Link className="btn btn--primary" to="/">
          Return home
        </Link>
        <Link className="btn btn--ghost" to="/rooms">
          Browse rooms
        </Link>
      </div>
    </div>
  );
}
