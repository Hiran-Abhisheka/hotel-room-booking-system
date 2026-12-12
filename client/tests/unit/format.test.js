// Price and date formatting. Prices are always US dollars for international
// guests; dates spell out the weekday and month so 12/01 cannot be misread.
import { formatDate, formatPrice } from '../../src/utils/format';

describe('formatPrice', () => {
  it('formats a whole-dollar price with the US dollar symbol', () => {
    expect(formatPrice(65)).toBe('$65');
  });

  it('groups thousands', () => {
    expect(formatPrice(1600)).toBe('$1,600');
  });

  it('accepts a numeric string and defaults invalid values to zero', () => {
    expect(formatPrice('90')).toBe('$90');
    expect(formatPrice(undefined)).toBe('$0');
  });
});

describe('formatDate', () => {
  it('formats an ISO date with the weekday, day, short month and year', () => {
    expect(formatDate('2026-12-12')).toBe('Sat, 12 Dec 2026');
  });

  it('does not shift the day for an ISO date', () => {
    expect(formatDate('2026-12-31')).toBe('Thu, 31 Dec 2026');
  });
});
