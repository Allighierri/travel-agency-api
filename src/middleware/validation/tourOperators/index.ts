import { Request, Response, NextFunction } from 'express';

import { TourOperatorRequestDTO } from 'dto/TourOperatorRequestDTO';

import { BodyValidator, ValidationMode } from '../BodyValidator';

const validateTourOperator = (body: unknown, mode: ValidationMode) =>
  new BodyValidator<TourOperatorRequestDTO>(body, mode)
    .text('name', { required: true, maxLength: 100 })
    .phone('phone', { required: true })
    .email('email', { required: true })
    .address('address', { required: true })
    .text('notes', { maxLength: 5000, allowEmpty: true })
    .validated();

// POST /v1/tour-operators: required fields must be present. Throws a 400 error, otherwise
// replaces req.body with the validated fields only.
export async function validatorCreateTourOperator(req: Request, _res: Response, next: NextFunction): Promise<void> {
  req.body = validateTourOperator(req.body, 'create');
  return next();
}

// PATCH /v1/tour-operators/:id: the same rules, every field is optional.
export async function validatorEditTourOperator(req: Request, _res: Response, next: NextFunction): Promise<void> {
  req.body = validateTourOperator(req.body, 'update');
  return next();
}
