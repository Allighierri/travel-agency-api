import { Request, Response } from 'express';

import { TourDepartureResponseDTO } from 'dto/TourDepartureResponseDTO';
import { TourDepartureService } from 'services/TourDepartureService';

// The controllers only orchestrate: take data from the request, call the service and turn the entity
// into a ResponseDTO, so the client gets only the public fields.
// Errors thrown by the service (404, database constraints) are passed to errorHandler by express-async-errors.

export async function listTourDepartures(req: Request, res: Response) {
  const tourDepartures = await new TourDepartureService().findAll();
  const data = tourDepartures.map((tourDeparture) => new TourDepartureResponseDTO(tourDeparture));
  res.customSuccess(200, 'List of tour departure records.', data);
}

export async function showTourDeparture(req: Request, res: Response) {
  const tourDeparture = await new TourDepartureService().findOne(Number(req.params.id));
  res.customSuccess(200, 'Tour departure found.', new TourDepartureResponseDTO(tourDeparture));
}

export async function createTourDeparture(req: Request, res: Response) {
  const tourDeparture = await new TourDepartureService().create(req.body);
  res.customSuccess(201, 'Tour departure successfully created.', new TourDepartureResponseDTO(tourDeparture));
}

export async function editTourDeparture(req: Request, res: Response) {
  const tourDeparture = await new TourDepartureService().update(Number(req.params.id), req.body);
  res.customSuccess(200, 'Tour departure successfully updated.', new TourDepartureResponseDTO(tourDeparture));
}

export async function destroyTourDeparture(req: Request, res: Response) {
  const id = Number(req.params.id);
  await new TourDepartureService().delete(id);
  res.customSuccess(200, 'Tour departure successfully deleted.', { id });
}
