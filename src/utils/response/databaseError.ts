import { CustomError } from './custom-error/CustomError';

const checkMessages: Record<string, string> = {
  CHK_tour_departures_dates: 'returnDate must be later than departureDate',
  CHK_clients_created_at: 'createdAt must be later than birthDate',
};

// Turns PostgreSQL constraint errors into client errors with a readable message.
// Anything else stays a database error: it is logged and the client gets no SQL details.
export const toHttpError = (err: any): CustomError => {
  if (err instanceof CustomError) return err;

  switch (err?.code) {
    case '23505':
      return new CustomError(409, 'General', 'Record already exists', [err.detail]);
    case '23503':
      if (String(err.detail).includes('is still referenced')) {
        return new CustomError(409, 'General', 'Record is used by other records', [err.detail]);
      }
      return new CustomError(400, 'General', 'Related record not found', [err.detail]);
    case '23514':
      return new CustomError(400, 'Validation', 'Constraint violation', [
        checkMessages[err.constraint] ?? `Check ${err.constraint} failed`,
      ]);
    case '22003':
      return new CustomError(400, 'General', 'Value out of range');
  }
  return new CustomError(500, 'Raw', 'Internal Server Error', null, err);
};
