import { tourDepartureService } from 'services/tourDepartureService';

import { createCrudController } from '../crud/createCrudController';

export const tourDeparturesController = createCrudController(tourDepartureService, { name: 'Tour departure' });
