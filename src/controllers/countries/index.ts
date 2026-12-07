import { Request, Response } from 'express';

import { CountryResponseDTO } from 'dto/CountryResponseDTO';
import { CountryService } from 'services/CountryService';

// The controllers only orchestrate: take data from the request, call the service and turn the entity
// into a ResponseDTO, so the client gets only the public fields.
// Errors thrown by the service (404, database constraints) are passed to errorHandler by express-async-errors.

export async function listCountries(req: Request, res: Response) {
  const countries = await new CountryService().findAll();
  const data = countries.map((country) => new CountryResponseDTO(country));
  res.customSuccess(200, 'List of country records.', data);
}

export async function showCountry(req: Request, res: Response) {
  const country = await new CountryService().findOne(Number(req.params.id));
  res.customSuccess(200, 'Country found.', new CountryResponseDTO(country));
}

export async function createCountry(req: Request, res: Response) {
  const country = await new CountryService().create(req.body);
  res.customSuccess(201, 'Country successfully created.', new CountryResponseDTO(country));
}

export async function editCountry(req: Request, res: Response) {
  const country = await new CountryService().update(Number(req.params.id), req.body);
  res.customSuccess(200, 'Country successfully updated.', new CountryResponseDTO(country));
}

export async function destroyCountry(req: Request, res: Response) {
  const id = Number(req.params.id);
  await new CountryService().delete(id);
  res.customSuccess(200, 'Country successfully deleted.', { id });
}
