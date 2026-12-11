// Integration tests for the admin-only Users CRUD endpoints (U1-U9).
// Supertest talks to app.js directly and an in-memory MongoDB holds the data.
const request = require('supertest');
const app = require('../../src/app');
const User = require('../../src/models/User');
const { ROLES } = require('../../src/constants/roles');
const { hashPassword, verifyPassword } = require('../../src/utils/password');
const { signToken } = require('../../src/utils/token');
const { connectTestDatabase, clearTestDatabase, disconnectTestDatabase } = require('../helpers/db');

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

async function createUser(overrides = {}) {
  return User.create({
    name: 'Existing User',
    email: `user-${Date.now()}-${Math.random().toString(16).slice(2)}@example.com`,
    passwordHash: await hashPassword('password123'),
    role: ROLES.RECEPTIONIST,
    ...overrides,
  });
}

async function createAdmin(overrides = {}) {
  return createUser({ name: 'Admin User', role: ROLES.ADMIN, ...overrides });
}

function getUsers(token, query = '') {
  const builder = request(app).get(`/users${query}`);
  if (token) {
    builder.set('Authorization', `Bearer ${token}`);
  }
  return builder;
}

function getUser(token, id) {
  const builder = request(app).get(`/users/${id}`);
  if (token) {
    builder.set('Authorization', `Bearer ${token}`);
  }
  return builder;
}

function postUser(token, body) {
  const builder = request(app).post('/users');
  if (token) {
    builder.set('Authorization', `Bearer ${token}`);
  }
  return builder.send(body);
}

function putUser(token, id, body) {
  const builder = request(app).put(`/users/${id}`);
  if (token) {
    builder.set('Authorization', `Bearer ${token}`);
  }
  return builder.send(body);
}

function deleteUser(token, id) {
  const builder = request(app).delete(`/users/${id}`);
  if (token) {
    builder.set('Authorization', `Bearer ${token}`);
  }
  return builder;
}

describe('U1: GET /users', () => {
  it('U1: returns the paginated envelope with defaults', async () => {
    const admin = await createAdmin();
    await createUser({ name: 'Alice', email: 'alice@example.com' });
    await createUser({ name: 'Bob', email: 'bob@example.com' });

    const response = await getUsers(tokenFor(admin));

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      data: expect.any(Array),
      page: 1,
      limit: 20,
      total: 3,
      totalPages: 1,
    });
    expect(response.body.data).toHaveLength(3);
  });

  it('U1: sorts by createdAt descending', async () => {
    const admin = await createAdmin({ createdAt: new Date('2026-01-01T00:00:00Z') });
    await createUser({ name: 'Older', createdAt: new Date('2025-01-01T00:00:00Z') });
    await createUser({ name: 'Newer', createdAt: new Date('2026-02-01T00:00:00Z') });

    const response = await getUsers(tokenFor(admin));

    expect(response.status).toBe(200);
    expect(response.body.data.map((user) => user.name)).toEqual(['Newer', 'Admin User', 'Older']);
  });

  it('U1: applies page and limit and computes totalPages', async () => {
    const admin = await createAdmin();
    for (let index = 0; index < 11; index += 1) {
      await createUser({ name: `User ${index}`, email: `user${index}@example.com` });
    }

    const response = await getUsers(tokenFor(admin), '?page=2&limit=5');

    expect(response.status).toBe(200);
    expect(response.body.page).toBe(2);
    expect(response.body.limit).toBe(5);
    expect(response.body.total).toBe(12);
    expect(response.body.totalPages).toBe(3);
    expect(response.body.data).toHaveLength(5);
  });

  it('U1: searches name OR email case-insensitively', async () => {
    const admin = await createAdmin();
    await createUser({ name: 'Grace Hopper', email: 'grace@example.com' });
    await createUser({ name: 'Alan Turing', email: 'alan@example.com' });

    const byName = await getUsers(tokenFor(admin), '?search=grace');
    expect(byName.status).toBe(200);
    expect(byName.body.data.map((user) => user.name)).toEqual(['Grace Hopper']);

    const byEmail = await getUsers(tokenFor(admin), '?search=ALAN@EXAMPLE');
    expect(byEmail.status).toBe(200);
    expect(byEmail.body.data.map((user) => user.name)).toEqual(['Alan Turing']);
  });

  it('U1: trims the search value', async () => {
    const admin = await createAdmin();
    await createUser({ name: 'Grace Hopper', email: 'grace@example.com' });

    const response = await getUsers(tokenFor(admin), '?search=  grace  ');

    expect(response.status).toBe(200);
    expect(response.body.data.map((user) => user.name)).toEqual(['Grace Hopper']);
  });

  it('U1: rejects a search longer than 100 characters', async () => {
    const admin = await createAdmin();

    const response = await getUsers(tokenFor(admin), `?search=${'a'.repeat(101)}`);

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('U1: filters by role', async () => {
    const admin = await createAdmin();
    await createUser({ name: 'Desk', role: ROLES.RECEPTIONIST });

    const response = await getUsers(tokenFor(admin), '?role=receptionist');

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);
    expect(response.body.data[0].role).toBe(ROLES.RECEPTIONIST);
  });

  it('U1: rejects an unknown role with 400', async () => {
    const admin = await createAdmin();

    const response = await getUsers(tokenFor(admin), '?role=manager');

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });

  it.each(['?page=0', '?page=-1', '?page=abc', '?page=1.5', '?limit=0', '?limit=101', '?limit=abc'])(
    'U1: rejects invalid pagination %s',
    async (query) => {
      const admin = await createAdmin();

      const response = await getUsers(tokenFor(admin), query);

      expect(response.status).toBe(400);
      expect(response.body.error.code).toBe('VALIDATION_ERROR');
    },
  );

  it('U1/U9: never returns passwordHash', async () => {
    const admin = await createAdmin();

    const response = await getUsers(tokenFor(admin));

    expect(response.status).toBe(200);
    expect(JSON.stringify(response.body)).not.toContain('passwordHash');
  });
});

