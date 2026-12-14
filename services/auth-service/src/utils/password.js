// Password helpers: hash a plain password and compare it with bcryptjs.
// bcryptjs is used instead of bcrypt because it has no native build step.
const bcrypt = require('bcryptjs');

function getBcryptRounds() {
  const rounds = Number.parseInt(process.env.BCRYPT_ROUNDS, 10);

  // Fall back to a safe default when the env value is missing or invalid.
  return Number.isInteger(rounds) && rounds > 0 ? rounds : 10;
}

async function hashPassword(plainPassword) {
  return bcrypt.hash(plainPassword, getBcryptRounds());
}

async function verifyPassword(plainPassword, passwordHash) {
  return bcrypt.compare(plainPassword, passwordHash);
}

// Used on failed logins for unknown emails so a bcrypt compare still runs.
// This makes the response timing close to the wrong-password case.
const DUMMY_PASSWORD_HASH = bcrypt.hashSync('dummy-password-for-timing', getBcryptRounds());

module.exports = {
  hashPassword,
  verifyPassword,
  DUMMY_PASSWORD_HASH,
};
