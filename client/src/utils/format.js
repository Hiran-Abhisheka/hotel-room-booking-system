// Formatting helpers built on the browser's Intl APIs, so no date or currency
// library is needed. The currency and locale come from config.js.
import { CURRENCY, CURRENCY_LOCALE } from '../config.js';
import { parseISODate } from './dates.js';

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

// "Sat, 12 Dec 2026". ISO date-only strings are formatted in UTC so the day
// never shifts for a visitor in another time zone.
export function formatDate(value) {
  const isDateOnly = typeof value === 'string' && ISO_DATE_PATTERN.test(value);
  const date = isDateOnly ? parseISODate(value) : value instanceof Date ? value : new Date(value);

  if (!date || Number.isNaN(date.getTime())) {
    return '—';
  }

  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    ...(isDateOnly ? { timeZone: 'UTC' } : {}),
  }).format(date);
}

export function formatDateTime(value) {
  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) {
    return '—';
  }

  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

// All public prices are in US dollars. The locale decides the symbol and the
// thousands separator, so changing CURRENCY in config.js is enough.
export function formatPrice(value) {
  return new Intl.NumberFormat(CURRENCY_LOCALE, {
    style: 'currency',
    currency: CURRENCY,
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);
}
