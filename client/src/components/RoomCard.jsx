// Shared room card used in the landing carousel and rooms grid.
import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/format';
import Photo from './Photo';
import { IconArrowUpRight, IconBed, IconUsers } from './ui/icons';
import './RoomCard.css';

export default function RoomCard({ room, query = '', nights = 0, actionSlot }) {
  const to = `/rooms/${room.slug}${query ? `?${query}` : ''}`;
  const total = nights > 0 ? nights * room.pricePerNight : 0;

  return (
    <article className="room-card">
      <div className="room-card__media">
        <Photo
          name={room.photo}
          alt={room.photoAlt}
          ratio="4/3"
          variant="room"
          className="room-card__photo"
          imgClassName="room-card__photo-img"
        />
        <span className="room-card__badge">From {formatPrice(room.pricePerNight)}</span>
      </div>

      <div className="room-card__body">
        <h3 className="room-card__name">
          <Link to={to}>{room.name}</Link>
        </h3>

        <p className="room-card__tagline">{room.tagline || room.description}</p>

        <ul className="room-card__specs">
          <li>
            <IconUsers /> Up to {room.capacity} {room.capacity === 1 ? 'guest' : 'guests'}
          </li>
          <li>
            <IconBed /> {room.bedType}
          </li>
          <li>{room.size} m²</li>
        </ul>

        <div className="room-card__footer">
          <p className="room-card__price">
            <strong>{formatPrice(room.pricePerNight)}</strong>{' '}
            <span>/ night</span>
            {total > 0 ? (
              <small>
                Est. {formatPrice(total)} for {nights} {nights === 1 ? 'night' : 'nights'}
              </small>
            ) : null}
          </p>

          <div className="room-card__actions">
            {actionSlot}
            <Link className="room-card__arrow" to={to} aria-label={`View ${room.name}`}>
              <IconArrowUpRight />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
