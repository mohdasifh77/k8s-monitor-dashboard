const request = require('supertest');
const app = require('../src/app');

describe('K8s Monitor Dashboard API', () => {

  describe('GET /healthz', () => {
    it('returns 200 with healthy status', async () => {
      const res = await request(app).get('/healthz');
      expect(res.statusCode).toBe(200);
      expect(res.body.status).toBe('healthy');
      expect(res.body).toHaveProperty('uptime');
      expect(res.body).toHaveProperty('version');
    });
  });

  describe('GET /readyz', () => {
    it('returns 200 ready', async () => {
      const res = await request(app).get('/readyz');
      expect(res.statusCode).toBe(200);
      expect(res.body.status).toBe('ready');
    });
  });

  describe('GET /api/metrics', () => {
    it('returns cluster metrics', async () => {
      const res = await request(app).get('/api/metrics');
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body).toHaveProperty('summary');
      expect(res.body).toHaveProperty('nodes');
      expect(res.body).toHaveProperty('pods');
      expect(Array.isArray(res.body.nodes)).toBe(true);
    });
  });

  describe('GET /api/metrics/cpu', () => {
    it('returns cpu history', async () => {
      const res = await request(app).get('/api/metrics/cpu');
      expect(res.statusCode).toBe(200);
      expect(res.body.metric).toBe('cpu');
      expect(Array.isArray(res.body.history)).toBe(true);
    });
  });

  describe('GET /api/services', () => {
    it('returns services list', async () => {
      const res = await request(app).get('/api/services');
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.data)).toBe(true);
      expect(res.body.count).toBe(6);
    });
  });

  describe('GET /api/services/:id', () => {
    it('returns single service', async () => {
      const res = await request(app).get('/api/services/1');
      expect(res.statusCode).toBe(200);
      expect(res.body.data.name).toBe('auth-service');
    });

    it('returns 404 for unknown service', async () => {
      const res = await request(app).get('/api/services/999');
      expect(res.statusCode).toBe(404);
    });
  });

  describe('PATCH /api/services/:id/scale', () => {
    it('scales a service', async () => {
      const res = await request(app)
        .patch('/api/services/1/scale')
        .send({ replicas: 5 });
      expect(res.statusCode).toBe(200);
      expect(res.body.data.replicas).toBe(5);
    });

    it('rejects invalid replicas', async () => {
      const res = await request(app)
        .patch('/api/services/1/scale')
        .send({ replicas: 0 });
      expect(res.statusCode).toBe(400);
    });
  });

  describe('GET /api/logs', () => {
    it('returns logs array', async () => {
      const res = await request(app).get('/api/logs');
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.logs)).toBe(true);
    });

    it('respects limit query param', async () => {
      const res = await request(app).get('/api/logs?limit=5');
      expect(res.body.logs.length).toBe(5);
    });
  });

  describe('Unknown routes', () => {
    it('returns 404 for unknown route', async () => {
      const res = await request(app).get('/api/nonexistent');
      expect(res.statusCode).toBe(404);
    });
  });
});
