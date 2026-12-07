import { Request, Response } from 'express';

import { BookingService } from 'services/BookingService';

// The controllers only orchestrate: take data from the request, call the service, send the response.
// Errors thrown by the service (404, database constraints) are passed to errorHandler by express-async-errors.

export async function listBookings(req: Request, res: Response) {
  const bookings = await new BookingService().findAll();
  res.customSuccess(200, 'List of booking records.', bookings);
}

export async function showBooking(req: Request, res: Response) {
  const booking = await new BookingService().findOne(Number(req.params.id));
  res.customSuccess(200, 'Booking found.', booking);
}

export async function createBooking(req: Request, res: Response) {
  // The manager of a booking defaults to the logged-in user.
  const booking = await new BookingService().create({ managerId: req.jwtPayload.id, ...req.body });
  res.customSuccess(201, 'Booking successfully created.', booking);
}

export async function editBooking(req: Request, res: Response) {
  const booking = await new BookingService().update(Number(req.params.id), req.body);
  res.customSuccess(200, 'Booking successfully updated.', booking);
}

export async function destroyBooking(req: Request, res: Response) {
  const id = Number(req.params.id);
  await new BookingService().delete(id);
  res.customSuccess(200, 'Booking successfully deleted.', { id });
}
