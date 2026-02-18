import { StatusCodes } from 'http-status-codes';

export type ErrorMetadata = Record<string, unknown>;

export interface AppErrorOptions {
  errorCode: string;
  httpStatusCode: number;
  metadata?: ErrorMetadata;
}

export class BaseAppError extends Error {
  public readonly errorCode: string;

  public readonly httpStatusCode: number;

  public readonly metadata?: ErrorMetadata;

  constructor(message: string, options: AppErrorOptions) {
    super(message);
    this.name = this.constructor.name;
    this.errorCode = options.errorCode;
    this.httpStatusCode = options.httpStatusCode;
    this.metadata = options.metadata;
    Error.captureStackTrace(this, this.constructor);
  }
}

export class ValidationError extends BaseAppError {
  constructor(message: string, metadata?: ErrorMetadata) {
    super(message, {
      errorCode: 'VALIDATION_ERROR',
      httpStatusCode: StatusCodes.BAD_REQUEST,
      metadata
    });
  }
}

export class NotFoundError extends BaseAppError {
  constructor(message: string, metadata?: ErrorMetadata) {
    super(message, {
      errorCode: 'NOT_FOUND',
      httpStatusCode: StatusCodes.NOT_FOUND,
      metadata
    });
  }
}

export class UnauthorizedError extends BaseAppError {
  constructor(message = 'Unauthorized', metadata?: ErrorMetadata) {
    super(message, {
      errorCode: 'UNAUTHORIZED',
      httpStatusCode: StatusCodes.UNAUTHORIZED,
      metadata
    });
  }
}

export class ForbiddenError extends BaseAppError {
  constructor(message = 'Forbidden', metadata?: ErrorMetadata) {
    super(message, {
      errorCode: 'FORBIDDEN',
      httpStatusCode: StatusCodes.FORBIDDEN,
      metadata
    });
  }
}

export class ConflictError extends BaseAppError {
  constructor(message: string, metadata?: ErrorMetadata) {
    super(message, {
      errorCode: 'CONFLICT',
      httpStatusCode: StatusCodes.CONFLICT,
      metadata
    });
  }
}

export class ExternalServiceError extends BaseAppError {
  constructor(message: string, metadata?: ErrorMetadata) {
    super(message, {
      errorCode: 'EXTERNAL_SERVICE_ERROR',
      httpStatusCode: StatusCodes.BAD_GATEWAY,
      metadata
    });
  }
}

export class InternalServerError extends BaseAppError {
  constructor(message = 'Internal server error', metadata?: ErrorMetadata) {
    super(message, {
      errorCode: 'INTERNAL_SERVER_ERROR',
      httpStatusCode: StatusCodes.INTERNAL_SERVER_ERROR,
      metadata
    });
  }
}
