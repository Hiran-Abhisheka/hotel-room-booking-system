// Service status page, moved from the Day 1 scaffold. It calls each service's
// /health endpoint with plain fetch and never requires a login.
import { useCallback, useEffect, useState } from 'react';
import { AUTH_URL, API_URL, HOTEL_NAME, REALTIME_URL } from '../../config.js';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Eyebrow from '../../components/ui/Eyebrow';
import Skeleton from '../../components/ui/Skeleton';
import './StatusPage.css';

const SERVICES = [
  { name: 'Auth service', url: AUTH_URL },
  { name: 'Hotel API service', url: API_URL },
  { name: 'Realtime service', url: REALTIME_URL },
];

function initialState() {
  return SERVICES.map((service) => ({ ...service, state: 'checking', message: 'Checking…' }));
}

export default function StatusPage() {
  useDocumentTitle(`Service status · ${HOTEL_NAME}`);
  const [services, setServices] = useState(initialState);
  const [checkedAt, setCheckedAt] = useState(null);

  const check = useCallback(async () => {
    setServices(initialState());

    const results = await Promise.all(
      SERVICES.map(async (service) => {
        try {
          const response = await fetch(`${service.url}/health`);

          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }

          const data = await response.json();

          return {
            ...service,
            state: 'up',
            message: data.db ? `OK · database ${data.db}` : 'OK',
          };
        } catch (error) {
          return {
            ...service,
            state: 'down',
            message: error.message || 'Cannot reach service',
          };
        }
      }),
    );

    setServices(results);
    setCheckedAt(new Date());
  }, []);

  useEffect(() => {
    check();
  }, [check]);

  return (
    <div className="container status-page">
      <header className="status-page__header">
        <div>
          <Eyebrow>Operations</Eyebrow>
          <h1>
            Service <em>status</em>
          </h1>
          <p className="lead">
            A direct check of each backend service’s <code>/health</code> endpoint. This page is
            public on purpose.
          </p>
        </div>
        <Button variant="secondary" onClick={check}>
          Check again
        </Button>
      </header>

      <ul className="status-list">
        {services.map((service) => (
          <li key={service.url}>
            <Card className="status-card">
              <div className="status-card__row">
                <div>
                  <h2 className="status-card__name">{service.name}</h2>
                  <p className="status-card__url">{service.url}/health</p>
                </div>
                {service.state === 'checking' ? (
                  <Skeleton variant="text" />
                ) : (
                  <Badge tone={service.state === 'up' ? 'success' : 'danger'} dot>
                    {service.message}
                  </Badge>
                )}
              </div>
            </Card>
          </li>
        ))}
      </ul>

      <p className="status-page__checked">
        {checkedAt ? `Last checked at ${checkedAt.toLocaleTimeString()}` : 'Checking services…'}
      </p>
    </div>
  );
}
