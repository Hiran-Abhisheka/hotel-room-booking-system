// Unit tests for the client-side validators that mirror the server rules.
import {
  buildRoomsPath,
  passwordByteLength,
  validateBookingSearch,
  validateUserForm,
} from '../../src/utils/validators';

function isoDaysFromToday(days) {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + days);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

describe('validateUserForm', () => {
  const valid = {
    name: 'Front Desk',
    email: 'desk@example.com',
    password: 'password123',
    role: 'receptionist',
  };

  it('accepts a valid create form', () => {
    expect(validateUserForm(valid)).toEqual({});
  });

  it('requires a name of 1 to 100 trimmed characters', () => {
    expect(validateUserForm({ ...valid, name: '   ' }).name).toBeTruthy();
    expect(validateUserForm({ ...valid, name: 'a'.repeat(101) }).name).toBeTruthy();
  });

  it('requires a valid email', () => {
    expect(validateUserForm({ ...valid, email: 'nope' }).email).toBeTruthy();
  });

  it('requires 8 to 72 password BYTES', () => {
    expect(validateUserForm({ ...valid, password: 'short' }).password).toBeTruthy();
    expect(validateUserForm({ ...valid, password: 'a'.repeat(73) }).password).toBeTruthy();
    expect(validateUserForm({ ...valid, password: 'é'.repeat(40) }).password).toBeTruthy();
    expect(validateUserForm({ ...valid, password: 'é'.repeat(36) })).toEqual({});
  });

  it('allows a blank password in edit mode', () => {
    expect(validateUserForm({ ...valid, password: '' }, { requirePassword: false })).toEqual({});
  });

  it('still validates a provided password in edit mode', () => {
    expect(
      validateUserForm({ ...valid, password: 'short' }, { requirePassword: false }).password,
    ).toBeTruthy();
  });

  it('requires a known role', () => {
    expect(validateUserForm({ ...valid, role: 'manager' }).role).toBeTruthy();
  });
});

describe('passwordByteLength', () => {
  it('counts UTF-8 bytes, not characters', () => {
    expect(passwordByteLength('abc')).toBe(3);
    expect(passwordByteLength('é')).toBe(2);
  });
});

describe('validateBookingSearch', () => {
  it('accepts a sensible future stay', () => {
    expect(
      validateBookingSearch({
        checkIn: isoDaysFromToday(1),
        checkOut: isoDaysFromToday(3),
        guests: '2',
      }),
    ).toEqual({});
  });

  it('rejects a check-in in the past', () => {
    const errors = validateBookingSearch({
      checkIn: isoDaysFromToday(-1),
      checkOut: isoDaysFromToday(2),
      guests: '2',
    });

    expect(errors.checkIn).toBeTruthy();
  });

  it('rejects a check-out that is not after check-in', () => {
    const sameDay = validateBookingSearch({
      checkIn: isoDaysFromToday(2),
      checkOut: isoDaysFromToday(2),
      guests: '2',
    });
    const earlier = validateBookingSearch({
      checkIn: isoDaysFromToday(3),
      checkOut: isoDaysFromToday(2),
      guests: '2',
    });

    expect(sameDay.checkOut).toBeTruthy();
    expect(earlier.checkOut).toBeTruthy();
  });

  it('rejects a stay longer than 30 nights', () => {
    const errors = validateBookingSearch({
      checkIn: isoDaysFromToday(1),
      checkOut: isoDaysFromToday(32),
      guests: '2',
    });

    expect(errors.checkOut).toBeTruthy();
  });

  it('requires 1 to 6 guests', () => {
    expect(
      validateBookingSearch({
        checkIn: isoDaysFromToday(1),
        checkOut: isoDaysFromToday(2),
        guests: '0',
      }).guests,
    ).toBeTruthy();
    expect(
      validateBookingSearch({
        checkIn: isoDaysFromToday(1),
        checkOut: isoDaysFromToday(2),
        guests: '7',
      }).guests,
    ).toBeTruthy();
  });
});

describe('buildRoomsPath', () => {
  it('builds the rooms URL used by the landing search', () => {
    expect(buildRoomsPath({ checkIn: '2026-12-12', checkOut: '2026-12-14', guests: '2' })).toBe(
      '/rooms?checkIn=2026-12-12&checkOut=2026-12-14&guests=2',
    );
  });
});
