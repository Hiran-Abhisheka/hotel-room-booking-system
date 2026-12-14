// Room listing page with sticky stay summary, horizontally scrollable filter
// chips on mobile, sorting, live count, estimated USD totals, and honest empty,
// skeleton, and error retry states.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { HOTEL_NAME } from '../../config.js';
import { useToast } from '../../context/ToastContext';
import { CHECK_TIMES, PRICE_NOTE, TAX_NOTE, TIMEZONE_NOTE } from '../../content/siteContent';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import useReveal from '../../hooks/useReveal';
import { listRoomTypes } from '../../services/publicRooms';
import { addDays, getHotelToday, nightsBetween } from '../../utils/dates';
import { formatDate, formatPrice } from '../../utils/format';
import { validateBookingSearch } from '../../utils/validators';
import RoomCard from '../../components/RoomCard';
import Alert from '../../components/ui/Alert';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Chip from '../../components/ui/Chip';
import EmptyState from '../../components/ui/EmptyState';
import Eyebrow from '../../components/ui/Eyebrow';
import Field from '../../components/ui/Field';
import Skeleton from '../../components/ui/Skeleton';
import './RoomsPage.css';

const SORTS = {
  recommended: (a, b) => b.capacity - a.capacity || a.pricePerNight - b.pricePerNight,
  'price-asc': (a, b) => a.pricePerNight - b.pricePerNight,
  'price-desc': (a, b) => b.pricePerNight - a.pricePerNight,
  size: (a, b) => b.size - a.size,
};

const AMENITY_FILTERS = [
  'Garden outlook',
  'Private verandah',
  'Ocean outlook',
  'Soaking tub',
  'Kitchenette',
];

const GUEST_FILTERS = [1, 2, 3, 4];
const DEFAULT_MAX_PRICE = 200;

