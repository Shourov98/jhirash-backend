import { StatusCodes } from 'http-status-codes';
import type { NextFunction, Request, Response } from 'express';

import { env } from '../config/env';
import { logger } from '../config/logger';
import { BaseAppError, InternalServerError } from '../errors/base-app-error';

interface ErrorResponseBody {
  success: false;
  error: {
    name: string;
    message: string;
    code: string;
    metadata?: Record<string, unknown>;
    requestId?: string;
    stack?: string;
  };
}

/**
 * Normalizes any thrown exception into a predictable API response.
 * Time complexity: O(1)
 * Space complexity: O(1)
 */
export const errorHandlerMiddleware = (
  error: unknown,
  req: Request,
  res: Response<ErrorResponseBody>,
  _next: NextFunction
): void => {
  const appError =
    error instanceof BaseAppError
      ? error
      : new InternalServerError('An unexpected error occurred', {
          originalError: error instanceof Error ? error.message : String(error)
        });

  logger.error({
    requestId: req.requestId,
    errorName: appError.name,
    errorCode: appError.errorCode,
    httpStatusCode: appError.httpStatusCode,
    metadata: appError.metadata
  });

  const statusCode = appError.httpStatusCode || StatusCodes.INTERNAL_SERVER_ERROR;

  res.status(statusCode).json({
    success: false,
    error: {
      name: appError.name,
      message: appError.message,
      code: appError.errorCode,
      metadata: appError.metadata,
      requestId: req.requestId,
      ...(env.NODE_ENV === 'production' ? {} : { stack: appError.stack })
    }
  });
};
