// Integration tests for the staff-only auth endpoints.
// Supertest talks to app.js directly; tests use an in-memory MongoDB.
const request = require('supertest');
const app = require('../../src/app');
const User = require('../../src/models/User');
const { ROLES } = require('../../src/constants/roles');
const { hashPassword, verifyPassword } = require('../../src/utils/password');
const { signToken } = require('../../src/utils/token');
const { connectTestDatabase, clearTestDatabase, disconnectTestDatabase } = require('../helpers/db');

const validStaff = {
  name: 'Test Staff',
  email: 'staff@example.com',
  password: 'password123',
};

const nonStringValues = [
  ['an object', { $ne: null }],
  ['an array', ['value']],
  ['a number', 123],
  ['a boolean', true],
  ['null', null],
];

beforeAll(async () => {
  await connectTestDatabase();
});

afterEach(async () => {
  jest.restoreAllMocks();
  await clearTestDatabase();
});

afterAll(async () => {
  await disconnectTestDatabase();
});

function tokenFor(user) {
  return signToken({ id: user.id, role: user.role });
}

async function createUserInDatabase(overrides = {}) {
  return User.create({
    name: 'Existing User',
    email: 'existing@example.com',
    passwordHash: await hashPassword('password123'),
    role: ROLES.RECEPTIONIST,
    ...overrides,
  });
}

async function createAdminToken() {
  const admin = await createUserInDatabase({
    name: 'Admin User',
    email: 'admin@example.com',
    role: ROLES.ADMIN,
  });
  return tokenFor(admin);
}

function login(overrides = {}) {
  return request(app)
    .post('/auth/login')
    .send({ email: validStaff.email, password: validStaff.password, ...overrides });
}

function postStaff(token, overrides = {}) {
  const requestBuilder = request(app).post('/auth/staff');

  if (token) {
    requestBuilder.set('Authorization', `Bearer ${token}`);
  }

  return requestBuilder.send({ ...validStaff, ...overrides });
}

describe('POST /auth/register', () => {
  it('N2: no longer exists and returns 404 in the standard error shape', async () => {
    const response = await request(app).post('/auth/register').send(validStaff);

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      error: {
        code: 'NOT_FOUND',
        message: expect.any(String),
      },
    });
  });
});

