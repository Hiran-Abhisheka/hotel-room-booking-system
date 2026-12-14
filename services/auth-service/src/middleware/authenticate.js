// Express middleware: checks the Bearer token and puts the user on req.user.
const { ALL_ROLES } = require('../constants/roles');
const { verifyToken } = require('../utils/token');

function sendUnauthorized(res, message) {
  return res.status(401).json({
    error: {
      code: 'UNAUTHORIZED',
      message,
    },
  });
}

function authenticate(req, res, next) {
  const header = req.headers.authorization;

  if (!header) {
    return sendUnauthorized(res, 'Authentication required');
  }

  const match = /^Bearer (.+)$/.exec(header);

  if (!match) {
    return sendUnauthorized(res, 'Authentication required');
  }

  try {
    const payload = verifyToken(match[1]);

    // A token must contain both fields and a role the service still knows.
    if (!payload.sub || !payload.role || !ALL_ROLES.includes(payload.role)) {
      return sendUnauthorized(res, 'Invalid or expired token');
    }

    req.user = { id: payload.sub, role: payload.role };
    return next();
  } catch {
    // Covers expired, tampered, malformed and wrongly signed tokens.
    return sendUnauthorized(res, 'Invalid or expired token');
  }
}

module.exports = authenticate;
