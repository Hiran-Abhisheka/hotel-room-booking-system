// Booking confirmation preview. No reservation or payment is sent anywhere;
// the page explains this plainly.
import { Link, useSearchParams } from 'react-router-dom';
import { HOTEL_NAME } from '../../config.js';
import { PRICE_NOTE, TAX_NOTE, TIMEZONE_NOTE } from '../../content/siteContent';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { findRoomType } from '../../services/publicRooms';
import { nightsBetween } from '../../utils/dates';
import { formatDate, formatPrice } from '../../utils/format';
import Photo from '../../components/Photo';
import Alert from '../../components/ui/Alert';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import EmptyState from '../../components/ui/EmptyState';
import Eyebrow from '../../components/ui/Eyebrow';
import './BookingConfirmationPage.css';

export default function BookingConfirmationPage() {
  const [params] = useSearchParams();
  const room = findRoomType(params.get('room'));
  const checkIn = params.get('checkIn') || '';
  const checkOut = params.get('checkOut') || '';
  const guests = params.get('guests') || '1';
  const nights = nightsBetween(checkIn, checkOut);

  useDocumentTitle(`Booking preview · ${HOTEL_NAME}`);

  if (!room || nights <= 0) {
    return (
      <div className="container confirmation">
        <EmptyState
          title="Nothing to preview"
          action={
            <Button as={Link} to="/rooms">
              Browse rooms
            </Button>
          }
        >
          <p>Start from a room and choose your dates to see the booking preview.</p>
        </EmptyState>
      </div>
    );
  }

  const total = nights * room.pricePerNight;

  return (
    <div className="container confirmation">
      <header className="confirmation__header">
        <Eyebrow>Booking preview</Eyebrow>
        <h1>
          Your stay, at a <em>glance</em>
        </h1>
        <p className="lead">
          Here is what the confirmation summary will look like. Nothing has been booked and no
          payment has been taken.
        </p>
      </header>

      <Alert tone="info" title="Preview only">
        <p>
          Online booking and the reservations service are planned for a later day of the project.
          This page previews the summary, not a live reservation.
        </p>
      </Alert>

      <Card className="confirmation__card">
        <div className="confirmation__room">
          <Photo
            name={room.photo}
            alt={room.photoAlt}
            ratio="4/3"
            variant="room"
            className="confirmation__photo"
          />
          <div>
            <Eyebrow>Room</Eyebrow>
            <h2>{room.name}</h2>
            <p className="text-muted">{room.description}</p>
          </div>
        </div>

        <dl className="confirmation__details">
          <div>
            <dt>Check-in</dt>
            <dd>{formatDate(checkIn)}</dd>
          </div>
          <div>
            <dt>Check-out</dt>
            <dd>{formatDate(checkOut)}</dd>
          </div>
          <div>
            <dt>Nights</dt>
            <dd>{nights}</dd>
          </div>
          <div>
            <dt>Guests</dt>
            <dd>
              {guests} {Number(guests) === 1 ? 'guest' : 'guests'}
            </dd>
          </div>
          <div>
            <dt>Rate</dt>
            <dd>{formatPrice(room.pricePerNight)} / night</dd>
          </div>
          <div className="confirmation__total">
            <dt>Estimated total</dt>
            <dd>{formatPrice(total)}</dd>
          </div>
        </dl>

        <p className="confirmation__note">{PRICE_NOTE}</p>
        <p className="confirmation__note">{TAX_NOTE}</p>
        <p className="confirmation__note">{TIMEZONE_NOTE}</p>

        <div className="confirmation__actions">
          <Button as={Link} to="/rooms">
            Browse other rooms
          </Button>
          <Link className="ghost-link" to="/">
            Return to the hotel
          </Link>
        </div>
      </Card>

      <p className="confirmation__reference">
        Preview reference:{' '}
        <code>
          SB-{room.slug.slice(0, 3).toUpperCase()}-{checkIn.replaceAll('-', '')}
        </code>
      </p>
    </div>
  );
}
