import { countryService } from 'services/countryService';

import { createCrudController } from '../crud/createCrudController';

export const countriesController = createCrudController(countryService, { name: 'Country' });
