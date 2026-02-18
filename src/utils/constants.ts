export const HTTP_HEADERS = {
  REQUEST_ID: 'x-request-id',
  AUTHORIZATION: 'authorization'
} as const;

export const AUTH_SCHEME = 'Bearer ';

export const ROLES = {
  USER: 'user',
  ADMIN: 'admin'
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];
