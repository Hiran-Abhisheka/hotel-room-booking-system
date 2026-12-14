// Express middleware factory: allows only the roles passed to it.
const { ALL_ROLES } = require('../constants/roles');

function authorize(...roles) {
  return function authorizeRoles(req, res, next) {
    if (!req.user) {
      return res.status(401).json({
        error: {
          code: 'UNAUTHORIZED',
          message: 'Authentication required',
        },
      });
    }

    if (!ALL_ROLES.includes(req.user.role) || !roles.includes(req.user.role)) {
      return res.status(403).json({
        error: {
          code: 'FORBIDDEN',
          message: 'You do not have permission to access this resource',
        },
      });
    }

    return next();
  };
}

module.exports = authorize;
