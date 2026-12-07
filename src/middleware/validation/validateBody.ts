import { Request, Response, NextFunction } from 'express';

import { DtoSchema, ValidationMode, validateDto } from 'dto/validation';
import { CustomError } from 'utils/response/custom-error/CustomError';

// Validates req.body against a DTO schema and replaces it with the validated fields only.
export const validateBody =
  <T>(schema: DtoSchema<T>, mode: ValidationMode) =>
  (req: Request, res: Response, next: NextFunction) => {
    const { data, errors } = validateDto(schema, req.body, mode);
    if (errors.length !== 0) {
      return next(new CustomError(400, 'Validation', 'Validation error', null, null, errors));
    }
    req.body = data;
    return next();
  };
