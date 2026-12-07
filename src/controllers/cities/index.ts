import { Request, Response } from 'express';

import { CityResponseDTO } from 'dto/CityResponseDTO';
import { CityService } from 'services/CityService';

// The controllers only orchestrate: take data from the request, call the service and turn the entity
// into a ResponseDTO, so the client gets only the public fields.
// Errors thrown by the service (404, database constraints) are passed to errorHandler by express-async-errors.

export async function listCities(req: Request, res: Response) {
  const cities = await new CityService().findAll();
  const data = cities.map((city) => new CityResponseDTO(city));
  res.customSuccess(200, 'List of city records.', data);
}

export async function showCity(req: Request, res: Response) {
  const city = await new CityService().findOne(Number(req.params.id));
  res.customSuccess(200, 'City found.', new CityResponseDTO(city));
}

export async function createCity(req: Request, res: Response) {
  const city = await new CityService().create(req.body);
  res.customSuccess(201, 'City successfully created.', new CityResponseDTO(city));
}

export async function editCity(req: Request, res: Response) {
  const city = await new CityService().update(Number(req.params.id), req.body);
  res.customSuccess(200, 'City successfully updated.', new CityResponseDTO(city));
}

export async function destroyCity(req: Request, res: Response) {
  const id = Number(req.params.id);
  await new CityService().delete(id);
  res.customSuccess(200, 'City successfully deleted.', { id });
}
