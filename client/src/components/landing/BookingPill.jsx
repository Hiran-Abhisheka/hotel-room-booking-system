// Availability search pill overlapping the hero photo. Uses hotel-local dates
// (Asia/Colombo), quick presets, an accessible guests stepper, and moves focus
// to the first invalid field when validation fails.
import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TIMEZONE_NOTE } from '../../content/siteContent';
import { addDays, getHotelToday, nightsBetween, parseISODate } from '../../utils/dates';
import { buildRoomsPath, validateBookingSearch } from '../../utils/validators';
import Button from '../ui/Button';
import Chip from '../ui/Chip';
import Stepper from '../ui/Stepper';
import { IconCalendar, IconSearch, IconUsers } from '../ui/icons';
import './BookingPill.css';

function getQuickPresets(today) {
  const date = parseISODate(today);
  const weekday = date ? date.getUTCDay() : 0; // 0 = Sun ... 6 = Sat
  const daysToFriday = (5 - weekday + 7) % 7 || 7;
  const weekendIn = addDays(today, daysToFriday);
  const nextWeekIn = addDays(today, 7);

  return [
    { id: 'tonight', label: 'Tonight', checkIn: today, checkOut: addDays(today, 1) },
    { id: 'weekend', label: 'This weekend', checkIn: weekendIn, checkOut: addDays(weekendIn, 2) },
    { id: 'next-week', label: 'Next week', checkIn: nextWeekIn, checkOut: addDays(nextWeekIn, 3) },
  ];
}

export default function BookingPill() {
  const navigate = useNavigate();
  const today = getHotelToday();
  const presets = getQuickPresets(today);

  const [values, setValues] = useState(() => ({
    checkIn: addDays(today, 1),
    checkOut: addDays(today, 3),
    guests: 2,
  }));
  const [errors, setErrors] = useState({});

  const checkInRef = useRef(null);
  const checkOutRef = useRef(null);

  function handleCheckInChange(event) {
    const nextCheckIn = event.target.value;
    setErrors({});
    setValues((current) => {
      const nextOut =
        nextCheckIn && (!current.checkOut || current.checkOut <= nextCheckIn)
          ? addDays(nextCheckIn, 2)
          : current.checkOut;
      return { ...current, checkIn: nextCheckIn, checkOut: nextOut };
    });
  }

  function handleCheckOutChange(event) {
    setErrors({});
    setValues((current) => ({ ...current, checkOut: event.target.value }));
  }

  function applyPreset(preset) {
    setErrors({});
    setValues((current) => ({
      ...current,
      checkIn: preset.checkIn,
      checkOut: preset.checkOut,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = validateBookingSearch(values);
    setErrors(found);

    if (found.checkIn && checkInRef.current) {
      checkInRef.current.focus();
      return;
    }

    if (found.checkOut && checkOutRef.current) {
      checkOutRef.current.focus();
      return;
    }

    if (Object.keys(found).length === 0) {
      navigate(buildRoomsPath(values));
    }
  }

  const nights = nightsBetween(values.checkIn, values.checkOut);
  const errorMessages = Object.values(errors);

  return (
    <div className="booking-pill-wrap hero-animate-pill" id="booking-search">
      <form className="booking-pill" onSubmit={handleSubmit} noValidate aria-label="Check availability">
        <div className="booking-pill__chips">
          <span className="booking-pill__chips-label">Quick dates</span>
          {presets.map((preset) => {
            const isSelected =
              values.checkIn === preset.checkIn && values.checkOut === preset.checkOut;
            return (
              <Chip
                key={preset.id}
                className="booking-pill__chip"
                active={isSelected}
                onClick={() => applyPreset(preset)}
              >
                {preset.label}
              </Chip>
            );
          })}
        </div>

        <div className="booking-pill__bar">
          <div className="booking-pill__segment">
            <IconCalendar />
            <div className="booking-pill__field">
              <label className="booking-pill__label" htmlFor="hero-check-in">
                Check-in
              </label>
              <input
                ref={checkInRef}
                id="hero-check-in"
                className="booking-pill__date"
                type="date"
                value={values.checkIn}
                min={today}
                aria-invalid={errors.checkIn ? true : undefined}
                onChange={handleCheckInChange}
              />
            </div>
          </div>

          <div className="booking-pill__divider" aria-hidden="true" />

          <div className="booking-pill__segment">
            <IconCalendar />
            <div className="booking-pill__field">
              <label className="booking-pill__label" htmlFor="hero-check-out">
                Check-out
              </label>
              <input
                ref={checkOutRef}
                id="hero-check-out"
                className="booking-pill__date"
                type="date"
                value={values.checkOut}
                min={values.checkIn ? addDays(values.checkIn, 1) : today}
                aria-invalid={errors.checkOut ? true : undefined}
                onChange={handleCheckOutChange}
              />
            </div>
          </div>

          <div className="booking-pill__divider" aria-hidden="true" />

          <div className="booking-pill__segment">
            <IconUsers />
            <div className="booking-pill__field">
              <span className="booking-pill__label">Guests</span>
              <Stepper
                value={values.guests}
                min={1}
                max={6}
                label="Guests"
                onChange={(next) => setValues((current) => ({ ...current, guests: next }))}
              />
            </div>
          </div>

          <Button type="submit" size="md" className="booking-pill__submit">
            <IconSearch /> Check availability
          </Button>
        </div>

        {errorMessages.length > 0 ? (
          <p className="booking-pill__errors" role="alert" aria-live="polite">
            {errorMessages.join(' ')}
          </p>
        ) : null}

        <div className="booking-pill__meta">
          <span className="booking-pill__summary tabular-change" key={`${nights}-${values.guests}`}>
            {nights > 0
              ? `${nights} ${nights === 1 ? 'night' : 'nights'} · ${values.guests} ${
                  values.guests === 1 ? 'guest' : 'guests'
                }`
              : 'Choose your dates'}
          </span>
          <span>{TIMEZONE_NOTE}</span>
        </div>
      </form>
    </div>
  );
}
