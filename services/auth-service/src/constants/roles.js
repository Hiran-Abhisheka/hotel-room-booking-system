// One source of truth for the staff roles used across the auth-service.
const ROLES = {
  RECEPTIONIST: 'receptionist',
  ADMIN: 'admin',
};

const ALL_ROLES = Object.values(ROLES);

module.exports = {
  ROLES,
  ALL_ROLES,
};
