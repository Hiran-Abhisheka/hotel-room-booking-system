import { useEffect, useState } from 'react';
import './App.css';

// Read service URLs from Vite env vars so Docker and local runs can differ.
const SERVICES = [
  {
    name: 'Auth service',
    key: 'auth',
    url: import.meta.env.VITE_AUTH_URL || 'http://localhost:4001',
  },
  {
    name: 'Hotel API service',
    key: 'api',
    url: import.meta.env.VITE_API_URL || 'http://localhost:4002',
  },
  {
    name: 'Realtime service',
    key: 'realtime',
    url: import.meta.env.VITE_REALTIME_URL || 'http://localhost:4003',
  },
];

const initialStatuses = SERVICES.reduce((acc, service) => {
  acc[service.key] = { state: 'checking', message: 'Checking...' };
  return acc;
}, {});

function App() {
  const [statuses, setStatuses] = useState(initialStatuses);

  useEffect(() => {
    async function checkServices() {
      // Check all services in parallel so the page loads quickly.
      const checks = SERVICES.map(async (service) => {
        try {
          const response = await fetch(`${service.url}/health`);

          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }

          const data = await response.json();

          return {
            key: service.key,
            state: 'up',
            message: data.db ? `OK (${data.db})` : 'OK',
          };
        } catch (error) {
          return {
            key: service.key,
            state: 'down',
            message: error.message || 'Cannot reach service',
          };
        }
      });

      const results = await Promise.all(checks);

      setStatuses((current) => {
        const next = { ...current };
        results.forEach((result) => {
          next[result.key] = { state: result.state, message: result.message };
        });
        return next;
      });
    }

    checkServices();
  }, []);

  return (
    <main className="page">
      <div className="card">
        <p className="eyebrow">Day 1 scaffold</p>
        <h1>Hotel Room Booking System</h1>
        <p className="intro">
          This page checks the health endpoint of each backend service. Green means the service is
          reachable.
        </p>

        <ul className="status-list">
          {SERVICES.map((service) => {
            const status = statuses[service.key];
            return (
              <li key={service.key} className="status-item">
                <div>
                  <p className="service-name">{service.name}</p>
                  <p className="service-url">{service.url}/health</p>
                </div>
                <div className={`badge badge-${status.state}`}>
                  <span className="dot" aria-hidden="true" />
                  <span>{status.message}</span>
                </div>
              </li>
            );
          })}
        </ul>

        <p className="hint">
          Tip: start the full stack with <code>docker compose up --build</code>.
        </p>
      </div>
    </main>
  );
}

export default App;
