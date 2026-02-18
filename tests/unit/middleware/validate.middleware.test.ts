import type { NextFunction, Request, Response } from 'express';
import { z } from 'zod';

import { ValidationError } from '../../../src/errors/base-app-error';
import { validate } from '../../../src/middleware/validate.middleware';

describe('validate middleware', () => {
  const schema = z.object({
    body: z.object({
      title: z.string().min(1)
    }),
    params: z.object({}),
    query: z.object({})
  });

  it('passes valid input', () => {
    const middleware = validate(schema);
    const req = { body: { title: 'ok' }, params: {}, query: {} } as Request;
    const next = jest.fn() as NextFunction;

    middleware(req, {} as Response, next);

    expect(next).toHaveBeenCalledWith();
  });

  it('returns ValidationError for invalid input', () => {
    const middleware = validate(schema);
    const req = { body: { title: '' }, params: {}, query: {} } as Request;
    const next = jest.fn() as NextFunction;

    middleware(req, {} as Response, next);

    expect(next).toHaveBeenCalled();
    const error = (next as jest.Mock).mock.calls[0][0] as ValidationError;
    expect(error).toBeInstanceOf(ValidationError);
  });
});
