const request = require('supertest');
const app = require('../app');

describe('Course API app', () => {
  test('GET /api/health returns 200 and { status: "ok" }', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  test('unknown routes return 404 JSON', async () => {
    const res = await request(app).get('/unknown');
    expect(res.statusCode).toBe(404);
    expect(res.body).toEqual({ message: 'Route not found' });
  });
});
