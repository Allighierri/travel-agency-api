import { citiesController } from 'controllers/cities';
import { cityDto } from 'dto/city';

import { createCrudRouter } from './createCrudRouter';

export default createCrudRouter(citiesController, cityDto);
