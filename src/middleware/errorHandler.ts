import { Request, Response, NextFunction } from 'express';

import { CustomError } from '../utils/response/custom-error/CustomError';
import { toHttpError } from '../utils/response/databaseError';

// Controllers and validators are async functions that throw: express-async-errors passes the error here.
export const errorHandler = (err: CustomError | Error, req: Request, res: Response, next: NextFunction) => {
  // PostgreSQL constraint errors (unique, foreign key, check) become 400 / 409 with a readable message.
  if (err.name === 'QueryFailedError') {
    err = toHttpError(err);
  }

  if (err instanceof CustomError) {
    if (err.isDatabaseError) {
      console.error(err.ErrorRaw);
    }
    return res.status(err.HttpStatusCode).json(err.JSON);
  }

  // Errors that did not go through CustomError, e.g. malformed JSON in the request body (body-parser sets
  // `status: 400`) or an unexpected exception. Answer with the same JSON shape and never send the stack trace.
  const status = Number((err as any).status ?? (err as any).statusCode) || 500;
  if (status >= 500) {
    console.error(err);
  }
  return res.status(status).json({
    errorType: 'General',
    errorMessage: status >= 500 ? 'Internal Server Error' : err.message,
    errors: null,
    errorRaw: null,
    errorsValidation: null,
  });
};
