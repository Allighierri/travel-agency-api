import { Request, Response, NextFunction } from 'express';
import validator from 'validator';

import { TourRequestDTO } from 'dto/TourRequestDTO';

import { BodyValidator, ValidationMode } from '../BodyValidator';

// hotels: [{ hotelId, visitOrder }] without repeated hotels or visit orders
const checkHotels = (value: unknown): string | null => {
  if (!Array.isArray(value)) return 'must be an array of { hotelId, visitOrder }';
  for (const item of value) {
    const keys = item && typeof item === 'object' ? Object.keys(item) : [];
    const valid =
      keys.length === 2 &&
      typeof item.hotelId === 'number' &&
      validator.isInt(String(item.hotelId), { min: 1, max: 2147483647 }) &&
      typeof item.visitOrder === 'number' &&
      validator.isInt(String(item.visitOrder), { min: 1, max: 32767 });
    if (!valid) return 'each item must be { hotelId: positive integer, visitOrder: 1..32767 }';
  }
  if (new Set(value.map((item) => item.hotelId)).size !== value.length) return 'hotelId must not repeat';
  if (new Set(value.map((item) => item.visitOrder)).size !== value.length) return 'visitOrder must not repeat';
  return null;
};

const validateTour = (body: unknown, mode: ValidationMode) =>
  new BodyValidator<TourRequestDTO>(body, mode)
    .id('tourOperatorId', { required: true })
    .text('name', { required: true, maxLength: 100 })
    .text('description', { required: true, maxLength: 5000 })
    .integer('durationDays', { required: true, min: 1 })
    .money('basePrice', { required: true, positive: true })
    .field('hotels', {}, checkHotels)
    .validated();

// POST /v1/tours: required fields must be present. Throws a 400 error, otherwise
// replaces req.body with the validated fields only.
export async function validatorCreateTour(req: Request, _res: Response, next: NextFunction): Promise<void> {
  req.body = validateTour(req.body, 'create');
  return next();
}

// PATCH /v1/tours/:id: the same rules, every field is optional.
export async function validatorEditTour(req: Request, _res: Response, next: NextFunction): Promise<void> {
  req.body = validateTour(req.body, 'update');
  return next();
}
