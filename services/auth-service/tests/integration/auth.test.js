// Integration tests for the auth endpoints.
// Supertest talks to app.js directly; tests use an in-memory MongoDB.
const request = require('supertest');
const app = require('../../src/app');
const User = require('../../src/models/User');
const { hashPassword } = require('../../src/utils/password');
const { signToken } = require('../../src/utils/token');
const { connectTestDatabase, clearTestDatabase, disconnectTestDatabase } = require('../helpers/db');

const validUser = {
  name: 'Test Guest',
  email: 'test@example.com',
  password: 'password123',
};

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

function register(overrides = {}) {
  return request(app)
    .post('/auth/register')
    .send({ ...validUser, ...overrides });
}

function login(overrides = {}) {
  return request(app)
    .post('/auth/login')
    .send({ email: validUser.email, password: validUser.password, ...overrides });
}

async function createUserInDatabase(overrides = {}) {
  return User.create({
    name: 'Existing User',
    email: 'existing@example.com',
    passwordHash: await hashPassword('password123'),
    role: 'guest',
    ...overrides,
  });
}

describe('POST /auth/register', () => {
  it('R2, R14: creates a guest and never returns passwordHash', async () => {
    const response = await register();

    expect(response.status).toBe(201);
    expect(response.body.user).toEqual(
      expect.objectContaining({
        id: expect.any(String),
        name: validUser.name,
        email: validUser.email,
        role: 'guest',
        createdAt: expect.any(String),
      }),
    );
    expect(response.body.user.passwordHash).toBeUndefined();
    expect(JSON.stringify(response.body)).not.toContain('passwordHash');
    expect(JSON.stringify(response.body)).not.toContain(validUser.password);
  });

  it('R3: rejects an invalid email with 400 and a useful message', async () => {
    const response = await register({ email: 'not-an-email' });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
    expect(response.body.error.message).toContain('email');
  });

  it('R3: rejects a password shorter than 8 characters', async () => {
    const response = await register({ password: '1234567' });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
    expect(response.body.error.message).toContain('password');
  });

  it('R3: rejects a password longer than 72 characters', async () => {
    const response = await register({ password: 'a'.repeat(73) });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
    expect(response.body.error.message).toContain('password');
  });

  it('R3: rejects a missing name', async () => {
    const response = await request(app)
      .post('/auth/register')
      .send({ email: validUser.email, password: validUser.password });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
    expect(response.body.error.message).toContain('name');
  });

  it('R4: rejects a duplicate email with 409', async () => {
    await register();
    const response = await register();

    expect(response.status).toBe(409);
    expect(response.body.error.code).toBe('EMAIL_ALREADY_EXISTS');
  });

  it('R4: treats a duplicate email in a different case as the same email', async () => {
    await register();
    const response = await register({ email: 'TEST@EXAMPLE.COM' });

    expect(response.status).toBe(409);
    expect(response.body.error.code).toBe('EMAIL_ALREADY_EXISTS');
  });

  it('R5: ignores role sent in the register body', async () => {
    const response = await register({ role: 'admin' });

    expect(response.status).toBe(201);
    expect(response.body.user.role).toBe('guest');

    const savedUser = await User.findOne({ email: validUser.email });
    expect(savedUser.role).toBe('guest');
  });
});

describe('POST /auth/login', () => {
  beforeEach(async () => {
    await register();
  });

  it('R6: returns a token and the user without passwordHash', async () => {
    const response = await login();

    expect(response.status).toBe(200);
    expect(response.body.token).toEqual(expect.any(String));
    expect(response.body.user).toEqual(
      expect.objectContaining({
        id: expect.any(String),
        email: validUser.email,
        role: 'guest',
      }),
    );
    expect(response.body.user.passwordHash).toBeUndefined();
    expect(JSON.stringify(response.body.user)).not.toContain('passwordHash');
  });

  it('R7: gives the same 401 response for a wrong password and an unknown email', async () => {
    const wrongPassword = await login({ password: 'wrong-password' });
    const unknownEmail = await login({ email: 'nobody@example.com' });

    expect(wrongPassword.status).toBe(401);
    expect(unknownEmail.status).toBe(401);
    expect(wrongPassword.body).toEqual(unknownEmail.body);
    expect(wrongPassword.body.error.code).toBe('INVALID_CREDENTIALS');
  });
});

