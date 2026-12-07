import { touristsController } from 'controllers/tourists';
import { touristDto } from 'dto/tourist';

import { createCrudRouter } from './createCrudRouter';

export default createCrudRouter(touristsController, touristDto);