describe('POST /auth/staff', () => {
  it('N3: returns 401 without a token', async () => {
    const response = await postStaff(undefined, { email: 'new@example.com' });

    expect(response.status).toBe(401);
    expect(response.body.error.code).toBe('UNAUTHORIZED');
  });

  it('N3: returns 401 for an invalid token', async () => {
    const response = await postStaff('not-a-real-token', { email: 'new@example.com' });

    expect(response.status).toBe(401);
    expect(response.body.error.code).toBe('UNAUTHORIZED');
  });

  it('N3: returns 403 for a receptionist', async () => {
    const receptionist = await createUserInDatabase({
      email: 'receptionist@example.com',
      role: ROLES.RECEPTIONIST,
    });

    const response = await postStaff(tokenFor(receptionist), { email: 'new@example.com' });

    expect(response.status).toBe(403);
    expect(response.body.error.code).toBe('FORBIDDEN');
  });

  it('N3: creates a receptionist by default and never returns passwordHash', async () => {
    const token = await createAdminToken();
    const response = await postStaff(token, { email: 'new@example.com' });

    expect(response.status).toBe(201);
    expect(response.body.user).toEqual(
      expect.objectContaining({
        id: expect.any(String),
        name: validStaff.name,
        email: 'new@example.com',
        role: ROLES.RECEPTIONIST,
        createdAt: expect.any(String),
      }),
    );
    expect(response.body.user.passwordHash).toBeUndefined();
    expect(JSON.stringify(response.body)).not.toContain(validStaff.password);

    const savedUser = await User.findOne({ email: 'new@example.com' }).select('+passwordHash');
    expect(savedUser.role).toBe(ROLES.RECEPTIONIST);
    await expect(verifyPassword(validStaff.password, savedUser.passwordHash)).resolves.toBe(true);
  });

  it('N3: creates an admin when role is admin', async () => {
    const token = await createAdminToken();
    const response = await postStaff(token, { email: 'new-admin@example.com', role: ROLES.ADMIN });

    expect(response.status).toBe(201);
    expect(response.body.user.role).toBe(ROLES.ADMIN);
  });

  it('N3: ignores unknown fields in the body', async () => {
    const token = await createAdminToken();
    const response = await postStaff(token, {
      email: 'ignored@example.com',
      isAdmin: true,
      passwordHash: 'hacked',
    });

    expect(response.status).toBe(201);
    expect(response.body.user.role).toBe(ROLES.RECEPTIONIST);

    const savedUser = await User.findOne({ email: 'ignored@example.com' }).select('+passwordHash');
    expect(savedUser.role).toBe(ROLES.RECEPTIONIST);
    expect(savedUser.passwordHash).not.toBe('hacked');
    expect(savedUser.isAdmin).toBeUndefined();
  });

  it('N3: rejects an invalid role with 400', async () => {
    const token = await createAdminToken();
    const findOneSpy = jest.spyOn(User, 'findOne');

    const response = await postStaff(token, { email: 'new@example.com', role: 'manager' });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
    expect(response.body.error.message).toContain('role');
    expect(findOneSpy).not.toHaveBeenCalled();
  });

  it('N4: trims the name and lowercases the email', async () => {
    const token = await createAdminToken();
    const response = await postStaff(token, {
      name: '  New Staff  ',
      email: '  NEW@EXAMPLE.COM  ',
    });

    expect(response.status).toBe(201);

    const savedUser = await User.findOne({ email: 'new@example.com' });
    expect(savedUser.name).toBe('New Staff');
    expect(savedUser.email).toBe('new@example.com');
  });

  it('N4: rejects an invalid email', async () => {
    const token = await createAdminToken();
    const response = await postStaff(token, { email: 'not-an-email' });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
    expect(response.body.error.message).toContain('email');
  });

  it('N4: rejects a missing name', async () => {
    const token = await createAdminToken();
    const response = await postStaff(token, { name: undefined });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
    expect(response.body.error.message).toContain('name');
  });

  it('N4: rejects a whitespace-only name', async () => {
    const token = await createAdminToken();
    const response = await postStaff(token, { name: '   ' });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
    expect(response.body.error.message).toContain('name');
  });

  it('N4: rejects a name longer than 100 characters', async () => {
    const token = await createAdminToken();
    const response = await postStaff(token, { name: 'a'.repeat(101) });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
    expect(response.body.error.message).toContain('name');
  });

  it('N4: rejects a password shorter than 8 bytes', async () => {
    const token = await createAdminToken();
    const response = await postStaff(token, { password: '1234567' });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
    expect(response.body.error.message).toContain('password');
  });

  it('N4: rejects a password longer than 72 bytes', async () => {
    const token = await createAdminToken();
    const response = await postStaff(token, { password: 'a'.repeat(73) });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
    expect(response.body.error.message).toContain('password');
  });

  it('N4: rejects a multibyte password under 72 characters but over 72 bytes', async () => {
    const token = await createAdminToken();
    const multibytePassword = 'é'.repeat(40);

    expect(multibytePassword.length).toBeLessThan(72);
    expect(Buffer.byteLength(multibytePassword, 'utf8')).toBeGreaterThan(72);

    const response = await postStaff(token, { password: multibytePassword });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
    expect(response.body.error.message).toContain('password');
  });

  it('N4: accepts a multibyte password of exactly 72 bytes', async () => {
    const token = await createAdminToken();
    const multibytePassword = 'é'.repeat(36);

    expect(Buffer.byteLength(multibytePassword, 'utf8')).toBe(72);

    const response = await postStaff(token, {
      email: 'multibyte@example.com',
      password: multibytePassword,
    });

    expect(response.status).toBe(201);
  });

  it('N4: rejects a duplicate email with 409', async () => {
    const token = await createAdminToken();
    await postStaff(token, { email: 'duplicate@example.com' });
    const response = await postStaff(token, { email: 'duplicate@example.com' });

    expect(response.status).toBe(409);
    expect(response.body.error.code).toBe('EMAIL_ALREADY_EXISTS');
  });

  it('N4: treats a duplicate email in a different case as the same email', async () => {
    const token = await createAdminToken();
    await postStaff(token, { email: 'duplicate@example.com' });
    const response = await postStaff(token, { email: 'DUPLICATE@EXAMPLE.COM' });

    expect(response.status).toBe(409);
    expect(response.body.error.code).toBe('EMAIL_ALREADY_EXISTS');
  });
});

