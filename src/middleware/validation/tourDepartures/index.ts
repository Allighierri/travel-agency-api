import { Request, Response, NextFunction } from 'express';

import { TourDepartureRequestDTO } from 'dto/TourDepartureRequestDTO';

import { BodyValidator, ValidationMode } from '../BodyValidator';

const validateTourDeparture = (body: unknown, mode: ValidationMode) =>
  new BodyValidator<TourDepartureRequestDTO>(body, mode)
    .id('tourId', { required: true })
    .date('departureDate', { required: true })
    .date('returnDate', { required: true })
    .money('price', { required: true, positive: true })
    .id('carrierId', { required: true })
    .refine(({ departureDate, returnDate }) =>
      departureDate && returnDate && returnDate <= departureDate
        ? { returnDate: 'must be later than departureDate' }
        : null,
    )
    .validated();

// POST /v1/tour-departures: required fields must be present. Throws a 400 error, otherwise
// replaces req.body with the validated fields only.
export async function validatorCreateTourDeparture(req: Request, _res: Response, next: NextFunction): Promise<void> {
  req.body = validateTourDeparture(req.body, 'create');
  return next();
}

// PATCH /v1/tour-departures/:id: the same rules, every field is optional.
export async function validatorEditTourDeparture(req: Request, _res: Response, next: NextFunction): Promise<void> {
  req.body = validateTourDeparture(req.body, 'update');
  return next();
}
