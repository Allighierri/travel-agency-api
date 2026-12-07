import { Request, Response, NextFunction } from 'express';

import { CityRequestDTO } from 'dto/CityRequestDTO';

import { BodyValidator, ValidationMode } from '../BodyValidator';

const validateCity = (body: unknown, mode: ValidationMode) =>
  new BodyValidator<CityRequestDTO>(body, mode)
    .id('countryId', { required: true })
    .text('name', { required: true, maxLength: 100 })
    .validated();

// POST /v1/cities: required fields must be present. Throws a 400 error, otherwise
// replaces req.body with the validated fields only.
export async function validatorCreateCity(req: Request, _res: Response, next: NextFunction): Promise<void> {
  req.body = validateCity(req.body, 'create');
  return next();
}

// PATCH /v1/cities/:id: the same rules, every field is optional.
export async function validatorEditCity(req: Request, _res: Response, next: NextFunction): Promise<void> {
  req.body = validateCity(req.body, 'update');
  return next();
}
