// Room detail page. The booking form is local only: it validates the dates and
// carries them to the confirmation page, which plainly says that no reservation
// has been created yet. The rooms API arrives on Day 4-9.
import { useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { findRoomType } from '../../services/publicRooms';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import useReveal from '../../hooks/useReveal';
import { formatCurrency, formatDate, toIsoDate } from '../../utils/format';
import { buildRoomsPath, nightsBetween, validateBookingSearch } from '../../utils/validators';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import Field from '../../components/ui/Field';
import RoomArt from '../../components/RoomArt';
import { IconBed, IconCheck, IconUsers } from '../../components/ui/icons';
import './RoomDetailPage.css';

function defaultDates() {
  const start = new Date();
  start.setDate(start.getDate() + 1);
  const end = new Date();
  end.setDate(end.getDate() + 3);
  return { checkIn: toIsoDate(start), checkOut: toIsoDate(end) };
}

export default function RoomDetailPage() {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const room = findRoomType(slug);

  useDocumentTitle(`${room ? room.name : 'Room not found'} · The Meridian Hotel`);
  useReveal();

  const [values, setValues] = useState(() => ({
    checkIn: params.get('checkIn') || defaultDates().checkIn,
    checkOut: params.get('checkOut') || defaultDates().checkOut,
    guests: params.get('guests') || '2',
  }));
  const [errors, setErrors] = useState({});

  if (!room) {
    return (
      <div className="container room-detail">
        <EmptyState
          title="That room does not exist"
          action={
            <Button as={Link} to="/rooms">
              Back to all rooms
            </Button>
          }
        >
          <p>The room may have been renamed. Browse the current rooms instead.</p>
        </EmptyState>
      </div>
    );
  }

  const nights = nightsBetween(values.checkIn, values.checkOut);
  const total = nights > 0 ? nights * room.pricePerNight : 0;

  function update(field) {
    return (event) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));
    };
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = validateBookingSearch(values);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      return;
    }

    const next = new URLSearchParams({
      room: room.slug,
      checkIn: values.checkIn,
      checkOut: values.checkOut,
      guests: String(values.guests),
    });

    navigate(`/booking/confirmation?${next.toString()}`);
  }

  return (
    <div className="container room-detail">
      <nav className="room-detail__breadcrumb" aria-label="Breadcrumb">
        <Link to="/rooms">Rooms</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{room.name}</span>
      </nav>

      <div className="room-detail__layout">
        <div className="room-detail__main">
          <RoomArt slug={room.slug} category={room.name} className="room-detail__art" />

          <header className="room-detail__header" data-reveal>
            <div>
              <p className="eyebrow">Room &amp; suite</p>
              <h1>{room.name}</h1>
            </div>
            <p className="room-detail__price">
              {formatCurrency(room.pricePerNight)}
              <small> / night</small>
            </p>
          </header>

          <p className="lead room-detail__lead">{room.description}</p>

          <ul className="room-detail__facts">
            <li>
              <IconUsers /> Up to {room.capacity} {room.capacity === 1 ? 'guest' : 'guests'}
            </li>
            <li>
              <IconBed /> {room.size} m²
            </li>
            <li>
              <IconCheck /> Breakfast included
            </li>
            <li>
              <IconCheck /> Free cancellation up to 48 hours
            </li>
          </ul>

          <section className="room-detail__section" aria-labelledby="amenities-title" data-reveal>
            <h2 id="amenities-title">In the room</h2>
            <ul className="room-detail__amenities">
              {room.amenities.map((amenity) => (
                <li key={amenity}>
                  <IconCheck /> {amenity}
                </li>
              ))}
            </ul>
          </section>

          <p className="room-detail__note">
            <Badge tone="warning" dot>
              Sample data
            </Badge>{' '}
            Room details are illustrative until the hotel API is connected. The form below does not
            create a real reservation.
          </p>
        </div>

        <aside className="room-detail__booking" aria-labelledby="booking-title">
          <h2 id="booking-title">Estimate your stay</h2>
          <p className="text-muted">
            Choose your dates to see an estimated total. Online booking opens soon.
          </p>

          <form className="room-detail__form" onSubmit={handleSubmit} noValidate>
            <Field label="Check in" error={errors.checkIn}>
              {(props) => (
                <input
                  {...props}
                  className="input"
                  type="date"
                  value={values.checkIn}
                  onChange={update('checkIn')}
                />
              )}
            </Field>
            <Field label="Check out" error={errors.checkOut}>
              {(props) => (
                <input
                  {...props}
                  className="input"
                  type="date"
                  value={values.checkOut}
                  onChange={update('checkOut')}
                />
              )}
            </Field>
            <Field label="Guests" error={errors.guests}>
              {(props) => (
                <select
                  {...props}
                  className="select"
                  value={values.guests}
                  onChange={update('guests')}
                >
                  {Array.from({ length: room.capacity }, (_, index) => index + 1).map((count) => (
                    <option key={count} value={count}>
                      {count} {count === 1 ? 'guest' : 'guests'}
                    </option>
                  ))}
                </select>
              )}
            </Field>

            <dl className="room-detail__summary">
              <div>
                <dt>
                  {formatCurrency(room.pricePerNight)} × {nights}{' '}
                  {nights === 1 ? 'night' : 'nights'}
                </dt>
                <dd>{formatCurrency(total)}</dd>
              </div>
              <div>
                <dt>Estimated total</dt>
                <dd>{formatCurrency(total)}</dd>
              </div>
            </dl>

            <Button type="submit" fullWidth>
              Continue
            </Button>
          </form>

          <p className="room-detail__dates">
            {nights > 0
              ? `${formatDate(values.checkIn)} → ${formatDate(values.checkOut)}`
              : 'Choose valid dates to see a total.'}
          </p>

          <Link className="room-detail__change" to={buildRoomsPath(values)}>
            Compare other rooms
          </Link>
        </aside>
      </div>
    </div>
  );
}
