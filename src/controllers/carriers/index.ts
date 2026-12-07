import { carrierService } from 'services/carrierService';

import { createCrudController } from '../crud/createCrudController';

export const carriersController = createCrudController(carrierService, { name: 'Carrier' });
