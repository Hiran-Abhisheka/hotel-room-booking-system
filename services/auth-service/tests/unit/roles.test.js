// Unit tests for the shared role constants and the User model's role field.
const { ROLES, ALL_ROLES } = require('../../src/constants/roles');
const User = require('../../src/models/User');

describe('role constants', () => {
  it('N1: defines receptionist and admin as the only roles', () => {
    expect(ROLES).toEqual({
      RECEPTIONIST: 'receptionist',
      ADMIN: 'admin',
    });
    expect(ALL_ROLES).toEqual(['receptionist', 'admin']);
  });

  it('N1: does not include the removed guest role', () => {
    expect(ALL_ROLES).not.toContain('guest');
  });

  it('N1: the User model uses the shared roles and defaults to receptionist', () => {
    expect(User.schema.path('role').enumValues).toEqual(ALL_ROLES);
    expect(User.schema.path('role').defaultValue).toBe(ROLES.RECEPTIONIST);
  });
});
