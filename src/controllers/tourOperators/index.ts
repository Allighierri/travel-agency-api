import { Request, Response } from 'express';

import { TourOperatorService } from 'services/TourOperatorService';

// The controllers only orchestrate: take data from the request, call the service, send the response.
// Errors thrown by the service (404, database constraints) are passed to errorHandler by express-async-errors.

export async function listTourOperators(req: Request, res: Response) {
  const tourOperators = await new TourOperatorService().findAll();
  res.customSuccess(200, 'List of tour operator records.', tourOperators);
}

export async function showTourOperator(req: Request, res: Response) {
  const tourOperator = await new TourOperatorService().findOne(Number(req.params.id));
  res.customSuccess(200, 'Tour operator found.', tourOperator);
}

export async function createTourOperator(req: Request, res: Response) {
  const tourOperator = await new TourOperatorService().create(req.body);
  res.customSuccess(201, 'Tour operator successfully created.', tourOperator);
}

export async function editTourOperator(req: Request, res: Response) {
  const tourOperator = await new TourOperatorService().update(Number(req.params.id), req.body);
  res.customSuccess(200, 'Tour operator successfully updated.', tourOperator);
}

export async function destroyTourOperator(req: Request, res: Response) {
  const id = Number(req.params.id);
  await new TourOperatorService().delete(id);
  res.customSuccess(200, 'Tour operator successfully deleted.', { id });
}
