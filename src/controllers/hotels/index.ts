import { Request, Response } from 'express';

import { HotelService } from 'services/HotelService';

// The controllers only orchestrate: take data from the request, call the service, send the response.
// Errors thrown by the service (404, database constraints) are passed to errorHandler by express-async-errors.

export async function listHotels(req: Request, res: Response) {
  const hotels = await new HotelService().findAll();
  res.customSuccess(200, 'List of hotel records.', hotels);
}

export async function showHotel(req: Request, res: Response) {
  const hotel = await new HotelService().findOne(Number(req.params.id));
  res.customSuccess(200, 'Hotel found.', hotel);
}

export async function createHotel(req: Request, res: Response) {
  const hotel = await new HotelService().create(req.body);
  res.customSuccess(201, 'Hotel successfully created.', hotel);
}

export async function editHotel(req: Request, res: Response) {
  const hotel = await new HotelService().update(Number(req.params.id), req.body);
  res.customSuccess(200, 'Hotel successfully updated.', hotel);
}

export async function destroyHotel(req: Request, res: Response) {
  const id = Number(req.params.id);
  await new HotelService().delete(id);
  res.customSuccess(200, 'Hotel successfully deleted.', { id });
}
