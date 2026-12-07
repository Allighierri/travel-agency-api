import { Request, Response, NextFunction } from 'express';

import { HotelRequestDTO } from 'dto/HotelRequestDTO';

import { BodyValidator, ValidationMode } from '../BodyValidator';

const validateHotel = (body: unknown, mode: ValidationMode) =>
  new BodyValidator<HotelRequestDTO>(body, mode)
    .id('cityId', { required: true })
    .text('name', { required: true, maxLength: 100 })
    .address('address', { required: true })
    .text('description', { required: true, maxLength: 5000 })
    .phone('phone', { required: true })
    .email('email', { required: true })
    .validated();

// POST /v1/hotels: required fields must be present. Throws a 400 error, otherwise
// replaces req.body with the validated fields only.
export async function validatorCreateHotel(req: Request, _res: Response, next: NextFunction): Promise<void> {
  req.body = validateHotel(req.body, 'create');
  return next();
}

// PATCH /v1/hotels/:id: the same rules, every field is optional.
export async function validatorEditHotel(req: Request, _res: Response, next: NextFunction): Promise<void> {
  req.body = validateHotel(req.body, 'update');
  return next();
}
