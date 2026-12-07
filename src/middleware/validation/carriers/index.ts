import { Request, Response, NextFunction } from 'express';

import { CarrierRequestDTO } from 'dto/CarrierRequestDTO';
import { CARRIER_STATUSES } from 'orm/entities/carriers/Carrier';

import { BodyValidator, ValidationMode } from '../BodyValidator';

const validateCarrier = (body: unknown, mode: ValidationMode) =>
  new BodyValidator<CarrierRequestDTO>(body, mode)
    .text('name', { required: true, maxLength: 100 })
    .text('transportType', { required: true, maxLength: 50 })
    .phone('phone', { required: true })
    .email('email', { required: true })
    .oneOf('status', CARRIER_STATUSES)
    .text('notes', { maxLength: 5000, allowEmpty: true })
    .validated();

// POST /v1/carriers: required fields must be present. Throws a 400 error, otherwise
// replaces req.body with the validated fields only.
export async function validatorCreateCarrier(req: Request, _res: Response, next: NextFunction): Promise<void> {
  req.body = validateCarrier(req.body, 'create');
  return next();
}

// PATCH /v1/carriers/:id: the same rules, every field is optional.
export async function validatorEditCarrier(req: Request, _res: Response, next: NextFunction): Promise<void> {
  req.body = validateCarrier(req.body, 'update');
  return next();
}
