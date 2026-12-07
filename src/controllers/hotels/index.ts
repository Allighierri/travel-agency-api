import { hotelService } from 'services/hotelService';

import { createCrudController } from '../crud/createCrudController';

export const hotelsController = createCrudController(hotelService, { name: 'Hotel' });
