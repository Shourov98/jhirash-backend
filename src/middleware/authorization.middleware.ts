import type { NextFunction, Request, Response } from 'express';

import { ForbiddenError, UnauthorizedError } from '../errors/base-app-error';
import type { Role } from '../utils/constants';

/**
 * Ensures authenticated user has at least one required role.
 * Time complexity: O(r), where r is required role count.
 * Space complexity: O(1)
 */
export const authorize =
  (...roles: Role[]) =>
  (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      next(new UnauthorizedError());
      return;
    }

    if (!roles.includes(req.user.role)) {
      next(new ForbiddenError('Insufficient role permissions'));
      return;
    }

    next();
  };
