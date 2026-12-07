import { Request, Response, NextFunction } from 'express';

import { ClientRequestDTO } from 'dto/ClientRequestDTO';

import { BodyValidator, ValidationMode } from '../BodyValidator';

const validateClient = (body: unknown, mode: ValidationMode) =>
  new BodyValidator<ClientRequestDTO>(body, mode)
    .text('fullName', { required: true, maxLength: 100 })
    .date('birthDate', { required: true })
    .phone('phone', { required: true })
    .email('email', { required: true })
    .text('notes', { maxLength: 5000, allowEmpty: true })
    .date('createdAt')
    .refine(({ birthDate, createdAt }) =>
      birthDate && createdAt && createdAt <= birthDate ? { createdAt: 'must be later than birthDate' } : null,
    )
    .validated();

// POST /v1/clients: required fields must be present. Throws a 400 error, otherwise
// replaces req.body with the validated fields only.
export async function validatorCreateClient(req: Request, _res: Response, next: NextFunction): Promise<void> {
  req.body = validateClient(req.body, 'create');
  return next();
}

// PATCH /v1/clients/:id: the same rules, every field is optional.
export async function validatorEditClient(req: Request, _res: Response, next: NextFunction): Promise<void> {
  req.body = validateClient(req.body, 'update');
  return next();
}
