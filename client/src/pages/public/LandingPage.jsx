// Public landing page. It composes the hero, availability search, stats,
// featured rooms, experience, FAQ and closing call to action.
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HOTEL_NAME } from '../../config';
import { findRoomType } from '../../services/publicRooms';
import useCountUp from '../../hooks/useCountUp';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import useReveal from '../../hooks/useReveal';
import { buildRoomsPath, nightsBetween, validateBookingSearch } from '../../utils/validators';
import { formatCurrency, toIsoDate } from '../../utils/format';
import Button from '../../components/ui/Button';
import Field from '../../components/ui/Field';
import Select from '../../components/ui/Select';
import RoomArt from '../../components/RoomArt';
import FeaturedRooms from '../../components/landing/FeaturedRooms';
import ExperienceFaq from '../../components/landing/ExperienceFaq';
import {
  IconArrowRight,
  IconCalendar,
  IconCheck,
  IconShield,
  IconUsers,
} from '../../components/ui/icons';
import './LandingPage.css';

function defaultDates() {
  const start = new Date();
  start.setDate(start.getDate() + 1);
  const end = new Date();
  end.setDate(end.getDate() + 3);
  return { checkIn: toIsoDate(start), checkOut: toIsoDate(end) };
}

const STATS = [
  { target: 6, label: 'room types to choose from', note: 'sample data' },
  { target: 145, prefix: 'from $', label: 'per night', note: 'sample data' },
  { target: 24, suffix: 'h', label: 'front desk, every day', note: 'staffed' },
  { target: 2, suffix: ' min', label: 'walk to the harbour ferry', note: 'on foot' },
];

function Stat({ target, prefix = '', suffix = '', label, note }) {
  const { ref, value } = useCountUp(target);

  return (
    <div className="stat" ref={ref}>
      <span className="stat__value">
        {prefix}
        {value}
        {suffix}
      </span>
      <span className="stat__label">{label}</span>
      <span className="stat__note">{note}</span>
    </div>
  );
}

export default function LandingPage() {
  useDocumentTitle(
    `${HOTEL_NAME} · A harbour hotel`,
    'A small harbour hotel with quiet rooms, warm service and direct booking. Browse rooms and plan your stay.',
  );
  useReveal();

  const navigate = useNavigate();
  const preview = findRoomType('harbour-suite');
  const [values, setValues] = useState({ ...defaultDates(), guests: '2' });
  const [errors, setErrors] = useState({});

  function update(field) {
    return (event) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));
    };
  }

  function handleSearch(event) {
    event.preventDefault();
    const found = validateBookingSearch(values);
    setErrors(found);

    if (Object.keys(found).length === 0) {
      navigate(buildRoomsPath(values));
    }
  }

  const nights = nightsBetween(values.checkIn, values.checkOut);

  return (
    <>
      <section className="hero">
        <div className="hero__blob hero__blob--one" aria-hidden="true" />
        <div className="hero__blob hero__blob--two" aria-hidden="true" />
        <div className="hero__blob hero__blob--three" aria-hidden="true" />

        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="eyebrow">Harbour district · a small hotel</p>
            <h1 className="hero__title">
              Harbour light, <em>quiet rooms</em>, no fuss.
            </h1>
            <p className="lead hero__lead">
              A small hotel on the old harbour road. Wide windows, proper breakfasts and a front
              desk that answers the telephone. Book directly when online booking opens.
            </p>

            <ul className="hero__facts">
              <li>
                <IconCheck /> No account needed to book
              </li>
              <li>
                <IconShield /> Free cancellation up to 48 hours
              </li>
            </ul>
          </div>

          <aside className="hero__preview" aria-label="Room preview">
            <RoomArt slug={preview.slug} category={preview.name} className="hero__preview-art" />
            <div className="hero__preview-body">
              <div>
                <p className="eyebrow">Preview</p>
                <h2>{preview.name}</h2>
              </div>
              <p className="hero__preview-price">
                {formatCurrency(preview.pricePerNight)}
                <small> / night</small>
              </p>
            </div>
            <div className="hero__floating-card">
              <IconUsers />
              <span>
                <strong>No account needed</strong>
                <small>Just a name and an email</small>
              </span>
            </div>
            <span className="hero__sample">Sample room data</span>
          </aside>
        </div>

        <div className="container">
          <form className="availability-card glass" onSubmit={handleSearch} noValidate>
            <div className="availability-card__heading">
              <div>
                <h2>Check your dates</h2>
                <p>We will carry them through to the rooms page.</p>
              </div>
              <span className="availability-card__hint">
                <IconCalendar /> {nights > 0 ? `${nights} nights` : 'Choose dates'}
              </span>
            </div>

            <div className="availability-card__fields">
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
              <Select
                label="Guests"
                error={errors.guests}
                value={values.guests}
                onChange={update('guests')}
              >
                {[1, 2, 3, 4, 5, 6].map((count) => (
                  <option key={count} value={count}>
                    {count} {count === 1 ? 'guest' : 'guests'}
                  </option>
                ))}
              </Select>
              <Button type="submit" size="md" className="availability-card__submit">
                Check availability
              </Button>
            </div>
          </form>
        </div>
      </section>

      <section className="stats-strip" aria-label="Hotel facts">
        <div className="container stats-strip__inner">
          {STATS.map((stat) => (
            <Stat key={stat.label} {...stat} />
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="featured-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <div>
              <p className="eyebrow">Stay with us</p>
              <h2 className="section__heading" id="featured-title">
                A few rooms we are fond of
              </h2>
            </div>
            <Link className="section-head__link" to="/rooms">
              See all rooms <IconArrowRight />
            </Link>
          </div>

          <FeaturedRooms />
        </div>
      </section>

      <ExperienceFaq />

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((copy) => (
            <div className="marquee__group" key={copy}>
              {[
                'Harbour views',
                'Late breakfasts',
                'Deep baths',
                'Quiet desks',
                'Sea air',
                'Good coffee',
              ].map((word) => (
                <span key={`${copy}-${word}`}>{word}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="section cta" aria-labelledby="cta-title">
        <div className="container cta__inner">
          <div>
            <p className="eyebrow">Ready when you are</p>
            <h2 className="section__heading" id="cta-title">
              Start with the dates you have in mind
            </h2>
            <p className="lead">
              Browse the rooms and see an estimated total. Online booking opens soon; no account
              will be needed.
            </p>
          </div>
          <Link className="btn btn--primary btn--lg" to="/rooms">
            Find your room <IconArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
