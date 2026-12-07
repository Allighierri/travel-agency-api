import { cityService } from 'services/cityService';

import { createCrudController } from '../crud/createCrudController';

export const citiesController = createCrudController(cityService, { name: 'City' });
