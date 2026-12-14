// Unit tests for JWT signing and verification.
const jwt = require('jsonwebtoken');
const { signToken, verifyToken } = require('../../src/utils/token');
const { ROLES } = require('../../src/constants/roles');

const testUser = { id: '64b000000000000000000001', role: ROLES.RECEPTIONIST };

describe('token helpers', () => {
  it('N8: signs an HS256 token with sub and role', () => {
    const token = signToken(testUser);
    const decoded = jwt.decode(token, { complete: true });

    expect(decoded.header.alg).toBe('HS256');
    expect(decoded.payload.sub).toBe(testUser.id);
    expect(decoded.payload.role).toBe(testUser.role);
  });

  it('N8: verifies a token created by signToken', () => {
    const token = signToken(testUser);
    const payload = verifyToken(token);

    expect(payload.sub).toBe(testUser.id);
    expect(payload.role).toBe(testUser.role);
  });

  it('N8: uses JWT_EXPIRES_IN and defaults to 1h', () => {
    const token = signToken(testUser);
    const decoded = jwt.decode(token);
    expect(decoded.exp - decoded.iat).toBe(60 * 60);

    const originalExpiry = process.env.JWT_EXPIRES_IN;
    process.env.JWT_EXPIRES_IN = '15m';

    try {
      const shortToken = signToken(testUser);
      const shortDecoded = jwt.decode(shortToken);
      expect(shortDecoded.exp - shortDecoded.iat).toBe(15 * 60);
    } finally {
      process.env.JWT_EXPIRES_IN = originalExpiry;
    }
  });

  it('N8: rejects an expired token', () => {
    const expiredToken = jwt.sign(
      { sub: testUser.id, role: testUser.role },
      process.env.JWT_SECRET,
      { algorithm: 'HS256', expiresIn: -1 },
    );

    expect(() => verifyToken(expiredToken)).toThrow(jwt.TokenExpiredError);
  });

  it('N8: rejects a tampered token', () => {
    const token = signToken(testUser);
    const lastCharacter = token.slice(-1);
    const replacement = lastCharacter === 'a' ? 'b' : 'a';
    const tamperedToken = token.slice(0, -1) + replacement;

    expect(() => verifyToken(tamperedToken)).toThrow(jwt.JsonWebTokenError);
  });

  it('N9: rejects a token signed with another algorithm', () => {
    const wrongAlgorithmToken = jwt.sign(
      { sub: testUser.id, role: testUser.role },
      process.env.JWT_SECRET,
      { algorithm: 'HS512' },
    );

    expect(() => verifyToken(wrongAlgorithmToken)).toThrow(jwt.JsonWebTokenError);
  });

  it('N8: rejects a malformed token', () => {
    expect(() => verifyToken('not-a-token')).toThrow(jwt.JsonWebTokenError);
  });

  describe('when JWT_SECRET is missing', () => {
    const originalSecret = process.env.JWT_SECRET;

    afterEach(() => {
      process.env.JWT_SECRET = originalSecret;
    });

    it('N8: signToken throws a clear error', () => {
      delete process.env.JWT_SECRET;

      expect(() => signToken(testUser)).toThrow(/JWT_SECRET/);
    });

    it('N8: verifyToken throws a clear error', () => {
      delete process.env.JWT_SECRET;

      expect(() => verifyToken('some-token')).toThrow(/JWT_SECRET/);
    });
  });
});