describe('U2: query injection safety', () => {
  it.each([
    ['?search[$ne]=x', 'object search'],
    ['?role[$ne]=admin', 'object role'],
    ['?page[]=1', 'array page'],
    ['?limit[$ne]=1', 'object limit'],
  ])('U2: rejects %s (%s) with 400', async (query) => {
    const admin = await createAdmin();

    const response = await getUsers(tokenFor(admin), query);

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('U2: invalid query never reaches the database', async () => {
    const admin = await createAdmin();
    const countSpy = jest.spyOn(User, 'countDocuments');
    const findSpy = jest.spyOn(User, 'find');

    const response = await getUsers(tokenFor(admin), '?search[$ne]=x');

    expect(response.status).toBe(400);
    expect(countSpy).not.toHaveBeenCalled();
    expect(findSpy).not.toHaveBeenCalled();
  });

  it('U2: search=.* is escaped and does not match everything', async () => {
    const admin = await createAdmin();
    await createUser({ name: 'Alice', email: 'alice@example.com' });
    await createUser({ name: 'Bob', email: 'bob@example.com' });

    const response = await getUsers(tokenFor(admin), '?search=.*');

    expect(response.status).toBe(200);
    expect(response.body.total).toBe(0);
    expect(response.body.data).toHaveLength(0);
  });

  it('U2: search matches a literal dot and star when they exist', async () => {
    const admin = await createAdmin();
    await createUser({ name: 'A.*B', email: 'astar@example.com' });
    await createUser({ name: 'Alice', email: 'alice@example.com' });

    const response = await getUsers(tokenFor(admin), '?search=.*');

    expect(response.status).toBe(200);
    expect(response.body.data.map((user) => user.name)).toEqual(['A.*B']);
  });
});

describe('U3: GET /users/:id', () => {
  it('U3: returns one user without passwordHash', async () => {
    const admin = await createAdmin();
    const target = await createUser({ name: 'Target', email: 'target@example.com' });

    const response = await getUser(tokenFor(admin), target.id);

    expect(response.status).toBe(200);
    expect(response.body.user).toEqual(
      expect.objectContaining({ id: target.id, name: 'Target', email: 'target@example.com' }),
    );
    expect(JSON.stringify(response.body)).not.toContain('passwordHash');
  });

  it.each(['abc', 'zzzzzzzzzzzzzzzzzzzzzzzz', '123'])('U3: rejects invalid id %s with 400', async (id) => {
    const admin = await createAdmin();

    const response = await getUser(tokenFor(admin), id);

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('U3: returns 404 for a well-formed missing id', async () => {
    const admin = await createAdmin();

    const response = await getUser(tokenFor(admin), '64b000000000000000000001');

    expect(response.status).toBe(404);
    expect(response.body.error.code).toBe('NOT_FOUND');
  });
});

describe('U4: POST /users', () => {
  it('U4: creates a receptionist and matches POST /auth/staff', async () => {
    const admin = await createAdmin();
    const body = { name: 'New Staff', email: 'new@example.com', password: 'password123' };

    const created = await postUser(tokenFor(admin), body);
    const staffResponse = await request(app)
      .post('/auth/staff')
      .set('Authorization', `Bearer ${tokenFor(admin)}`)
      .send({ ...body, email: 'other@example.com' });

    expect(created.status).toBe(201);
    expect(created.body.user).toEqual(
      expect.objectContaining({ email: 'new@example.com', role: ROLES.RECEPTIONIST }),
    );
    expect(JSON.stringify(created.body)).not.toContain('passwordHash');
    expect(staffResponse.status).toBe(201);
    expect(Object.keys(staffResponse.body)).toEqual(Object.keys(created.body));
  });

  it('U4: still supports creating an admin through /auth/staff', async () => {
    const admin = await createAdmin();

    const response = await request(app)
      .post('/auth/staff')
      .set('Authorization', `Bearer ${tokenFor(admin)}`)
      .send({ name: 'Second Admin', email: 'second@example.com', password: 'password123', role: 'admin' });

    expect(response.status).toBe(201);
    expect(response.body.user.role).toBe(ROLES.ADMIN);
  });
});

describe('U5: PUT /users/:id', () => {
  it('U5: updates name, role and password', async () => {
    const admin = await createAdmin();
    const target = await createUser({ name: 'Old Name', email: 'target@example.com' });

    const response = await putUser(tokenFor(admin), target.id, {
      name: '  New Name  ',
      role: ROLES.ADMIN,
      password: 'newpassword123',
    });

    expect(response.status).toBe(200);
    expect(response.body.user.name).toBe('New Name');
    expect(response.body.user.role).toBe(ROLES.ADMIN);
    expect(JSON.stringify(response.body)).not.toContain('passwordHash');

    const saved = await User.findById(target.id).select('+passwordHash');
    await expect(verifyPassword('newpassword123', saved.passwordHash)).resolves.toBe(true);
  });

  it('U5: ignores unknown fields and keeps email immutable', async () => {
    const admin = await createAdmin();
    const target = await createUser({ email: 'target@example.com' });

    const response = await putUser(tokenFor(admin), target.id, {
      name: 'Changed',
      email: 'hacked@example.com',
      passwordHash: 'hacked',
      isAdmin: true,
    });

    expect(response.status).toBe(200);
    expect(response.body.user.email).toBe('target@example.com');
    expect(response.body.user.name).toBe('Changed');

    const saved = await User.findById(target.id).select('+passwordHash');
    expect(saved.email).toBe('target@example.com');
    expect(saved.passwordHash).not.toBe('hacked');
  });

  it('U5: requires at least one editable field', async () => {
    const admin = await createAdmin();
    const target = await createUser();

    const empty = await putUser(tokenFor(admin), target.id, {});
    const unknownOnly = await putUser(tokenFor(admin), target.id, { email: 'x@example.com' });

    expect(empty.status).toBe(400);
    expect(empty.body.error.code).toBe('VALIDATION_ERROR');
    expect(unknownOnly.status).toBe(400);
    expect(unknownOnly.body.error.code).toBe('VALIDATION_ERROR');
  });

  it.each([
    ['name', '   '],
    ['name', 'a'.repeat(101)],
    ['role', 'manager'],
    ['password', 'short'],
    ['password', 'a'.repeat(73)],
  ])('U5: rejects an invalid %s', async (field, value) => {
    const admin = await createAdmin();
    const target = await createUser();

    const response = await putUser(tokenFor(admin), target.id, { [field]: value });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });

  it.each([
    ['name', { $ne: null }],
    ['role', ['admin']],
    ['password', 12345678],
  ])('U5: rejects a non-string %s', async (field, value) => {
    const admin = await createAdmin();
    const target = await createUser();

    const response = await putUser(tokenFor(admin), target.id, { [field]: value });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('U5: returns 404 for a missing user', async () => {
    const admin = await createAdmin();

    const response = await putUser(tokenFor(admin), '64b000000000000000000001', { name: 'X' });

    expect(response.status).toBe(404);
  });

  it('U5: rejects a malformed id with 400', async () => {
    const admin = await createAdmin();

    const response = await putUser(tokenFor(admin), 'abc', { name: 'X' });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });
});

describe('U6: safety rules', () => {
  it('U6: cannot change your own role', async () => {
    const admin = await createAdmin();

    const response = await putUser(tokenFor(admin), admin.id, { role: ROLES.RECEPTIONIST });

    expect(response.status).toBe(409);
    expect(response.body.error.code).toBe('CANNOT_CHANGE_OWN_ROLE');
  });

  it('U6: cannot delete yourself', async () => {
    const admin = await createAdmin();

    const response = await deleteUser(tokenFor(admin), admin.id);

    expect(response.status).toBe(409);
    expect(response.body.error.code).toBe('CANNOT_DELETE_SELF');
  });

  it('U6: cannot demote the last remaining admin', async () => {
    const actor = await createAdmin({ email: 'actor@example.com' });
    const lastAdmin = await createAdmin({ email: 'last@example.com' });
    // Deleting the actor models a JWT that outlives its user, a known limitation.
    await User.deleteOne({ _id: actor._id });

    const response = await putUser(tokenFor(actor), lastAdmin.id, { role: ROLES.RECEPTIONIST });

    expect(response.status).toBe(409);
    expect(response.body.error.code).toBe('LAST_ADMIN');
  });

  it('U6: cannot delete the last remaining admin', async () => {
    const actor = await createAdmin({ email: 'actor@example.com' });
    const lastAdmin = await createAdmin({ email: 'last@example.com' });
    await User.deleteOne({ _id: actor._id });

    const response = await deleteUser(tokenFor(actor), lastAdmin.id);

    expect(response.status).toBe(409);
    expect(response.body.error.code).toBe('LAST_ADMIN');
  });

  it('U6: allows demoting an admin when another admin remains', async () => {
    const admin = await createAdmin({ email: 'admin@example.com' });
    const other = await createAdmin({ email: 'other@example.com' });

    const response = await putUser(tokenFor(admin), other.id, { role: ROLES.RECEPTIONIST });

    expect(response.status).toBe(200);
    expect(response.body.user.role).toBe(ROLES.RECEPTIONIST);
  });

  it('U6: allows deleting an admin when another admin remains', async () => {
    const admin = await createAdmin({ email: 'admin@example.com' });
    const other = await createAdmin({ email: 'other@example.com' });

    const response = await deleteUser(tokenFor(admin), other.id);

    expect(response.status).toBe(204);
  });
});

describe('U7: DELETE /users/:id', () => {
  it('U7: deletes a user and returns 204 with no body', async () => {
    const admin = await createAdmin();
    const target = await createUser();

    const response = await deleteUser(tokenFor(admin), target.id);

    expect(response.status).toBe(204);
    expect(response.text).toBe('');
    await expect(User.findById(target.id)).resolves.toBeNull();
  });

  it('U7: returns 404 for a missing user', async () => {
    const admin = await createAdmin();

    const response = await deleteUser(tokenFor(admin), '64b000000000000000000001');

    expect(response.status).toBe(404);
    expect(response.body.error.code).toBe('NOT_FOUND');
  });

  it('U7: rejects a malformed id with 400', async () => {
    const admin = await createAdmin();

    const response = await deleteUser(tokenFor(admin), 'abc');

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });
});

describe('U8: access control on every /users route', () => {
  it('U8: a receptionist gets 403 on every route', async () => {
    const receptionist = await createUser({ email: 'desk@example.com', role: ROLES.RECEPTIONIST });
    const target = await createUser({ email: 'target@example.com' });
    const token = tokenFor(receptionist);

    const responses = await Promise.all([
      getUsers(token),
      getUser(token, target.id),
      postUser(token, { name: 'X', email: 'x@example.com', password: 'password123' }),
      putUser(token, target.id, { name: 'X' }),
      deleteUser(token, target.id),
    ]);

    for (const response of responses) {
      expect(response.status).toBe(403);
      expect(response.body.error.code).toBe('FORBIDDEN');
    }
  });

  it('U8: no token gets 401 on every route', async () => {
    const target = await createUser();

    const responses = await Promise.all([
      getUsers(undefined),
      getUser(undefined, target.id),
      postUser(undefined, { name: 'X', email: 'x@example.com', password: 'password123' }),
      putUser(undefined, target.id, { name: 'X' }),
      deleteUser(undefined, target.id),
    ]);

    for (const response of responses) {
      expect(response.status).toBe(401);
      expect(response.body.error.code).toBe('UNAUTHORIZED');
    }
  });
});
