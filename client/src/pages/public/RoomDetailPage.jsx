// Room detail page. The booking form is local only: it validates the dates in
// Sri Lanka time and carries them to the confirmation preview page.
import { useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { HOTEL_NAME } from '../../config.js';
import { CHECK_TIMES, PRICE_NOTE, TAX_NOTE, TIMEZONE_NOTE } from '../../content/siteContent';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import useReveal from '../../hooks/useReveal';
import { findRoomType } from '../../services/publicRooms';
import { addDays, getHotelToday, nightsBetween } from '../../utils/dates';
import { formatDate, formatPrice } from '../../utils/format';
import { buildRoomsPath, validateBookingSearch } from '../../utils/validators';
import Photo from '../../components/Photo';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import Eyebrow from '../../components/ui/Eyebrow';
import Field from '../../components/ui/Field';
import { IconBed, IconCheck, IconUsers } from '../../components/ui/icons';
import './RoomDetailPage.css';

function defaultDates() {
  const today = getHotelToday();
  return { checkIn: addDays(today, 1), checkOut: addDays(today, 3) };
}

export default function RoomDetailPage() {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const room = findRoomType(slug);
  const today = getHotelToday();

  useDocumentTitle(`${room ? room.name : 'Room not found'} · ${HOTEL_NAME}`);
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
      const nextValue = event.target.value;
      setValues((current) => {
        if (field === 'checkIn' && nextValue && current.checkOut <= nextValue) {
          return { ...current, checkIn: nextValue, checkOut: addDays(nextValue, 2) };
        }
        return { ...current, [field]: nextValue };
      });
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
        <div>
          <Photo
            name={room.photo}
            alt={room.photoAlt}
            ratio="16/9"
            variant="room"
            className="room-detail__photo"
          />

          <header className="room-detail__header" data-reveal>
            <div>
              <Eyebrow>Room &amp; suite</Eyebrow>
              <h1>{room.name}</h1>
            </div>
            <p className="room-detail__price">
              {formatPrice(room.pricePerNight)}
              <small> / night</small>
            </p>
          </header>

          <p className="room-detail__note">{PRICE_NOTE}</p>
          <p className="lead room-detail__lead">{room.description}</p>

          <ul className="room-detail__facts">
            <li>
              <IconUsers /> Up to {room.capacity} {room.capacity === 1 ? 'guest' : 'guests'}
            </li>
            <li>
              <IconBed /> {room.bedType} · {room.size} m²
            </li>
            <li>
              <IconCheck /> Breakfast included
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
            <Badge tone="sample">Sample</Badge>{' '}
            Room details are illustrative until the hotel API is connected. The form beside this does
            not create a real reservation.
          </p>
        </div>

        <aside className="room-detail__booking" aria-labelledby="booking-title">
          <h2 id="booking-title">Estimate your stay</h2>
          <p className="text-muted">
            Choose your dates to see an estimated total. Online booking opens soon.
          </p>

          <form className="room-detail__form" onSubmit={handleSubmit} noValidate>
            <Field label="Check-in" error={errors.checkIn}>
              {(props) => (
                <input
                  {...props}
                  className="input"
                  type="date"
                  value={values.checkIn}
                  min={today}
                  onChange={update('checkIn')}
                />
              )}
            </Field>
            <Field label="Check-out" error={errors.checkOut}>
              {(props) => (
                <input
                  {...props}
                  className="input"
                  type="date"
                  value={values.checkOut}
                  min={values.checkIn ? addDays(values.checkIn, 1) : today}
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
                  {formatPrice(room.pricePerNight)} × {nights}{' '}
                  {nights === 1 ? 'night' : 'nights'}
                </dt>
                <dd>{formatPrice(total)}</dd>
              </div>
              <div>
                <dt>Estimated total</dt>
                <dd>{formatPrice(total)}</dd>
              </div>
            </dl>

            <p className="room-detail__note">{TIMEZONE_NOTE}</p>
            <p className="room-detail__note">{TAX_NOTE}</p>
            <p className="room-detail__note">
              {CHECK_TIMES.checkIn}, {CHECK_TIMES.checkOut.toLowerCase()} ({CHECK_TIMES.note}).
            </p>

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
