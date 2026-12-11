// Unit tests for the password helpers (hash and compare).
const bcrypt = require('bcryptjs');
const { hashPassword, verifyPassword, DUMMY_PASSWORD_HASH } = require('../../src/utils/password');

describe('password helpers', () => {
  it('R2: hashes a password with bcryptjs instead of storing plaintext', async () => {
    const plainPassword = 'correct-horse-battery';
    const hash = await hashPassword(plainPassword);

    expect(hash).not.toBe(plainPassword);
    expect(hash).toMatch(/^\$2[aby]\$/);
  });

  it('R2: verifies the correct password against its hash', async () => {
    const hash = await hashPassword('correct-horse-battery');

    await expect(verifyPassword('correct-horse-battery', hash)).resolves.toBe(true);
  });

  it('R7: rejects a wrong password', async () => {
    const hash = await hashPassword('correct-horse-battery');

    await expect(verifyPassword('wrong-password', hash)).resolves.toBe(false);
  });

  it('R2: uses the BCRYPT_ROUNDS setting', async () => {
    const hash = await hashPassword('correct-horse-battery');

    expect(bcrypt.getRounds(hash)).toBe(4);
  });

  it('R7: provides a dummy hash that never matches a login password', async () => {
    await expect(verifyPassword('anything-at-all', DUMMY_PASSWORD_HASH)).resolves.toBe(false);
  });
});
