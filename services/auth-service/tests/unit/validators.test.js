// Unit tests for the hand-written input validators (no validation library).
const { validateRegisterInput, validateLoginInput } = require('../../src/utils/validators');

describe('register input validation', () => {
  it('R3: accepts a valid name, email and password', () => {
    const errors = validateRegisterInput({
      name: 'Test Guest',
      email: 'test@example.com',
      password: 'password123',
    });

    expect(errors).toEqual([]);
  });

  it('R3: requires a name', () => {
    const errors = validateRegisterInput({
      email: 'test@example.com',
      password: 'password123',
    });

    expect(errors.some((error) => error.includes('name'))).toBe(true);
  });

  it('R3: rejects a whitespace-only name', () => {
    const errors = validateRegisterInput({
      name: '   ',
      email: 'test@example.com',
      password: 'password123',
    });

    expect(errors.some((error) => error.includes('name'))).toBe(true);
  });

  it('R3: rejects a name longer than 100 characters', () => {
    const errors = validateRegisterInput({
      name: 'a'.repeat(101),
      email: 'test@example.com',
      password: 'password123',
    });

    expect(errors.some((error) => error.includes('name'))).toBe(true);
  });

  it('R3: rejects an invalid email address', () => {
    const errors = validateRegisterInput({
      name: 'Test Guest',
      email: 'not-an-email',
      password: 'password123',
    });

    expect(errors.some((error) => error.includes('email'))).toBe(true);
  });

  it('R3: rejects a password shorter than 8 characters', () => {
    const errors = validateRegisterInput({
      name: 'Test Guest',
      email: 'test@example.com',
      password: '1234567',
    });

    expect(errors.some((error) => error.includes('password'))).toBe(true);
  });

  it('R3: rejects a password longer than 72 characters', () => {
    const errors = validateRegisterInput({
      name: 'Test Guest',
      email: 'test@example.com',
      password: 'a'.repeat(73),
    });

    expect(errors.some((error) => error.includes('password'))).toBe(true);
  });

  it('R3: accepts passwords with exactly 8 and 72 characters', () => {
    expect(
      validateRegisterInput({
        name: 'Test Guest',
        email: 'test@example.com',
        password: 'a'.repeat(8),
      }),
    ).toEqual([]);
    expect(
      validateRegisterInput({
        name: 'Test Guest',
        email: 'test@example.com',
        password: 'a'.repeat(72),
      }),
    ).toEqual([]);
  });

  it('R5: ignores unknown fields such as role', () => {
    const errors = validateRegisterInput({
      name: 'Test Guest',
      email: 'test@example.com',
      password: 'password123',
      role: 'admin',
    });

    expect(errors).toEqual([]);
  });
});

describe('login input validation', () => {
  it('R6: accepts an email and password', () => {
    expect(validateLoginInput({ email: 'test@example.com', password: 'password123' })).toEqual([]);
  });

  it('R6: requires both email and password', () => {
    const errors = validateLoginInput({});

    expect(errors).toHaveLength(2);
    expect(errors.some((error) => error.includes('email'))).toBe(true);
    expect(errors.some((error) => error.includes('password'))).toBe(true);
  });
});