describe('GET /auth/me', () => {
  it('R11: returns 401 without a token', async () => {
    const response = await request(app).get('/auth/me');

    expect(response.status).toBe(401);
    expect(response.body.error.code).toBe('UNAUTHORIZED');
  });

  it('R11: returns the current user without passwordHash', async () => {
    const registered = await register();
    const token = signToken({ id: registered.body.user.id, role: 'guest' });

    const response = await request(app).get('/auth/me').set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.user.id).toBe(registered.body.user.id);
    expect(response.body.user.email).toBe(validUser.email);
    expect(response.body.user.passwordHash).toBeUndefined();
  });

  it('R11: returns 401 when the user no longer exists', async () => {
    const registered = await register();
    const token = signToken({ id: registered.body.user.id, role: 'guest' });
    await User.deleteOne({ email: validUser.email });

    const response = await request(app).get('/auth/me').set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(401);
    expect(response.body.error.code).toBe('UNAUTHORIZED');
  });
});

describe('GET /auth/admin-only', () => {
  it('R10, R12: returns 401 without a token', async () => {
    const response = await request(app).get('/auth/admin-only');

    expect(response.status).toBe(401);
    expect(response.body.error.code).toBe('UNAUTHORIZED');
  });

  it('R10, R12: returns 403 for a guest', async () => {
    const guest = await createUserInDatabase({ role: 'guest' });
    const token = signToken({ id: guest.id, role: 'guest' });

    const response = await request(app)
      .get('/auth/admin-only')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(403);
    expect(response.body.error.code).toBe('FORBIDDEN');
  });

  it('R10, R12: returns 200 for an admin', async () => {
    const admin = await createUserInDatabase({ role: 'admin' });
    const token = signToken({ id: admin.id, role: 'admin' });

    const response = await request(app)
      .get('/auth/admin-only')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ message: 'admin ok' });
  });
});

describe('error handling', () => {
  it('R13: returns the standard error shape for an unknown route', async () => {
    const response = await request(app).get('/does-not-exist');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      error: {
        code: 'NOT_FOUND',
        message: expect.any(String),
      },
    });
  });

  it('R13: returns 400 with the standard error shape for invalid JSON', async () => {
    const response = await request(app)
      .post('/auth/register')
      .set('Content-Type', 'application/json')
      .send('{"name": "broken"');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: {
        code: 'INVALID_JSON',
        message: expect.any(String),
      },
    });
  });

  it('R14: no auth response body contains passwordHash', async () => {
    const registered = await register();
    const loginResponse = await login();
    const meResponse = await request(app)
      .get('/auth/me')
      .set('Authorization', `Bearer ${loginResponse.body.token}`);
    const badLogin = await login({ password: 'wrong-password' });

    const bodies = [registered.body, loginResponse.body, meResponse.body, badLogin.body];

    for (const body of bodies) {
      expect(JSON.stringify(body)).not.toContain('passwordHash');
    }
    expect(JSON.stringify(badLogin.body)).not.toContain(loginResponse.body.token);
  });

  it('R13: returns 500 with the standard error shape for an unexpected error', async () => {
    // Force the database call to fail so the central error handler is used.
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    jest.spyOn(User, 'findOne').mockRejectedValueOnce(new Error('database exploded'));

    const response = await register();

    expect(response.status).toBe(500);
    expect(response.body).toEqual({
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Internal server error',
      },
    });
    // The real error message and stack stay on the server.
    expect(JSON.stringify(response.body)).not.toContain('database exploded');
    expect(consoleSpy).toHaveBeenCalled();
  });
});
