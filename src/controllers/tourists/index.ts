import { Request, Response } from 'express';

import { TouristResponseDTO } from 'dto/TouristResponseDTO';
import { TouristService } from 'services/TouristService';

// The controllers only orchestrate: take data from the request, call the service and turn the entity
// into a ResponseDTO, so the client gets only the public fields.
// Errors thrown by the service (404, database constraints) are passed to errorHandler by express-async-errors.

export async function listTourists(req: Request, res: Response) {
  const tourists = await new TouristService().findAll();
  const data = tourists.map((tourist) => new TouristResponseDTO(tourist));
  res.customSuccess(200, 'List of tourist records.', data);
}

export async function showTourist(req: Request, res: Response) {
  const tourist = await new TouristService().findOne(Number(req.params.id));
  res.customSuccess(200, 'Tourist found.', new TouristResponseDTO(tourist));
}

export async function createTourist(req: Request, res: Response) {
  const tourist = await new TouristService().create(req.body);
  res.customSuccess(201, 'Tourist successfully created.', new TouristResponseDTO(tourist));
}

export async function editTourist(req: Request, res: Response) {
  const tourist = await new TouristService().update(Number(req.params.id), req.body);
  res.customSuccess(200, 'Tourist successfully updated.', new TouristResponseDTO(tourist));
}

export async function destroyTourist(req: Request, res: Response) {
  const id = Number(req.params.id);
  await new TouristService().delete(id);
  res.customSuccess(200, 'Tourist successfully deleted.', { id });
}
