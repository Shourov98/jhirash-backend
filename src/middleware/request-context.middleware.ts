import type { NextFunction, Request, Response } from 'express';

import { HTTP_HEADERS } from '../utils/constants';
import { createRequestId } from '../utils/request-id';

/**
 * Creates/propagates request correlation ID for downstream logging.
 * Time complexity: O(1)
 * Space complexity: O(1)
 */
export const requestContextMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  const incomingRequestId = req.header(HTTP_HEADERS.REQUEST_ID);
  const requestId = incomingRequestId ?? createRequestId();

  req.requestId = requestId;
  res.setHeader(HTTP_HEADERS.REQUEST_ID, requestId);
  next();
};
