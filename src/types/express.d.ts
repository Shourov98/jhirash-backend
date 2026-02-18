import type { Role } from '../utils/constants';

declare global {
  namespace Express {
    interface Request {
      requestId?: string;
      user?: {
        id: string;
        role: Role;
      };
    }
  }
}

export {};
