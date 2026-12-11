// Unit tests for the JWT payload reader. The signature is never checked here:
// the server verifies it; the client only reads "exp" to time out the session.
import { decodeToken, isTokenExpired } from '../../src/utils/jwt';

function base64Url(value) {
  return btoa(value).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function makeToken(payload) {
  return `${base64Url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))}.${base64Url(
    JSON.stringify(payload),
  )}.signature`;
}

describe('jwt utils', () => {
  it('decodes the payload of a base64url token', () => {
    const token = makeToken({ sub: 'user-1', role: 'admin', exp: 9999999999 });

    expect(decodeToken(token)).toEqual({ sub: 'user-1', role: 'admin', exp: 9999999999 });
  });

  it('returns null for a malformed token', () => {
    expect(decodeToken('not-a-token')).toBeNull();
    expect(decodeToken('')).toBeNull();
    expect(decodeToken(null)).toBeNull();
  });

  it('treats a token with a future exp as valid', () => {
    const token = makeToken({ exp: Math.floor(Date.now() / 1000) + 3600 });

    expect(isTokenExpired(token)).toBe(false);
  });

  it('treats a token with a past exp as expired', () => {
    const token = makeToken({ exp: Math.floor(Date.now() / 1000) - 10 });

    expect(isTokenExpired(token)).toBe(true);
  });

  it('treats a token without a numeric exp as expired', () => {
    expect(isTokenExpired(makeToken({ sub: 'x' }))).toBe(true);
    expect(isTokenExpired(makeToken({ exp: 'soon' }))).toBe(true);
  });
});
