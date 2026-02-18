import type { NextFunction, Request, Response } from 'express';

import { UnauthorizedError } from '../errors/base-app-error';
import { AUTH_SCHEME, HTTP_HEADERS, ROLES, type Role } from '../utils/constants';

interface DecodedTokenPayload {
  userId: string;
  role: Role;
}

const decodeToken = (token: string): DecodedTokenPayload => {
  const [userId, roleRaw] = token.split(':');

  if (!userId || (roleRaw !== ROLES.ADMIN && roleRaw !== ROLES.USER)) {
    throw new UnauthorizedError('Malformed token');
  }

  return {
    userId,
    role: roleRaw
  };
};

/**
 * Validates a simple bearer token and attaches user identity to request.
 * Time complexity: O(m), where m is token length due to split operation.
 * Space complexity: O(m) for temporary token parts.
 */
export const authenticationMiddleware = (req: Request, _res: Response, next: NextFunction): void => {
  const authHeader = req.header(HTTP_HEADERS.AUTHORIZATION);

  if (!authHeader || !authHeader.startsWith(AUTH_SCHEME)) {
    next(new UnauthorizedError('Missing or invalid authorization header'));
    return;
  }

  const token = authHeader.slice(AUTH_SCHEME.length).trim();

  if (!token) {
    next(new UnauthorizedError('Missing bearer token'));
    return;
  }

  try {
    const payload = decodeToken(token);
    req.user = {
      id: payload.userId,
      role: payload.role
    };
    next();
  } catch (error) {
    next(error);
  }
};
