// Reusable room card for the landing page and the rooms listing. The spotlight
// only exists on hover-capable pointing devices; touch devices skip the JS.
import { Link } from 'react-router-dom';
import { formatCurrency } from '../utils/format';
import RoomArt from './RoomArt';
import { IconBed, IconUsers } from './ui/icons';
import './RoomCard.css';

export default function RoomCard({ room, query = '', bookingNote, children }) {
  function handlePointerMove(event) {
    if (typeof window.matchMedia !== 'function') {
      return;
    }

    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
  }

  const to = `/rooms/${room.slug}${query ? `?${query}` : ''}`;

  return (
    <article className="room-card" onPointerMove={handlePointerMove}>
      <RoomArt slug={room.slug} category={room.name} className="room-card__art" />

      <div className="room-card__body">
        <div className="room-card__heading">
          <h3 className="room-card__name">
            <Link to={to}>{room.name}</Link>
          </h3>
          <p className="room-card__price">
            {formatCurrency(room.pricePerNight)}
            <small> / night</small>
          </p>
        </div>

        <p className="room-card__description">{room.description}</p>

        <ul className="room-card__meta">
          <li>
            <IconUsers /> Up to {room.capacity} {room.capacity === 1 ? 'guest' : 'guests'}
          </li>
          <li>
            <IconBed /> {room.size} m²
          </li>
          {room.amenities.slice(0, 2).map((amenity) => (
            <li key={amenity}>{amenity}</li>
          ))}
        </ul>

        <div className="room-card__footer">
          {children || (
            <Link className="btn btn--ghost btn--sm room-card__cta" to={to}>
              View room <span aria-hidden="true">→</span>
            </Link>
          )}
          {bookingNote ? <p className="room-card__note">{bookingNote}</p> : null}
        </div>
      </div>
    </article>
  );
}
