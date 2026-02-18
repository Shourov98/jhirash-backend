import type { NextFunction, Request, Response } from 'express';

import { logger } from '../config/logger';

/**
 * Logs request lifecycle with duration and correlation identifier.
 * Time complexity: O(1)
 * Space complexity: O(1)
 */
export const requestLoggerMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  const startedAt = process.hrtime.bigint();

  res.on('finish', () => {
    const elapsedNs = process.hrtime.bigint() - startedAt;
    const durationMs = Number(elapsedNs) / 1_000_000;

    logger.info({
      requestId: req.requestId,
      method: req.method,
      url: req.originalUrl,
      status: res.statusCode,
      durationMs
    });
  });

  next();
};
