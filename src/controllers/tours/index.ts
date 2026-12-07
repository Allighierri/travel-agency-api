import { Request, Response } from 'express';

import { TourService } from 'services/TourService';

// The controllers only orchestrate: take data from the request, call the service, send the response.
// Errors thrown by the service (404, database constraints) are passed to errorHandler by express-async-errors.

export async function listTours(req: Request, res: Response) {
  const tours = await new TourService().findAll();
  res.customSuccess(200, 'List of tour records.', tours);
}

export async function showTour(req: Request, res: Response) {
  const tour = await new TourService().findOne(Number(req.params.id));
  res.customSuccess(200, 'Tour found.', tour);
}

export async function createTour(req: Request, res: Response) {
  // The author of a tour is always the logged-in user.
  const tour = await new TourService().create({ ...req.body, createdById: req.jwtPayload.id });
  res.customSuccess(201, 'Tour successfully created.', tour);
}

export async function editTour(req: Request, res: Response) {
  const tour = await new TourService().update(Number(req.params.id), req.body);
  res.customSuccess(200, 'Tour successfully updated.', tour);
}

export async function destroyTour(req: Request, res: Response) {
  const id = Number(req.params.id);
  await new TourService().delete(id);
  res.customSuccess(200, 'Tour successfully deleted.', { id });
}
