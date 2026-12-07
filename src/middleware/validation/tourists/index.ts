import { Request, Response, NextFunction } from 'express';

import { TouristRequestDTO } from 'dto/TouristRequestDTO';
import { GENDERS } from 'orm/entities/tourists/Tourist';

import { BodyValidator, ValidationMode } from '../BodyValidator';

const validateTourist = (body: unknown, mode: ValidationMode) =>
  new BodyValidator<TouristRequestDTO>(body, mode)
    .text('fullName', { required: true, maxLength: 100 })
    .date('birthDate', { required: true })
    .oneOf('gender', GENDERS, { required: true })
    .text('passportData', { maxLength: 10, nullable: true })
    .text('citizenship', { required: true, maxLength: 100 })
    .text('notes', { maxLength: 5000, allowEmpty: true })
    .validated();

// POST /v1/tourists: required fields must be present. Throws a 400 error, otherwise
// replaces req.body with the validated fields only.
export async function validatorCreateTourist(req: Request, _res: Response, next: NextFunction): Promise<void> {
  req.body = validateTourist(req.body, 'create');
  return next();
}

// PATCH /v1/tourists/:id: the same rules, every field is optional.
export async function validatorEditTourist(req: Request, _res: Response, next: NextFunction): Promise<void> {
  req.body = validateTourist(req.body, 'update');
  return next();
}
