// Unit tests for the authorize middleware (role checks).
const authorize = require('../../src/middleware/authorize');

function createResponse() {
  const response = {};
  response.status = jest.fn().mockReturnValue(response);
  response.json = jest.fn().mockReturnValue(response);
  return response;
}

describe('authorize middleware', () => {
  it('R10: returns 401 when req.user is missing', () => {
    const req = {};
    const res = createResponse();
    const next = jest.fn();

    authorize('admin')(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
      error: expect.objectContaining({ code: 'UNAUTHORIZED' }),
    });
    expect(next).not.toHaveBeenCalled();
  });

  it('R10: returns 403 when a guest tries an admin route', () => {
    const req = { user: { id: 'user-id', role: 'guest' } };
    const res = createResponse();
    const next = jest.fn();

    authorize('admin')(req, res, next);

    expect(res.status).toHaveBeenCalledWith(403);
    expect(res.json).toHaveBeenCalledWith({
      error: expect.objectContaining({ code: 'FORBIDDEN' }),
    });
    expect(next).not.toHaveBeenCalled();
  });

  it('R10: lets an admin pass', () => {
    const req = { user: { id: 'user-id', role: 'admin' } };
    const res = createResponse();
    const next = jest.fn();

    authorize('admin')(req, res, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(res.status).not.toHaveBeenCalled();
  });

  it('R10: lets any role in the allowed list pass', () => {
    const req = { user: { id: 'user-id', role: 'receptionist' } };
    const res = createResponse();
    const next = jest.fn();

    authorize('receptionist', 'admin')(req, res, next);

    expect(next).toHaveBeenCalledTimes(1);
  });
});
