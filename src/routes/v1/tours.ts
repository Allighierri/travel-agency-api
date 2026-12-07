import { toursController } from 'controllers/tours';
import { tourDto } from 'dto/tour';

import { createCrudRouter } from './createCrudRouter';

export default createCrudRouter(toursController, tourDto);
