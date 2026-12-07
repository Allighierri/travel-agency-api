import { hotelsController } from 'controllers/hotels';
import { hotelDto } from 'dto/hotel';

import { createCrudRouter } from './createCrudRouter';

export default createCrudRouter(hotelsController, hotelDto);
