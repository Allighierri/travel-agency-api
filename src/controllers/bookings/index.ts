import { bookingService } from 'services/bookingService';

import { createCrudController } from '../crud/createCrudController';

// The manager of a booking defaults to the logged-in user.
export const bookingsController = createCrudController(bookingService, {
  name: 'Booking',
  prepareCreate: (body, req) => ({ managerId: req.jwtPayload.id, ...body }),
});
