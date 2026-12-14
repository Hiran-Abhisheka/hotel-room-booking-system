// Unit tests for the hand-written staff and login validators.
const { validateStaffInput, validateLoginInput } = require('../../src/utils/validators');

const validStaff = {
  name: 'Test Staff',
  email: 'staff@example.com',
  password: 'password123',
  role: 'receptionist',
};

function staffErrors(overrides = {}) {
  return validateStaffInput({ ...validStaff, ...overrides });
}

const nonStringValues = [
  ['an object', { $ne: 'value' }],
  ['an array', ['value']],
  ['a number', 123],
  ['a boolean', true],
  ['null', null],
];

describe('staff input validation', () => {
  it('N4: accepts a valid receptionist', () => {
    expect(staffErrors()).toEqual([]);
  });

  it('N4: accepts a valid admin', () => {
    expect(staffErrors({ role: 'admin' })).toEqual([]);
  });

  it('N4: defaults an omitted role to receptionist', () => {
    expect(
      validateStaffInput({
        name: 'Test Staff',
        email: 'staff@example.com',
        password: 'password123',
      }),
    ).toEqual([]);
  });

  it('N4: rejects an invalid role', () => {
    expect(staffErrors({ role: 'manager' }).some((error) => error.includes('role'))).toBe(true);
  });

  it('N4: requires a name', () => {
    expect(staffErrors({ name: undefined }).some((error) => error.includes('name'))).toBe(true);
  });

  it('N4: rejects a whitespace-only name', () => {
    expect(staffErrors({ name: '   ' }).some((error) => error.includes('name'))).toBe(true);
  });

  it('N4: rejects a name longer than 100 characters', () => {
    expect(staffErrors({ name: 'a'.repeat(101) }).some((error) => error.includes('name'))).toBe(
      true,
    );
  });

  it('N4: rejects an invalid email address', () => {
    expect(staffErrors({ email: 'not-an-email' }).some((error) => error.includes('email'))).toBe(
      true,
    );
  });

  it('N4: rejects a password shorter than 8 bytes', () => {
    expect(staffErrors({ password: '1234567' }).some((error) => error.includes('password'))).toBe(
      true,
    );
  });

  it('N4: rejects a password longer than 72 bytes', () => {
    expect(
      staffErrors({ password: 'a'.repeat(73) }).some((error) => error.includes('password')),
    ).toBe(true);
  });

  it('N4: accepts passwords with exactly 8 and 72 bytes', () => {
    expect(staffErrors({ password: 'a'.repeat(8) })).toEqual([]);
    expect(staffErrors({ password: 'a'.repeat(72) })).toEqual([]);
  });

  it('N4: rejects a multibyte password that is under 72 characters but over 72 bytes', () => {
    const multibytePassword = 'é'.repeat(40);

    expect(multibytePassword.length).toBeLessThan(72);
    expect(Buffer.byteLength(multibytePassword, 'utf8')).toBeGreaterThan(72);
    expect(
      staffErrors({ password: multibytePassword }).some((error) => error.includes('password')),
    ).toBe(true);
  });

  it('N4: accepts a multibyte password with exactly 72 bytes', () => {
    const multibytePassword = 'é'.repeat(36);

    expect(Buffer.byteLength(multibytePassword, 'utf8')).toBe(72);
    expect(staffErrors({ password: multibytePassword })).toEqual([]);
  });

  it.each(nonStringValues)('N5: rejects %s name', (_label, name) => {
    expect(staffErrors({ name }).some((error) => error.includes('name'))).toBe(true);
  });

  it.each(nonStringValues)('N5: rejects %s email', (_label, email) => {
    expect(staffErrors({ email }).some((error) => error.includes('email'))).toBe(true);
  });

  it.each(nonStringValues)('N5: rejects %s password', (_label, password) => {
    expect(staffErrors({ password }).some((error) => error.includes('password'))).toBe(true);
  });

  it.each(nonStringValues)('N5: rejects %s role', (_label, role) => {
    expect(staffErrors({ role }).some((error) => error.includes('role'))).toBe(true);
  });

  it('N3: ignores unknown fields such as isAdmin', () => {
    expect(staffErrors({ isAdmin: true })).toEqual([]);
  });
});

describe('login input validation', () => {
  it('N8: accepts an email and password', () => {
    expect(validateLoginInput({ email: 'staff@example.com', password: 'password123' })).toEqual([]);
  });

  it('N8: requires both email and password', () => {
    const errors = validateLoginInput({});

    expect(errors).toHaveLength(2);
    expect(errors.some((error) => error.includes('email'))).toBe(true);
    expect(errors.some((error) => error.includes('password'))).toBe(true);
  });

  it.each(nonStringValues)('N5: rejects %s email', (_label, email) => {
    expect(
      validateLoginInput({ email, password: 'password123' }).some((error) =>
        error.includes('email'),
      ),
    ).toBe(true);
  });

  it.each(nonStringValues)('N5: rejects %s password', (_label, password) => {
    expect(
      validateLoginInput({ email: 'staff@example.com', password }).some((error) =>
        error.includes('password'),
      ),
    ).toBe(true);
  });
});
