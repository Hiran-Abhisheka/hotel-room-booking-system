// Staff bookings view. There is no bookings service yet, so this page is an
// honest preview: it shows the table the real data will populate and says so.
import { useMemo, useState } from 'react';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import Badge from '../../components/ui/Badge';
import Card from '../../components/ui/Card';
import EmptyState from '../../components/ui/EmptyState';
import Field from '../../components/ui/Field';
import { IconTicket } from '../../components/ui/icons';
import './StaffBookingsPage.css';

const SAMPLE_BOOKINGS = [
  {
    id: 'BK-1042',
    guest: 'Amelia Hart',
    room: 'Harbour Suite',
    checkIn: '2026-12-14',
    checkOut: '2026-12-17',
    guests: 2,
    status: 'arriving',
    total: 1260,
  },
  {
    id: 'BK-1043',
    guest: 'Noah Lindqvist',
    room: 'Garden Deluxe',
    checkIn: '2026-12-12',
    checkOut: '2026-12-15',
    guests: 2,
    status: 'in-house',
    total: 780,
  },
  {
    id: 'BK-1044',
    guest: 'Priya Raman',
    room: 'Skyline Studio',
    checkIn: '2026-12-12',
    checkOut: '2026-12-13',
    guests: 1,
    status: 'departing',
    total: 310,
  },
  {
    id: 'BK-1045',
    guest: 'Tomas Weber',
    room: 'Atrium Double',
    checkIn: '2026-12-18',
    checkOut: '2026-12-21',
    guests: 2,
    status: 'confirmed',
    total: 555,
  },
  {
    id: 'BK-1046',
    guest: 'Grace Okafor',
    room: 'Family Loft',
    checkIn: '2026-12-20',
    checkOut: '2026-12-27',
    guests: 5,
    status: 'confirmed',
    total: 2660,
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
  arriving: 'gold',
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
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' }).format(
    new Date(`${value}T00:00:00`),
  );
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
          <p className="eyebrow">Front desk</p>
          <h1 id="bookings-title">Bookings</h1>
          <p className="text-muted">
            A preview of the reservations table. Live bookings arrive when the bookings service is
            built.
          </p>
        </div>
        <Badge tone="warning" dot>
          Sample data
        </Badge>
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
          <EmptyState icon={IconTicket} title="No bookings in this view">
            <p>Try a different filter.</p>
          </EmptyState>
        ) : (
          <div className="table-scroll">
            <table className="table">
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
                    <td>
                      <code>{booking.id}</code>
                    </td>
                    <td>{booking.guest}</td>
                    <td className="text-muted">{booking.room}</td>
                    <td>
                      {formatDay(booking.checkIn)} → {formatDay(booking.checkOut)}
                    </td>
                    <td>{booking.guests}</td>
                    <td>
                      <Badge tone={TONES[booking.status]}>{LABELS[booking.status]}</Badge>
                    </td>
                    <td>${booking.total.toLocaleString('en-US')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <p className="bookings-page__note text-muted">
        Booking management (create, move, cancel) is planned for a later day. Nothing on this page
        changes real data.
      </p>
    </section>
  );
}
