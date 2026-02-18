import type { NextFunction, Request, RequestHandler, Response } from 'express';

/**
 * Wraps an async route handler and forwards errors to the global error middleware.
 * Time complexity: O(1)
 * Space complexity: O(1)
 */
export const asyncHandler = (
  fn: (req: Request, res: Response, next: NextFunction) => Promise<void>
): RequestHandler => {
  return (req, res, next) => {
    void fn(req, res, next).catch(next);
  };
};