export default function RoomsPage() {
  const [params, setParams] = useSearchParams();
  const toast = useToast();
  const dateInputRef = useRef(null);

  const search = {
    checkIn: params.get('checkIn') || '',
    checkOut: params.get('checkOut') || '',
    guests: params.get('guests') || '2',
  };

  const [rooms, setRooms] = useState([]);
  const [status, setStatus] = useState('loading');
  const [maxPrice, setMaxPrice] = useState(DEFAULT_MAX_PRICE);
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [sort, setSort] = useState('recommended');
  const today = getHotelToday();

  useDocumentTitle(`Rooms · ${HOTEL_NAME}`);
  useReveal(status);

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
      .filter((room) =>
        selectedAmenities.every((amenity) => room.amenities.includes(amenity)),
      )
      .sort(SORTS[sort]);
  }, [rooms, maxPrice, guests, selectedAmenities, sort]);

  function updateSearch(field, rawValue) {
    const next = new URLSearchParams(params);
    next.set(field, rawValue);

    if (field === 'checkIn' && rawValue) {
      const currentOut = next.get('checkOut');
      if (currentOut && currentOut <= rawValue) {
        next.set('checkOut', addDays(rawValue, 2));
      }
    }

    setParams(next, { replace: true });
  }

  function toggleAmenity(amenity) {
    setSelectedAmenities((current) =>
      current.includes(amenity)
        ? current.filter((item) => item !== amenity)
        : [...current, amenity],
    );
  }

  function clearFilters() {
    setMaxPrice(DEFAULT_MAX_PRICE);
    setSelectedAmenities([]);
    setSort('recommended');
    const next = new URLSearchParams(params);
    next.delete('guests');
    setParams(next, { replace: true });
  }

  function handleSelectRoom(room) {
    // TODO(Day 9): navigate to guest reservation checkout once the booking endpoint exists.
    toast.info(`${room.name} selected — online booking opens in a later step.`);
  }

  const query = searchValid ? new URLSearchParams(search).toString() : '';
  const hasActiveFilters =
    maxPrice < DEFAULT_MAX_PRICE || selectedAmenities.length > 0 || guests > 1;

  return (
    <div className="rooms-page">
      <header className="rooms-hero">
        <div className="container">
          <Eyebrow>Rooms &amp; suites</Eyebrow>
          <h1>
            Choose a room to <em>come back to</em>
          </h1>
          <p className="lead">
            Every room includes breakfast, Wi-Fi, and calm coastal surroundings (placeholder rates).
          </p>
        </div>
      </header>

      <div className="rooms-summary-bar">
        <div className="container rooms-summary-bar__inner">
          <div className="rooms-summary-bar__facts">
            <span>
              {searchValid
                ? `${formatDate(search.checkIn)} → ${formatDate(search.checkOut)} · ${nights} ${
                    nights === 1 ? 'night' : 'nights'
                  }`
                : 'No dates selected yet'}
            </span>
            <span>
              · {guests} {guests === 1 ? 'guest' : 'guests'}
            </span>
            <span className="rooms-summary-bar__note">{TIMEZONE_NOTE}</span>
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => dateInputRef.current?.focus()}
          >
            Change
          </Button>
        </div>
      </div>

      <div className="container rooms-page__layout">
        <aside className="rooms-filters" aria-label="Filter rooms">
          <div className="rooms-filters__group">
            <h2 className="rooms-filters__title">Stay dates</h2>
            <Field label="Check-in" error={searchErrors.checkIn}>
              {(props) => (
                <input
                  {...props}
                  ref={dateInputRef}
                  className="input"
                  type="date"
                  value={search.checkIn}
                  min={today}
                  onChange={(event) => updateSearch('checkIn', event.target.value)}
                />
              )}
            </Field>
            <Field label="Check-out" error={searchErrors.checkOut}>
              {(props) => (
                <input
                  {...props}
                  className="input"
                  type="date"
                  value={search.checkOut}
                  min={search.checkIn ? addDays(search.checkIn, 1) : today}
                  onChange={(event) => updateSearch('checkOut', event.target.value)}
                />
              )}
            </Field>
            <Field label="Guests" error={searchErrors.guests}>
              {(props) => (
                <select
                  {...props}
                  className="select"
                  value={search.guests}
                  onChange={(event) => updateSearch('guests', event.target.value)}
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
              <label htmlFor="max-price">Maximum nightly rate</label>
            </h2>
            <input
              id="max-price"
              className="range"
              type="range"
              min="65"
              max="200"
              step="5"
              value={maxPrice}
              onChange={(event) => setMaxPrice(Number(event.target.value))}
            />
            <p className="rooms-filters__price">
              Up to <strong>{formatPrice(maxPrice)}</strong> per night
            </p>
            <p className="rooms-filters__note">{PRICE_NOTE}</p>
          </div>

          <div className="rooms-filters__group">
            <h2 className="rooms-filters__title">Good to know</h2>
            <p className="rooms-filters__note">
              {CHECK_TIMES.checkIn}, {CHECK_TIMES.checkOut.toLowerCase()} ({CHECK_TIMES.note}).
            </p>
            <p className="rooms-filters__note">{TAX_NOTE}</p>
          </div>
        </aside>

        <section aria-labelledby="results-title">
          <div className="rooms-toolbar">
            <div>
              <h2 id="results-title" className="rooms-toolbar__title" aria-live="polite">
                {status === 'ready'
                  ? `${visibleRooms.length} ${visibleRooms.length === 1 ? 'room' : 'rooms'} available`
                  : 'Loading rooms'}
              </h2>
              {!searchValid && (params.get('checkIn') || params.get('checkOut')) ? (
                <p className="rooms-toolbar__warning" role="status">
                  Those dates need attention — showing all rooms.
                </p>
              ) : null}
            </div>

            <div className="rooms-toolbar__controls">
              {hasActiveFilters ? (
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  Clear filters
                </Button>
              ) : null}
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
          </div>

          <div className="rooms-chip-strip" role="group" aria-label="Quick room filters">
            {GUEST_FILTERS.map((count) => (
              <Chip
                key={`g-${count}`}
                active={guests === count}
                onClick={() => updateSearch('guests', String(count))}
              >
                {count}+ {count === 1 ? 'guest' : 'guests'}
              </Chip>
            ))}
            {AMENITY_FILTERS.map((amenity) => (
              <Chip
                key={amenity}
                active={selectedAmenities.includes(amenity)}
                onClick={() => toggleAmenity(amenity)}
              >
                {amenity}
              </Chip>
            ))}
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
            <Alert tone="error" title="We could not load the rooms">
              <p>Check your connection and try again.</p>
              <Button variant="secondary" size="sm" onClick={load}>
                Retry
              </Button>
            </Alert>
          ) : visibleRooms.length === 0 ? (
            <div className="rooms-empty-card">
              <EmptyState
                title="No rooms match these filters"
                action={
                  <Button variant="secondary" onClick={clearFilters}>
                    Clear filters
                  </Button>
                }
              >
                <p>Try raising the nightly rate limit or removing an amenity filter.</p>
              </EmptyState>
            </div>
          ) : (
            <div className="rooms-results">
              {visibleRooms.map((room, index) => (
                <div key={room.slug} data-reveal style={{ '--i': index % 3 }}>
                  <RoomCard
                    room={room}
                    query={query}
                    nights={nights}
                    actionSlot={
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => handleSelectRoom(room)}
                      >
                        Select
                      </Button>
                    }
                  />
                </div>
              ))}
            </div>
          )}

          <div className="rooms-footer-notes">
            <p className="rooms-note">
              <Badge tone="neutral" dot>
                Live availability is coming soon
              </Badge>
              <span>Sample room types and USD rates are shown until the hotel API connects.</span>
            </p>
            <p>{PRICE_NOTE}</p>
            <p>{TAX_NOTE}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