describe('N5: staff input type safety', () => {
  it('N5: rejects an array name and does not query the database', async () => {
    const token = await createAdminToken();
    const findOneSpy = jest.spyOn(User, 'findOne');

    const response = await postStaff(token, { email: 'new@example.com', name: ['a'] });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
    expect(findOneSpy).not.toHaveBeenCalled();
  });

  it('N5: rejects an object email and does not query the database', async () => {
    const token = await createAdminToken();
    const findOneSpy = jest.spyOn(User, 'findOne');

    const response = await postStaff(token, { email: { $gt: '' } });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
    expect(findOneSpy).not.toHaveBeenCalled();
  });

  it('N5: rejects an object role and does not query the database', async () => {
    const token = await createAdminToken();
    const findOneSpy = jest.spyOn(User, 'findOne');

    const response = await postStaff(token, { email: 'new@example.com', role: { $ne: 'x' } });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
    expect(findOneSpy).not.toHaveBeenCalled();
  });

  it.each(nonStringValues)('N5: staff creation rejects %s name with 400', async (_label, name) => {
    const token = await createAdminToken();
    const findOneSpy = jest.spyOn(User, 'findOne');

    const response = await postStaff(token, { email: 'new@example.com', name });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
    expect(findOneSpy).not.toHaveBeenCalled();
  });

  it.each(nonStringValues)(
    'N5: staff creation rejects %s email with 400',
    async (_label, email) => {
      const token = await createAdminToken();
      const findOneSpy = jest.spyOn(User, 'findOne');

      const response = await postStaff(token, { email });

      expect(response.status).toBe(400);
      expect(response.body.error.code).toBe('VALIDATION_ERROR');
      expect(findOneSpy).not.toHaveBeenCalled();
    },
  );

  it.each(nonStringValues)(
    'N5: staff creation rejects %s password with 400',
    async (_label, password) => {
      const token = await createAdminToken();
      const findOneSpy = jest.spyOn(User, 'findOne');

      const response = await postStaff(token, { email: 'new@example.com', password });

      expect(response.status).toBe(400);
      expect(response.body.error.code).toBe('VALIDATION_ERROR');
      expect(findOneSpy).not.toHaveBeenCalled();
    },
  );

  it.each(nonStringValues)('N5: staff creation rejects %s role with 400', async (_label, role) => {
    const token = await createAdminToken();
    const findOneSpy = jest.spyOn(User, 'findOne');

    const response = await postStaff(token, { email: 'new@example.com', role });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
    expect(findOneSpy).not.toHaveBeenCalled();
  });
});

describe('POST /auth/login', () => {
  beforeEach(async () => {
    await createUserInDatabase({ email: validStaff.email, name: validStaff.name });
  });

  it('N8: returns a token and the user without passwordHash', async () => {
    const response = await login();

    expect(response.status).toBe(200);
    expect(response.body.token).toEqual(expect.any(String));
    expect(response.body.user).toEqual(
      expect.objectContaining({
        id: expect.any(String),
        email: validStaff.email,
        role: ROLES.RECEPTIONIST,
      }),
    );
    expect(response.body.user.passwordHash).toBeUndefined();
    expect(JSON.stringify(response.body.user)).not.toContain('passwordHash');
  });

  it('N8: gives the same 401 response for a wrong password and an unknown email', async () => {
    const wrongPassword = await login({ password: 'wrong-password' });
    const unknownEmail = await login({ email: 'nobody@example.com' });

    expect(wrongPassword.status).toBe(401);
    expect(unknownEmail.status).toBe(401);
    expect(wrongPassword.body).toEqual(unknownEmail.body);
    expect(wrongPassword.body.error.code).toBe('INVALID_CREDENTIALS');
  });

  it.each(nonStringValues)(
    'N5: login rejects %s email with 400 and does not query the database',
    async (_label, email) => {
      const findOneSpy = jest.spyOn(User, 'findOne');

      const response = await login({ email });

      expect(response.status).toBe(400);
      expect(response.body.error.code).toBe('VALIDATION_ERROR');
      expect(findOneSpy).not.toHaveBeenCalled();
    },
  );

  it.each(nonStringValues)(
    'N5: login rejects %s password with 400 and does not query the database',
    async (_label, password) => {
      const findOneSpy = jest.spyOn(User, 'findOne');

      const response = await login({ password });

      expect(response.status).toBe(400);
      expect(response.body.error.code).toBe('VALIDATION_ERROR');
      expect(findOneSpy).not.toHaveBeenCalled();
    },
  );
});

