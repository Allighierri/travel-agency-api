import { Request, Response } from 'express';

import { CarrierResponseDTO } from 'dto/CarrierResponseDTO';
import { CarrierService } from 'services/CarrierService';

// The controllers only orchestrate: take data from the request, call the service and turn the entity
// into a ResponseDTO, so the client gets only the public fields.
// Errors thrown by the service (404, database constraints) are passed to errorHandler by express-async-errors.

export async function listCarriers(req: Request, res: Response) {
  const carriers = await new CarrierService().findAll();
  const data = carriers.map((carrier) => new CarrierResponseDTO(carrier));
  res.customSuccess(200, 'List of carrier records.', data);
}

export async function showCarrier(req: Request, res: Response) {
  const carrier = await new CarrierService().findOne(Number(req.params.id));
  res.customSuccess(200, 'Carrier found.', new CarrierResponseDTO(carrier));
}

export async function createCarrier(req: Request, res: Response) {
  const carrier = await new CarrierService().create(req.body);
  res.customSuccess(201, 'Carrier successfully created.', new CarrierResponseDTO(carrier));
}

export async function editCarrier(req: Request, res: Response) {
  const carrier = await new CarrierService().update(Number(req.params.id), req.body);
  res.customSuccess(200, 'Carrier successfully updated.', new CarrierResponseDTO(carrier));
}

export async function destroyCarrier(req: Request, res: Response) {
  const id = Number(req.params.id);
  await new CarrierService().delete(id);
  res.customSuccess(200, 'Carrier successfully deleted.', { id });
}
