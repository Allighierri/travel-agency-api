import { Request, Response } from 'express';

import { TourDepartureService } from 'services/TourDepartureService';

// The controllers only orchestrate: take data from the request, call the service, send the response.
// Errors thrown by the service (404, database constraints) are passed to errorHandler by express-async-errors.

export async function listTourDepartures(req: Request, res: Response) {
  const tourDepartures = await new TourDepartureService().findAll();
  res.customSuccess(200, 'List of tour departure records.', tourDepartures);
}

export async function showTourDeparture(req: Request, res: Response) {
  const tourDeparture = await new TourDepartureService().findOne(Number(req.params.id));
  res.customSuccess(200, 'Tour departure found.', tourDeparture);
}

export async function createTourDeparture(req: Request, res: Response) {
  const tourDeparture = await new TourDepartureService().create(req.body);
  res.customSuccess(201, 'Tour departure successfully created.', tourDeparture);
}

export async function editTourDeparture(req: Request, res: Response) {
  const tourDeparture = await new TourDepartureService().update(Number(req.params.id), req.body);
  res.customSuccess(200, 'Tour departure successfully updated.', tourDeparture);
}

export async function destroyTourDeparture(req: Request, res: Response) {
  const id = Number(req.params.id);
  await new TourDepartureService().delete(id);
  res.customSuccess(200, 'Tour departure successfully deleted.', { id });
}
