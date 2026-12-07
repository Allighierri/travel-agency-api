import { tourOperatorService } from 'services/tourOperatorService';

import { createCrudController } from '../crud/createCrudController';

export const tourOperatorsController = createCrudController(tourOperatorService, { name: 'Tour operator' });