describe('GET /auth/me', () => {
  it('N9: returns 401 without a token', async () => {
    const response = await request(app).get('/auth/me');

    expect(response.status).toBe(401);
    expect(response.body.error.code).toBe('UNAUTHORIZED');
  });

  it('N9: returns the current staff member without passwordHash', async () => {
    const user = await createUserInDatabase({ email: validStaff.email });
    const response = await request(app)
      .get('/auth/me')
      .set('Authorization', `Bearer ${tokenFor(user)}`);

    expect(response.status).toBe(200);
    expect(response.body.user.id).toBe(user.id);
    expect(response.body.user.email).toBe(validStaff.email);
    expect(response.body.user.passwordHash).toBeUndefined();
  });

  it('N9: returns 401 when the user no longer exists', async () => {
    const user = await createUserInDatabase({ email: validStaff.email });
    const token = tokenFor(user);
    await User.deleteOne({ email: validStaff.email });

    const response = await request(app).get('/auth/me').set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(401);
    expect(response.body.error.code).toBe('UNAUTHORIZED');
  });

  it('N9: rejects a leftover guest token', async () => {
    const guestToken = signToken({ id: '64b000000000000000000001', role: 'guest' });
    const response = await request(app)
      .get('/auth/me')
      .set('Authorization', `Bearer ${guestToken}`);

    expect(response.status).toBe(401);
    expect(response.body.error.code).toBe('UNAUTHORIZED');
  });
});

describe('GET /auth/admin-only', () => {
  it('N10: returns 401 without a token', async () => {
    const response = await request(app).get('/auth/admin-only');

    expect(response.status).toBe(401);
    expect(response.body.error.code).toBe('UNAUTHORIZED');
  });

  it('N10: returns 403 for a receptionist', async () => {
    const receptionist = await createUserInDatabase({
      email: 'receptionist@example.com',
      role: ROLES.RECEPTIONIST,
    });

    const response = await request(app)
      .get('/auth/admin-only')
      .set('Authorization', `Bearer ${tokenFor(receptionist)}`);

    expect(response.status).toBe(403);
    expect(response.body.error.code).toBe('FORBIDDEN');
  });

  it('N10: returns 200 for an admin', async () => {
    const admin = await createUserInDatabase({ email: 'admin@example.com', role: ROLES.ADMIN });

    const response = await request(app)
      .get('/auth/admin-only')
      .set('Authorization', `Bearer ${tokenFor(admin)}`);

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ message: 'admin ok' });
  });
});

describe('GET /auth/staff-only', () => {
  it('N10: returns 401 without a token', async () => {
    const response = await request(app).get('/auth/staff-only');

    expect(response.status).toBe(401);
    expect(response.body.error.code).toBe('UNAUTHORIZED');
  });

  it('N10: returns 200 for a receptionist', async () => {
    const receptionist = await createUserInDatabase({
      email: 'receptionist@example.com',
      role: ROLES.RECEPTIONIST,
    });

    const response = await request(app)
      .get('/auth/staff-only')
      .set('Authorization', `Bearer ${tokenFor(receptionist)}`);

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ message: 'staff ok' });
  });

  it('N10: returns 200 for an admin', async () => {
    const admin = await createUserInDatabase({ email: 'admin@example.com', role: ROLES.ADMIN });

    const response = await request(app)
      .get('/auth/staff-only')
      .set('Authorization', `Bearer ${tokenFor(admin)}`);

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ message: 'staff ok' });
  });
});

describe('error handling', () => {
  it('N11: returns the standard error shape for an unknown route', async () => {
    const response = await request(app).get('/does-not-exist');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      error: {
        code: 'NOT_FOUND',
        message: expect.any(String),
      },
    });
  });

  it('N11: returns 400 with the standard error shape for invalid JSON', async () => {
    const response = await request(app)
      .post('/auth/login')
      .set('Content-Type', 'application/json')
      .send('{"email": "broken"');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: {
        code: 'INVALID_JSON',
        message: expect.any(String),
      },
    });
  });

  it('N11: no auth response body contains passwordHash', async () => {
    const adminToken = await createAdminToken();
    const staffResponse = await postStaff(adminToken, { email: 'new@example.com' });
    await createUserInDatabase({ email: validStaff.email });
    const loginResponse = await login();
    const meResponse = await request(app)
      .get('/auth/me')
      .set('Authorization', `Bearer ${loginResponse.body.token}`);
    const badLogin = await login({ password: 'wrong-password' });

    const bodies = [staffResponse.body, loginResponse.body, meResponse.body, badLogin.body];

    for (const body of bodies) {
      expect(JSON.stringify(body)).not.toContain('passwordHash');
    }
    expect(JSON.stringify(badLogin.body)).not.toContain(loginResponse.body.token);
  });

  it('N11: returns 500 with the standard error shape for an unexpected error', async () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    // login() chains .select() after findOne(), so the mock must support that chain.
    jest.spyOn(User, 'findOne').mockImplementationOnce(() => ({
      select: () => Promise.reject(new Error('database exploded')),
    }));

    const response = await login();

    expect(response.status).toBe(500);
    expect(response.body).toEqual({
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Internal server error',
      },
    });
    expect(JSON.stringify(response.body)).not.toContain('database exploded');
    expect(consoleSpy).toHaveBeenCalled();
  });
});
