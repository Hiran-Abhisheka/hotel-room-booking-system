// Unit tests for the authorize middleware (role checks).
const authorize = require('../../src/middleware/authorize');
const { ROLES } = require('../../src/constants/roles');

function createResponse() {
  const response = {};
  response.status = jest.fn().mockReturnValue(response);
  response.json = jest.fn().mockReturnValue(response);
  return response;
}

describe('authorize middleware', () => {
  it('N10: returns 401 when req.user is missing', () => {
    const req = {};
    const res = createResponse();
    const next = jest.fn();

    authorize(ROLES.ADMIN)(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
      error: expect.objectContaining({ code: 'UNAUTHORIZED' }),
    });
    expect(next).not.toHaveBeenCalled();
  });

  it('N10: returns 403 when a receptionist tries an admin route', () => {
    const req = { user: { id: 'user-id', role: ROLES.RECEPTIONIST } };
    const res = createResponse();
    const next = jest.fn();

    authorize(ROLES.ADMIN)(req, res, next);

    expect(res.status).toHaveBeenCalledWith(403);
    expect(res.json).toHaveBeenCalledWith({
      error: expect.objectContaining({ code: 'FORBIDDEN' }),
    });
    expect(next).not.toHaveBeenCalled();
  });

  it('N10: lets an admin pass', () => {
    const req = { user: { id: 'user-id', role: ROLES.ADMIN } };
    const res = createResponse();
    const next = jest.fn();

    authorize(ROLES.ADMIN)(req, res, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(res.status).not.toHaveBeenCalled();
  });

  it('N10: lets any role in the allowed list pass', () => {
    const req = { user: { id: 'user-id', role: ROLES.RECEPTIONIST } };
    const res = createResponse();
    const next = jest.fn();

    authorize(ROLES.RECEPTIONIST, ROLES.ADMIN)(req, res, next);

    expect(next).toHaveBeenCalledTimes(1);
  });

  it('N10: rejects a role outside ALL_ROLES', () => {
    const req = { user: { id: 'user-id', role: 'guest' } };
    const res = createResponse();
    const next = jest.fn();

    authorize(ROLES.RECEPTIONIST, ROLES.ADMIN)(req, res, next);

    expect(res.status).toHaveBeenCalledWith(403);
    expect(next).not.toHaveBeenCalled();
  });
});
