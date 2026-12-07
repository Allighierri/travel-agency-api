import { Request, Response, NextFunction } from 'express';

import { CountryRequestDTO } from 'dto/CountryRequestDTO';

import { BodyValidator, ValidationMode } from '../BodyValidator';

const validateCountry = (body: unknown, mode: ValidationMode) =>
  new BodyValidator<CountryRequestDTO>(body, mode).text('name', { required: true, maxLength: 60 }).validated();

// POST /v1/countries: required fields must be present. Throws a 400 error, otherwise
// replaces req.body with the validated fields only.
export async function validatorCreateCountry(req: Request, _res: Response, next: NextFunction): Promise<void> {
  req.body = validateCountry(req.body, 'create');
  return next();
}

// PATCH /v1/countries/:id: the same rules, every field is optional.
export async function validatorEditCountry(req: Request, _res: Response, next: NextFunction): Promise<void> {
  req.body = validateCountry(req.body, 'update');
  return next();
}
