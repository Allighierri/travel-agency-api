import { tourService } from 'services/tourService';

import { createCrudController } from '../crud/createCrudController';

// The author of a tour is always the logged-in user.
export const toursController = createCrudController(tourService, {
  name: 'Tour',
  prepareCreate: (body, req) => ({ ...body, createdById: req.jwtPayload.id }),
});
