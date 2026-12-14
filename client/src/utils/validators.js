// Client-side validation that mirrors the auth-service rules. These checks make
// the forms friendly; the server still validates everything again.
import { ALL_ROLES } from '../constants/roles';
import { getHotelToday, nightsBetween, parseISODate } from './dates';

export { nightsBetween };

const NAME_MAX_LENGTH = 100;
const PASSWORD_MIN_BYTES = 8;
const PASSWORD_MAX_BYTES = 72;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const GUESTS_MIN = 1;
export const GUESTS_MAX = 6;
export const MAX_NIGHTS = 30;

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

export function passwordByteLength(value) {
  return new TextEncoder().encode(value).length;
}

function validatePassword(value, required) {
  if (!value) {
    return required ? 'Password is required.' : null;
  }

  const bytes = passwordByteLength(value);

  if (bytes < PASSWORD_MIN_BYTES || bytes > PASSWORD_MAX_BYTES) {
    return `Password must be ${PASSWORD_MIN_BYTES} to ${PASSWORD_MAX_BYTES} bytes.`;
  }

  return null;
}

export function validateUserForm(values, { requirePassword = true } = {}) {
  const errors = {};
  const name = values.name || '';
  const email = values.email || '';
  const role = values.role || '';

  if (!isNonEmptyString(name)) {
    errors.name = 'Name is required.';
  } else if (name.trim().length > NAME_MAX_LENGTH) {
    errors.name = `Name must be at most ${NAME_MAX_LENGTH} characters.`;
  }

  if (!isNonEmptyString(email)) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  const passwordError = validatePassword(values.password || '', requirePassword);
  if (passwordError) {
    errors.password = passwordError;
  }

  if (!ALL_ROLES.includes(role)) {
    errors.role = 'Choose a role.';
  }

  return errors;
}

export function validateBookingSearch({ checkIn, checkOut, guests }) {
  const errors = {};
  const start = parseISODate(checkIn);
  const end = parseISODate(checkOut);
  const today = parseISODate(getHotelToday());

  if (!start) {
    errors.checkIn = 'Choose a check-in date.';
  } else if (start < today) {
    errors.checkIn = 'Check-in cannot be in the past.';
  }

  if (!end) {
    errors.checkOut = 'Choose a check-out date.';
  } else if (start && end <= start) {
    errors.checkOut = 'Check-out must be after check-in.';
  } else if (nightsBetween(checkIn, checkOut) > MAX_NIGHTS) {
    errors.checkOut = `Stays are limited to ${MAX_NIGHTS} nights.`;
  }

  const guestCount = Number(guests);

  if (!Number.isInteger(guestCount) || guestCount < GUESTS_MIN || guestCount > GUESTS_MAX) {
    errors.guests = `Choose between ${GUESTS_MIN} and ${GUESTS_MAX} guests.`;
  }

  return errors;
}

export function buildRoomsPath({ checkIn, checkOut, guests }) {
  const params = new URLSearchParams({
    checkIn,
    checkOut,
    guests: String(guests),
  });

  return `/rooms?${params.toString()}`;
}
