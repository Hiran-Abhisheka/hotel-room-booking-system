// Controller for the auth endpoints. Controllers stay thin: validation,
// hashing and token work is done by the small helper modules.
const User = require('../models/User');
const { createHttpError } = require('../utils/httpError');
const { DUMMY_PASSWORD_HASH, verifyPassword } = require('../utils/password');
const { signToken } = require('../utils/token');
const { validateLoginInput } = require('../utils/validators');

async function login(req, res, next) {
  try {
    const { email, password } = req.body || {};

    const validationErrors = validateLoginInput({ email, password });
    if (validationErrors.length > 0) {
      throw createHttpError(
        400,
        'VALIDATION_ERROR',
        `Validation failed: ${validationErrors.join('; ')}`,
      );
    }

    const normalizedEmail = email.trim().toLowerCase();

    // passwordHash is hidden by default, so login must ask for it explicitly.
    const user = await User.findOne({ email: normalizedEmail }).select('+passwordHash');

    // Always run one bcrypt compare, even for an unknown email, to keep timing similar.
    const hashToCheck = user ? user.passwordHash : DUMMY_PASSWORD_HASH;
    const passwordMatches = await verifyPassword(password, hashToCheck);

    if (!user || !passwordMatches) {
      // Same message and code for both cases so attackers cannot discover emails.
      throw createHttpError(401, 'INVALID_CREDENTIALS', 'Invalid email or password');
    }

    const token = signToken(user);

    res.status(200).json({ token, user: user.toJSON() });
  } catch (error) {
    next(error);
  }
}

async function getMe(req, res, next) {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      throw createHttpError(401, 'UNAUTHORIZED', 'User no longer exists');
    }

    res.status(200).json({ user: user.toJSON() });
  } catch (error) {
    // A token with an invalid id is treated like a missing user.
    if (error.name === 'CastError') {
      return next(createHttpError(401, 'UNAUTHORIZED', 'User no longer exists'));
    }

    next(error);
  }
}

function getAdminOnly(req, res) {
  res.status(200).json({ message: 'admin ok' });
}

module.exports = { login, getMe, getAdminOnly };
