import { tourDeparturesController } from 'controllers/tourDepartures';
import { tourDepartureDto } from 'dto/tourDeparture';

import { createCrudRouter } from './createCrudRouter';

export default createCrudRouter(tourDeparturesController, tourDepartureDto);
