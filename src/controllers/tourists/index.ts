import { Request, Response } from 'express';

import { TouristService } from 'services/TouristService';

// The controllers only orchestrate: take data from the request, call the service, send the response.
// Errors thrown by the service (404, database constraints) are passed to errorHandler by express-async-errors.

export async function listTourists(req: Request, res: Response) {
  const tourists = await new TouristService().findAll();
  res.customSuccess(200, 'List of tourist records.', tourists);
}

export async function showTourist(req: Request, res: Response) {
  const tourist = await new TouristService().findOne(Number(req.params.id));
  res.customSuccess(200, 'Tourist found.', tourist);
}

export async function createTourist(req: Request, res: Response) {
  const tourist = await new TouristService().create(req.body);
  res.customSuccess(201, 'Tourist successfully created.', tourist);
}

export async function editTourist(req: Request, res: Response) {
  const tourist = await new TouristService().update(Number(req.params.id), req.body);
  res.customSuccess(200, 'Tourist successfully updated.', tourist);
}

export async function destroyTourist(req: Request, res: Response) {
  const id = Number(req.params.id);
  await new TouristService().delete(id);
  res.customSuccess(200, 'Tourist successfully deleted.', { id });
}
