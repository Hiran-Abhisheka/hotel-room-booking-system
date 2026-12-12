// Booking confirmation. This is a preview of the flow only: no reservation is
// sent anywhere, which the page states clearly rather than implying success.
import { Link, useSearchParams } from 'react-router-dom';
import { findRoomType } from '../../services/publicRooms';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import { formatCurrency, formatDate } from '../../utils/format';
import { nightsBetween } from '../../utils/validators';
import Alert from '../../components/ui/Alert';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import EmptyState from '../../components/ui/EmptyState';
import RoomArt from '../../components/RoomArt';
import './BookingConfirmationPage.css';

export default function BookingConfirmationPage() {
  const [params] = useSearchParams();
  const room = findRoomType(params.get('room'));
  const checkIn = params.get('checkIn') || '';
  const checkOut = params.get('checkOut') || '';
  const guests = params.get('guests') || '1';
  const nights = nightsBetween(checkIn, checkOut);

  useDocumentTitle('Booking preview · The Meridian Hotel');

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
        <p className="eyebrow">Booking preview</p>
        <h1>Your stay, at a glance</h1>
        <p className="lead">
          Here is what the confirmation will look like. Nothing has been booked and no payment has
          been taken.
        </p>
      </header>

      <Alert tone="info" title="Preview only">
        <p>
          Online booking and the reservations service are planned for a later day of the project.
          This page confirms the flow, not a reservation.
        </p>
      </Alert>

      <Card className="confirmation__card">
        <div className="confirmation__room">
          <RoomArt slug={room.slug} category={room.name} className="confirmation__art" />
          <div>
            <p className="eyebrow">Room</p>
            <h2>{room.name}</h2>
            <p className="text-muted">{room.description}</p>
          </div>
        </div>

        <dl className="confirmation__details">
          <div>
            <dt>Check in</dt>
            <dd>{formatDate(checkIn)}</dd>
          </div>
          <div>
            <dt>Check out</dt>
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
            <dd>{formatCurrency(room.pricePerNight)} / night</dd>
          </div>
          <div className="confirmation__total">
            <dt>Estimated total</dt>
            <dd>{formatCurrency(total)}</dd>
          </div>
        </dl>

        <div className="confirmation__actions">
          <Button as={Link} to="/rooms">
            Browse other rooms
          </Button>
          <Link to="/">Return to the hotel</Link>
        </div>
      </Card>

      <p className="confirmation__reference">
        Preview reference:{' '}
        <code>
          MDN-{room.slug.slice(0, 3).toUpperCase()}-{checkIn.replaceAll('-', '')}
        </code>
      </p>
    </div>
  );
}
