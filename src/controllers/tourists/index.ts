import { touristService } from 'services/touristService';

import { createCrudController } from '../crud/createCrudController';

export const touristsController = createCrudController(touristService, { name: 'Tourist' });
