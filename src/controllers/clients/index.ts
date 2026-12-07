import { Request, Response } from 'express';

import { ClientResponseDTO } from 'dto/ClientResponseDTO';
import { ClientService } from 'services/ClientService';

// The controllers only orchestrate: take data from the request, call the service and turn the entity
// into a ResponseDTO, so the client gets only the public fields.
// Errors thrown by the service (404, database constraints) are passed to errorHandler by express-async-errors.

export async function listClients(req: Request, res: Response) {
  const clients = await new ClientService().findAll();
  const data = clients.map((client) => new ClientResponseDTO(client));
  res.customSuccess(200, 'List of client records.', data);
}

export async function showClient(req: Request, res: Response) {
  const client = await new ClientService().findOne(Number(req.params.id));
  res.customSuccess(200, 'Client found.', new ClientResponseDTO(client));
}

export async function createClient(req: Request, res: Response) {
  const client = await new ClientService().create(req.body);
  res.customSuccess(201, 'Client successfully created.', new ClientResponseDTO(client));
}

export async function editClient(req: Request, res: Response) {
  const client = await new ClientService().update(Number(req.params.id), req.body);
  res.customSuccess(200, 'Client successfully updated.', new ClientResponseDTO(client));
}

export async function destroyClient(req: Request, res: Response) {
  const id = Number(req.params.id);
  await new ClientService().delete(id);
  res.customSuccess(200, 'Client successfully deleted.', { id });
}
