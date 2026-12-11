// Unit tests for the authenticate middleware.
const jwt = require('jsonwebtoken');
const authenticate = require('../../src/middleware/authenticate');
const { signToken } = require('../../src/utils/token');

function createResponse() {
  const response = {};
  response.status = jest.fn().mockReturnValue(response);
  response.json = jest.fn().mockReturnValue(response);
  return response;
}

describe('authenticate middleware', () => {
  it('R9: rejects a request with no Authorization header', () => {
    const req = { headers: {} };
    const res = createResponse();
    const next = jest.fn();

    authenticate(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
      error: expect.objectContaining({ code: 'UNAUTHORIZED' }),
    });
    expect(next).not.toHaveBeenCalled();
  });

  it('R9: rejects a header with the wrong scheme', () => {
    const req = { headers: { authorization: 'Basic some-credentials' } };
    const res = createResponse();
    const next = jest.fn();

    authenticate(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  it('R9: rejects a malformed bearer header', () => {
    const req = { headers: { authorization: 'Bearer' } };
    const res = createResponse();
    const next = jest.fn();

    authenticate(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  it('R9: rejects an invalid token', () => {
    const req = { headers: { authorization: 'Bearer not-a-real-token' } };
    const res = createResponse();
    const next = jest.fn();

    authenticate(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
      error: expect.objectContaining({ code: 'UNAUTHORIZED' }),
    });
    expect(next).not.toHaveBeenCalled();
  });

  it('R9: rejects an expired token', () => {
    const expiredToken = jwt.sign({ sub: 'user-id', role: 'guest' }, process.env.JWT_SECRET, {
      algorithm: 'HS256',
      expiresIn: -1,
    });
    const req = { headers: { authorization: `Bearer ${expiredToken}` } };
    const res = createResponse();
    const next = jest.fn();

    authenticate(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  it('R9: accepts a valid token and sets req.user', () => {
    const token = signToken({ id: '64b000000000000000000001', role: 'guest' });
    const req = { headers: { authorization: `Bearer ${token}` } };
    const res = createResponse();
    const next = jest.fn();

    authenticate(req, res, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(req.user).toEqual({ id: '64b000000000000000000001', role: 'guest' });
  });
});
