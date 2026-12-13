// Staff bookings view. There is no bookings service yet, so this page is an
// honest preview using the shared Card, Badge, Avatar, EmptyState and responsive
// labelled-cards table pattern.
import { useMemo, useState } from 'react';
import { PRICE_NOTE } from '../../content/siteContent';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { parseISODate } from '../../utils/dates';
import { formatPrice } from '../../utils/format';
import Avatar from '../../components/ui/Avatar';
import Badge from '../../components/ui/Badge';
import Card from '../../components/ui/Card';
import EmptyState from '../../components/ui/EmptyState';
import Eyebrow from '../../components/ui/Eyebrow';
import Field from '../../components/ui/Field';
import './StaffBookingsPage.css';

const SAMPLE_BOOKINGS = [
  {
    id: 'BK-1042',
    guest: 'Amelia Hart',
    room: 'Sapphire Ocean Suite',
    checkIn: '2026-12-14',
    checkOut: '2026-12-17',
    guests: 2,
    status: 'arriving',
    total: 480,
  },
  {
    id: 'BK-1043',
    guest: 'Noah Lindqvist',
    room: 'Cinnamon Deluxe',
    checkIn: '2026-12-12',
    checkOut: '2026-12-15',
    guests: 2,
    status: 'in-house',
    total: 270,
  },
  {
    id: 'BK-1044',
    guest: 'Priya Raman',
    room: 'Monsoon Loft',
    checkIn: '2026-12-12',
    checkOut: '2026-12-13',
    guests: 1,
    status: 'departing',
    total: 105,
  },
  {
    id: 'BK-1045',
    guest: 'Tomas Weber',
    room: 'Verandah Twin',
    checkIn: '2026-12-18',
    checkOut: '2026-12-21',
    guests: 2,
    status: 'confirmed',
    total: 225,
  },
  {
    id: 'BK-1046',
    guest: 'Grace Okafor',
    room: 'Tea Estate Family Room',
    checkIn: '2026-12-20',
    checkOut: '2026-12-27',
    guests: 5,
    status: 'confirmed',
    total: 875,
  },
];

const FILTERS = [
  { value: '', label: 'All bookings' },
  { value: 'arriving', label: 'Arriving today' },
  { value: 'in-house', label: 'In house' },
  { value: 'departing', label: 'Departing today' },
  { value: 'confirmed', label: 'Confirmed' },
];

const TONES = {
  arriving: 'saffron',
  'in-house': 'success',
  departing: 'warning',
  confirmed: 'neutral',
};

const LABELS = {
  arriving: 'Arriving',
  'in-house': 'In house',
  departing: 'Departing',
  confirmed: 'Confirmed',
};

function formatDay(value) {
  const date = parseISODate(value);
  if (!date) return '—';

  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  }).format(date);
}

export default function StaffBookingsPage() {
  useDocumentTitle('Bookings · Staff portal');
  const [filter, setFilter] = useState('');

  const rows = useMemo(
    () => SAMPLE_BOOKINGS.filter((booking) => !filter || booking.status === filter),
    [filter],
  );

  return (
    <section className="bookings-page" aria-labelledby="bookings-title">
      <header className="bookings-page__header">
        <div>
          <Eyebrow>Front desk</Eyebrow>
          <h1 id="bookings-title">Bookings</h1>
          <p className="text-muted">
            A preview of the reservations table. Live bookings arrive when the bookings service is
            built.
          </p>
        </div>
        <Badge tone="sample">Sample data</Badge>
      </header>

      <Card className="bookings-page__filters" title="Filter">
        <Field label="Show">
          {(props) => (
            <select
              {...props}
              className="select"
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
            >
              {FILTERS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          )}
        </Field>
      </Card>

      <Card className="bookings-page__table-card">
        {rows.length === 0 ? (
          <EmptyState title="No bookings in this view">
            <p>Try a different status filter.</p>
          </EmptyState>
        ) : (
          <div className="table-scroll">
            <table className="table table--cards">
              <caption className="sr-only">
                Sample bookings. {rows.length} shown. This is illustrative data.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Reference</th>
                  <th scope="col">Guest</th>
                  <th scope="col">Room</th>
                  <th scope="col">Stay</th>
                  <th scope="col">Guests</th>
                  <th scope="col">Status</th>
                  <th scope="col">Total</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((booking) => (
                  <tr key={booking.id}>
                    <td data-label="Reference">
                      <code>{booking.id}</code>
                    </td>
                    <td data-label="Guest">
                      <span className="bookings-page__guest">
                        <Avatar name={booking.guest} size="sm" />
                        <span>{booking.guest}</span>
                      </span>
                    </td>
                    <td data-label="Room" className="text-muted">
                      {booking.room}
                    </td>
                    <td data-label="Stay" className="tabular-nums">
                      {formatDay(booking.checkIn)} → {formatDay(booking.checkOut)}
                    </td>
                    <td data-label="Guests" className="tabular-nums">
                      {booking.guests}
                    </td>
                    <td data-label="Status">
                      <Badge tone={TONES[booking.status]}>{LABELS[booking.status]}</Badge>
                    </td>
                    <td data-label="Total" className="tabular-nums">
                      {formatPrice(booking.total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <p className="bookings-page__note text-muted">
        {PRICE_NOTE} Booking management (create, move, cancel) is planned for a later day.
      </p>
    </section>
  );
}
