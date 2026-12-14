// JWT helpers: sign and verify tokens with the shared JWT_SECRET.
const jwt = require('jsonwebtoken');

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error('JWT_SECRET environment variable is required');
  }

  return secret;
}

function signToken(user) {
  return jwt.sign({ sub: user.id, role: user.role }, getJwtSecret(), {
    algorithm: 'HS256',
    expiresIn: process.env.JWT_EXPIRES_IN || '1h',
  });
}

function verifyToken(token) {
  // Pinning the algorithm stops tokens signed with a different algorithm.
  return jwt.verify(token, getJwtSecret(), { algorithms: ['HS256'] });
}

module.exports = {
  getJwtSecret,
  signToken,
  verifyToken,
};
