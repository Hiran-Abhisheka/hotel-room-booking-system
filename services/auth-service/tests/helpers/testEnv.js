// Jest setup file: sets safe values used only while tests run.
// The JWT secret here is a fake test value and is never used by the real service.
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-only-jwt-secret-not-for-production';
process.env.JWT_EXPIRES_IN = '1h';
// A low bcrypt cost keeps tests fast while still exercising real hashing.
process.env.BCRYPT_ROUNDS = '4';
