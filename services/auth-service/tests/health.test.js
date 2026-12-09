const request = require('supertest');
const app = require('../src/app');

describe('GET /health', () => {
  it('returns 200 with the service status', async () => {
    const response = await request(app).get('/health');

    expect(response.status).toBe(200);
    expect(response.body.status).toBe('ok');
    expect(response.body.service).toBe('auth-service');
    // The test imports app.js only, so it does not connect to MongoDB.
    // We just check that the field exists.
    expect(['connected', 'disconnected']).toContain(response.body.db);
  });
});
