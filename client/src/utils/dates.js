// Hotel-local date helpers.
//
// Guests book from many time zones, so "today" is always the date in the
// hotel's time zone (Asia/Colombo), not the visitor's device date. All date
// maths uses UTC midnight, which keeps night counts stable across time zones
// and daylight-saving changes.
import { HOTEL_TIMEZONE } from '../config.js';

const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

function pad(value) {
  return String(value).padStart(2, '0');
}

// Read the year, month and day PARTS of the hotel-local date. Do not parse a
// formatted string: formatToParts is explicit and does not depend on the
// machine's locale or time zone.
export function getHotelToday() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: HOTEL_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());

  const get = (type) => parts.find((part) => part.type === type)?.value;

  return `${get('year')}-${get('month')}-${get('day')}`;
}

// Split "YYYY-MM-DD" and build the date with Date.UTC. This avoids the browser
// interpreting the string as local midnight and shifting the day.
export function parseISODate(value) {
  if (typeof value !== 'string') {
    return null;
  }

  const match = ISO_DATE_PATTERN.exec(value);

  if (!match) {
    return null;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }

  return date;
}

// Build "YYYY-MM-DD" from the UTC parts, so the day cannot drift.
export function toISODate(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    return '';
  }

  return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`;
}

// Add whole days using UTC arithmetic. Returns '' when the input is invalid.
export function addDays(value, days) {
  const date = value instanceof Date ? value : parseISODate(value);

  if (!date) {
    return '';
  }

  const next = new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate() + Number(days)),
  );

  return toISODate(next);
}

// Whole nights between two ISO dates. Invalid or reversed ranges return 0.
export function nightsBetween(checkIn, checkOut) {
  const start = parseISODate(checkIn);
  const end = parseISODate(checkOut);

  if (!start || !end) {
    return 0;
  }

  return Math.max(0, Math.round((end - start) / MS_PER_DAY));
}
