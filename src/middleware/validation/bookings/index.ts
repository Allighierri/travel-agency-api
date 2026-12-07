import { Request, Response, NextFunction } from 'express';

import { BookingRequestDTO } from 'dto/BookingRequestDTO';
import { BOOKING_STATUSES } from 'orm/entities/bookings/Booking';

import { BodyValidator, ValidationMode } from '../BodyValidator';

const validateBooking = (body: unknown, mode: ValidationMode) =>
  new BodyValidator<BookingRequestDTO>(body, mode)
    .id('clientId', { required: true })
    .id('tourDepartureId', { required: true })
    .id('managerId')
    .dateTime('bookingDate')
    .money('totalPrice', { required: true, positive: true })
    .money('paidAmount')
    .text('notes', { maxLength: 5000, allowEmpty: true })
    .oneOf('status', BOOKING_STATUSES)
    .idArray('touristIds')
    .validated();

// POST /v1/bookings: required fields must be present. Throws a 400 error, otherwise
// replaces req.body with the validated fields only.
export async function validatorCreateBooking(req: Request, _res: Response, next: NextFunction): Promise<void> {
  req.body = validateBooking(req.body, 'create');
  return next();
}

// PATCH /v1/bookings/:id: the same rules, every field is optional.
export async function validatorEditBooking(req: Request, _res: Response, next: NextFunction): Promise<void> {
  req.body = validateBooking(req.body, 'update');
  return next();
}
