import request from 'supertest';

import { app } from '../../../src/app';

describe('Task routes', () => {
  const userAuth = { Authorization: 'Bearer user-1:user' };
  const adminAuth = { Authorization: 'Bearer admin-1:admin' };

  it('creates and lists tasks', async () => {
    const createResponse = await request(app)
      .post('/api/v1/tasks')
      .set(userAuth)
      .send({ title: 'Write integration test' });

    expect(createResponse.status).toBe(201);

    const listResponse = await request(app).get('/api/v1/tasks').set(userAuth);

    expect(listResponse.status).toBe(200);
    expect(Array.isArray(listResponse.body.data)).toBe(true);
    expect(listResponse.body.data[0].title).toBe('Write integration test');
  });

  it('returns 400 for validation errors', async () => {
    const response = await request(app).post('/api/v1/tasks').set(userAuth).send({ title: '' });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('returns 401 when auth is missing', async () => {
    const response = await request(app).get('/api/v1/tasks');

    expect(response.status).toBe(401);
    expect(response.body.error.code).toBe('UNAUTHORIZED');
  });

  it('returns 403 for unauthorized role on admin endpoint', async () => {
    const createResponse = await request(app)
      .post('/api/v1/tasks')
      .set(userAuth)
      .send({ title: 'Need admin to close this' });

    const response = await request(app)
      .patch(`/api/v1/tasks/${createResponse.body.data.id}/status`)
      .set(userAuth)
      .send({ done: true });

    expect(response.status).toBe(403);
    expect(response.body.error.code).toBe('FORBIDDEN');
  });

  it('allows admin to update task status', async () => {
    const createResponse = await request(app)
      .post('/api/v1/tasks')
      .set(adminAuth)
      .send({ title: 'Admin task update' });

    const response = await request(app)
      .patch(`/api/v1/tasks/${createResponse.body.data.id}/status`)
      .set(adminAuth)
      .send({ done: true });

    expect(response.status).toBe(200);
    expect(response.body.data.done).toBe(true);
  });
});
