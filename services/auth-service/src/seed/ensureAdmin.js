// Idempotent admin seeding, used by scripts/seedAdmin.js.
// Running it more than once must never change an existing account.
const User = require('../models/User');
const { ROLES } = require('../constants/roles');
const { hashPassword } = require('../utils/password');
const { validateStaffInput } = require('../utils/validators');

function assertValidSeedInput({ name, email, password }) {
  // The seed uses the same name, email and password rules as staff creation.
  const errors = validateStaffInput({ name, email, password });

  if (errors.length > 0) {
    throw new Error(`Invalid seed admin input: ${errors.join('; ')}`);
  }
}

async function ensureAdmin({ name, email, password }) {
  assertValidSeedInput({ name, email, password });

  const normalizedEmail = email.trim().toLowerCase();
  const existingUser = await User.findOne({ email: normalizedEmail });

  if (existingUser) {
    // Never reset a password or role from a rerun.
    console.log(`[seed-admin] Admin account already exists for ${normalizedEmail}; left unchanged`);
    return { created: false, user: existingUser };
  }

  const passwordHash = await hashPassword(password);
  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    passwordHash,
    role: ROLES.ADMIN,
  });

  console.log(`[seed-admin] Admin account created for ${normalizedEmail}`);

  return { created: true, user };
}

module.exports = {
  ensureAdmin,
};
