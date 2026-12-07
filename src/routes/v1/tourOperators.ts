import { tourOperatorsController } from 'controllers/tourOperators';
import { tourOperatorDto } from 'dto/tourOperator';

import { createCrudRouter } from './createCrudRouter';

export default createCrudRouter(tourOperatorsController, tourOperatorDto);
