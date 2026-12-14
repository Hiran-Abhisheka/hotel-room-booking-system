// Shared staff roles, mirroring the auth-service constants.
export const ROLES = {
  RECEPTIONIST: 'receptionist',
  ADMIN: 'admin',
};

export const ALL_ROLES = Object.values(ROLES);

export const ROLE_LABELS = {
  [ROLES.RECEPTIONIST]: 'Receptionist',
  [ROLES.ADMIN]: 'Admin',
};
