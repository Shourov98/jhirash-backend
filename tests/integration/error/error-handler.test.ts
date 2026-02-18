import express from 'express';
import request from 'supertest';

import { errorHandlerMiddleware } from '../../../src/middleware/error-handler.middleware';

describe('errorHandlerMiddleware', () => {
  it('normalizes unknown errors to 500 response', async () => {
    const localApp = express();

    localApp.get('/boom', () => {
      throw new Error('unknown');
    });

    localApp.use(errorHandlerMiddleware);

    const response = await request(localApp).get('/boom');

    expect(response.status).toBe(500);
    expect(response.body.error.code).toBe('INTERNAL_SERVER_ERROR');
  });
});
