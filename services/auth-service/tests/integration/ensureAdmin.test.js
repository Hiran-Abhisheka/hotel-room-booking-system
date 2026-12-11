// Integration tests for the idempotent admin seeding helper.
const User = require('../../src/models/User');
const { ensureAdmin } = require('../../src/seed/ensureAdmin');
const { ROLES } = require('../../src/constants/roles');
const { hashPassword, verifyPassword } = require('../../src/utils/password');
const { connectTestDatabase, clearTestDatabase, disconnectTestDatabase } = require('../helpers/db');

const seedInput = {
  name: 'Seed Admin',
  email: 'admin@example.com',
  password: 'password123',
};

beforeAll(async () => {
  await connectTestDatabase();
});

afterEach(async () => {
  jest.restoreAllMocks();
  await clearTestDatabase();
});

afterAll(async () => {
  await disconnectTestDatabase();
});

describe('ensureAdmin', () => {
  it('N7: creates an admin when none exists and normalises the email case', async () => {
    const result = await ensureAdmin({ ...seedInput, email: 'ADMIN@Example.COM' });

    expect(result.created).toBe(true);

    const savedUser = await User.findOne({ email: 'admin@example.com' }).select('+passwordHash');
    expect(savedUser).not.toBeNull();
    expect(savedUser.role).toBe(ROLES.ADMIN);
    expect(savedUser.email).toBe('admin@example.com');
    await expect(verifyPassword(seedInput.password, savedUser.passwordHash)).resolves.toBe(true);
  });

  it('N7: a second call changes nothing', async () => {
    await ensureAdmin(seedInput);
    const firstUser = await User.findOne({ email: seedInput.email }).select('+passwordHash');

    const result = await ensureAdmin({ ...seedInput, password: 'different-password' });

    expect(result.created).toBe(false);
    expect(await User.countDocuments()).toBe(1);

    const secondUser = await User.findOne({ email: seedInput.email }).select('+passwordHash');
    expect(secondUser.passwordHash).toBe(firstUser.passwordHash);
    expect(secondUser.role).toBe(ROLES.ADMIN);
    await expect(verifyPassword(seedInput.password, secondUser.passwordHash)).resolves.toBe(true);
    await expect(verifyPassword('different-password', secondUser.passwordHash)).resolves.toBe(
      false,
    );
  });

  it('N7: does not overwrite an existing user password or role', async () => {
    const originalHash = await hashPassword('original-password');
    await User.create({
      name: 'Existing Receptionist',
      email: 'existing@example.com',
      passwordHash: originalHash,
      role: ROLES.RECEPTIONIST,
    });

    const result = await ensureAdmin({
      name: 'Seed Admin',
      email: 'existing@example.com',
      password: 'new-password-123',
    });

    expect(result.created).toBe(false);

    const savedUser = await User.findOne({ email: 'existing@example.com' }).select('+passwordHash');
    expect(savedUser.role).toBe(ROLES.RECEPTIONIST);
    expect(savedUser.passwordHash).toBe(originalHash);
    await expect(verifyPassword('original-password', savedUser.passwordHash)).resolves.toBe(true);
    await expect(verifyPassword('new-password-123', savedUser.passwordHash)).resolves.toBe(false);
  });

  it('N7: rejects a weak password and creates nothing', async () => {
    await expect(ensureAdmin({ ...seedInput, password: 'short' })).rejects.toThrow(/password/);

    expect(await User.countDocuments()).toBe(0);
  });

  it('N6: rejects an invalid seed email and creates nothing', async () => {
    await expect(ensureAdmin({ ...seedInput, email: 'not-an-email' })).rejects.toThrow(/email/);

    expect(await User.countDocuments()).toBe(0);
  });

  it('N7: never logs the password or the password hash', async () => {
    const logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    await ensureAdmin({ ...seedInput, password: 'super-secret-password' });

    const output = [...logSpy.mock.calls, ...errorSpy.mock.calls].flat().join(' ');
    expect(output).not.toContain('super-secret-password');
    expect(output).not.toMatch(/\$2[aby]\$/);
  });
});
