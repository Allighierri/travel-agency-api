import { Request, Response } from 'express';

import { CityService } from 'services/CityService';

// The controllers only orchestrate: take data from the request, call the service, send the response.
// Errors thrown by the service (404, database constraints) are passed to errorHandler by express-async-errors.

export async function listCities(req: Request, res: Response) {
  const cities = await new CityService().findAll();
  res.customSuccess(200, 'List of city records.', cities);
}

export async function showCity(req: Request, res: Response) {
  const city = await new CityService().findOne(Number(req.params.id));
  res.customSuccess(200, 'City found.', city);
}

export async function createCity(req: Request, res: Response) {
  const city = await new CityService().create(req.body);
  res.customSuccess(201, 'City successfully created.', city);
}

export async function editCity(req: Request, res: Response) {
  const city = await new CityService().update(Number(req.params.id), req.body);
  res.customSuccess(200, 'City successfully updated.', city);
}

export async function destroyCity(req: Request, res: Response) {
  const id = Number(req.params.id);
  await new CityService().delete(id);
  res.customSuccess(200, 'City successfully deleted.', { id });
}
