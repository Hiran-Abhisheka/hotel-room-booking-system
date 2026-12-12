// Hotel-local date helpers. "Today" is the date in Sri Lanka, not on the
// visitor's device, so a guest in New York sees the same minimum check-in date
// as the front desk in Colombo.
import {
  addDays,
  getHotelToday,
  nightsBetween,
  parseISODate,
  toISODate,
} from '../../src/utils/dates';

describe('getHotelToday', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('uses the Sri Lanka date just after midnight UTC', () => {
    jest.setSystemTime(new Date('2026-12-31T20:00:00Z'));
    expect(getHotelToday()).toBe('2027-01-01');
  });

  it('uses the Sri Lanka date just after midnight local time', () => {
    jest.setSystemTime(new Date('2026-12-11T19:00:00Z'));
    expect(getHotelToday()).toBe('2026-12-12');
  });

  it('stays on the same date during the Sri Lankan afternoon', () => {
    jest.setSystemTime(new Date('2026-12-12T10:00:00Z'));
    expect(getHotelToday()).toBe('2026-12-12');
  });
});

describe('parseISODate', () => {
  it('parses a real date at UTC midnight', () => {
    const date = parseISODate('2026-12-12');
    expect(date.toISOString()).toBe('2026-12-12T00:00:00.000Z');
  });

  it('rejects a date that does not exist', () => {
    expect(parseISODate('2026-02-30')).toBeNull();
    expect(parseISODate('12/12/2026')).toBeNull();
    expect(parseISODate('')).toBeNull();
  });
});

describe('nightsBetween', () => {
  it('counts nights across a month end', () => {
    expect(nightsBetween('2026-12-30', '2027-01-02')).toBe(3);
  });

  it('counts nights across a year end', () => {
    expect(nightsBetween('2026-12-31', '2027-01-02')).toBe(2);
  });

  it('counts nights across a leap day', () => {
    expect(nightsBetween('2028-02-28', '2028-03-01')).toBe(2);
  });

  it('returns 0 when either date is invalid', () => {
    expect(nightsBetween('', '2026-12-12')).toBe(0);
    expect(nightsBetween('2026-12-12', 'nope')).toBe(0);
  });
});

describe('addDays and toISODate', () => {
  it('adds days across a month end', () => {
    expect(addDays('2026-12-30', 3)).toBe('2027-01-02');
  });

  it('adds days across a leap day', () => {
    expect(addDays('2028-02-28', 2)).toBe('2028-03-01');
  });

  it('formats a UTC date without shifting the day', () => {
    expect(toISODate(new Date('2026-12-31T23:30:00Z'))).toBe('2026-12-31');
  });
});
