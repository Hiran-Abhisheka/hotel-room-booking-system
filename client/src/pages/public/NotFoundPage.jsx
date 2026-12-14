// 404 page for unknown public routes, featuring the Moonstone ornament.
import { Link } from 'react-router-dom';
import { HOTEL_NAME } from '../../config.js';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { Moonstone } from '../../components/ornaments/Ornaments';
import { ArrowAction } from '../../components/ui/Button';
import Eyebrow from '../../components/ui/Eyebrow';
import './NotFoundPage.css';

export default function NotFoundPage() {
  useDocumentTitle(`Page not found · ${HOTEL_NAME}`);

  return (
    <div className="container not-found">
      <Moonstone size={108} className="not-found__ornament" />
      <Eyebrow>404 · Not found</Eyebrow>
      <p className="not-found__code" aria-hidden="true">
        404
      </p>
      <h1>
        That page has <em>checked out</em>
      </h1>
      <p className="lead">
        The link may be old, or the page may have moved. The coast is still where you left it.
      </p>
      <div className="not-found__actions">
        <ArrowAction as={Link} to="/">
          Return home
        </ArrowAction>
        <Link className="ghost-link" to="/rooms">
          Browse rooms
        </Link>
      </div>
    </div>
  );
}
