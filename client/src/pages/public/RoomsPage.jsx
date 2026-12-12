// Room listing. Search parameters come from the landing form, so a shared URL
// reproduces the same dates and guest count. Room data arrives from the
// publicRooms service, which is where the sample data will be replaced by the
// hotel API on a later day.
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { listRoomTypes } from '../../services/publicRooms';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import useReveal from '../../hooks/useReveal';
import { nightsBetween, validateBookingSearch } from '../../utils/validators';
import { formatDate } from '../../utils/format';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Field from '../../components/ui/Field';
import Skeleton from '../../components/ui/Skeleton';
import RoomCard from '../../components/RoomCard';
import { IconSearch } from '../../components/ui/icons';
import './RoomsPage.css';

const SORTS = {
  recommended: (a, b) => b.capacity - a.capacity || a.pricePerNight - b.pricePerNight,
  'price-asc': (a, b) => a.pricePerNight - b.pricePerNight,
  'price-desc': (a, b) => b.pricePerNight - a.pricePerNight,
  size: (a, b) => b.size - a.size,
};

export default function RoomsPage() {
  const [params, setParams] = useSearchParams();
  const search = {
    checkIn: params.get('checkIn') || '',
    checkOut: params.get('checkOut') || '',
    guests: params.get('guests') || '2',
  };

  const [rooms, setRooms] = useState([]);
  const [status, setStatus] = useState('loading');
  const [maxPrice, setMaxPrice] = useState(500);
  const [sort, setSort] = useState('recommended');

  useDocumentTitle('Rooms · The Meridian Hotel');
  useReveal();

  const load = useCallback(async () => {
    setStatus('loading');

    try {
      const result = await listRoomTypes();
      setRooms(result);
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const searchErrors = useMemo(
    () => (search.checkIn || search.checkOut ? validateBookingSearch(search) : {}),
    [search.checkIn, search.checkOut, search.guests],
  );
  const hasDates = Boolean(search.checkIn && search.checkOut);
  const searchValid = hasDates && Object.keys(searchErrors).length === 0;
  const guests = Number(search.guests) || 1;
  const nights = searchValid ? nightsBetween(search.checkIn, search.checkOut) : 0;

  const visibleRooms = useMemo(() => {
    return rooms
      .filter((room) => room.pricePerNight <= maxPrice)
      .filter((room) => room.capacity >= guests)
      .sort(SORTS[sort]);
  }, [rooms, maxPrice, guests, sort]);

  function updateSearch(field) {
    return (event) => {
      const next = new URLSearchParams(params);
      next.set(field, event.target.value);
      setParams(next, { replace: true });
    };
  }

  const query = searchValid ? new URLSearchParams(search).toString() : '';

  return (
    <div className="rooms-page">
      <header className="rooms-hero">
        <div className="container">
          <p className="eyebrow">Rooms &amp; suites</p>
          <h1>Choose a room to come back to</h1>
          <p className="lead">
            {searchValid
              ? `${formatDate(search.checkIn)} → ${formatDate(search.checkOut)} · ${nights} ${
                  nights === 1 ? 'night' : 'nights'
                } · ${guests} ${guests === 1 ? 'guest' : 'guests'}`
              : 'Every room includes breakfast, Wi-Fi and a front desk that never closes.'}
          </p>
          <p>
            <Link to="/">← Change dates</Link>
          </p>
        </div>
      </header>

      <div className="container rooms-page__layout">
        <aside className="rooms-filters" aria-label="Filter rooms">
          <div className="rooms-filters__group">
            <h2 className="rooms-filters__title">Dates</h2>
            <Field label="Check in" error={searchErrors.checkIn}>
              {(props) => (
                <input
                  {...props}
                  className="input"
                  type="date"
                  value={search.checkIn}
                  onChange={updateSearch('checkIn')}
                />
              )}
            </Field>
            <Field label="Check out" error={searchErrors.checkOut}>
              {(props) => (
                <input
                  {...props}
                  className="input"
                  type="date"
                  value={search.checkOut}
                  onChange={updateSearch('checkOut')}
                />
              )}
            </Field>
            <Field label="Guests" error={searchErrors.guests}>
              {(props) => (
                <select
                  {...props}
                  className="select"
                  value={search.guests}
                  onChange={updateSearch('guests')}
                >
                  {[1, 2, 3, 4, 5, 6].map((count) => (
                    <option key={count} value={count}>
                      {count} {count === 1 ? 'guest' : 'guests'}
                    </option>
                  ))}
                </select>
              )}
            </Field>
          </div>

          <div className="rooms-filters__group">
            <h2 className="rooms-filters__title">
              <label htmlFor="max-price">Maximum price</label>
            </h2>
            <input
              id="max-price"
              className="range"
              type="range"
              min="145"
              max="500"
              step="5"
              value={maxPrice}
              onChange={(event) => setMaxPrice(Number(event.target.value))}
            />
            <p className="rooms-filters__price">
              Up to <strong>${maxPrice}</strong> per night
            </p>
          </div>

          <div className="rooms-filters__group">
            <h2 className="rooms-filters__title">Good to know</h2>
            <p className="rooms-filters__price">
              Breakfast, Wi-Fi and cancellation up to 48 hours before arrival are included in every
              rate.
            </p>
          </div>
        </aside>

        <section aria-labelledby="results-title">
          <div className="rooms-toolbar">
            <div>
              <h2 id="results-title" className="rooms-toolbar__title">
                {status === 'ready'
                  ? `${visibleRooms.length} ${visibleRooms.length === 1 ? 'room' : 'rooms'}`
                  : 'Rooms'}
              </h2>
              {!searchValid && (params.get('checkIn') || params.get('checkOut')) ? (
                <p className="rooms-toolbar__warning" role="status">
                  Those dates need attention — showing all rooms.
                </p>
              ) : null}
            </div>
            <Field label="Sort by">
              {(props) => (
                <select
                  {...props}
                  className="select"
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                >
                  <option value="recommended">Recommended</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                  <option value="size">Largest first</option>
                </select>
              )}
            </Field>
          </div>

          {status === 'loading' ? (
            <div className="rooms-results" aria-busy="true" aria-label="Loading rooms">
              {[0, 1, 2, 3].map((index) => (
                <div className="rooms-skeleton" key={index}>
                  <Skeleton variant="block" />
                  <Skeleton variant="heading" />
                  <Skeleton variant="text" />
                  <Skeleton variant="text" />
                </div>
              ))}
            </div>
          ) : status === 'error' ? (
            <div className="rooms-empty" role="alert">
              <span className="rooms-empty__icon" aria-hidden="true">
                <IconSearch />
              </span>
              <h3>We could not load the rooms</h3>
              <p className="text-muted">Check your connection and try again.</p>
              <Button variant="secondary" onClick={load}>
                Try again
              </Button>
            </div>
          ) : visibleRooms.length === 0 ? (
            <div className="rooms-empty">
              <span className="rooms-empty__icon" aria-hidden="true">
                <IconSearch />
              </span>
              <h3>No rooms match these filters</h3>
              <p className="text-muted">Try raising the price limit or choosing fewer guests.</p>
              <Button
                variant="secondary"
                onClick={() => {
                  setMaxPrice(500);
                  setSort('recommended');
                }}
              >
                Reset filters
              </Button>
            </div>
          ) : (
            <div className="rooms-results">
              {visibleRooms.map((room, index) => (
                <div key={room.slug} data-reveal style={{ '--stagger': index }}>
                  <RoomCard room={room} query={query} />
                </div>
              ))}
            </div>
          )}

          {searchValid ? (
            <p className="rooms-note">
              <Badge tone="success" dot>
                Dates available
              </Badge>
              <span className="text-muted">
                Availability is illustrative sample data until the hotel API is connected.
              </span>
            </p>
          ) : null}
        </section>
      </div>
    </div>
  );
}
