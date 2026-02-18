import type { NextFunction, Request, Response } from 'express';
import { ZodError, type ZodSchema } from 'zod';

import { ValidationError } from '../errors/base-app-error';

/**
 * Validates request input against a schema and rewrites sanitized values back to req.
 * Time complexity: O(n), where n is the number of schema issues.
 * Space complexity: O(n) due to issue mapping.
 * Trade-off: strict fail-fast behavior may reject requests with partial valid data.
 */
export const validate =
  <TSchema extends ZodSchema>(schema: TSchema) =>
  (req: Request, _res: Response, next: NextFunction): void => {
    try {
      const result = schema.parse({
        body: req.body,
        params: req.params,
        query: req.query
      });

      req.body = result.body;
      req.params = result.params;
      req.query = result.query;
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        next(
          new ValidationError('Request validation failed', {
            issues: error.issues.map((issue) => ({
              path: issue.path.join('.'),
              message: issue.message,
              code: issue.code
            }))
          })
        );
        return;
      }

      next(error);
    }
  };
