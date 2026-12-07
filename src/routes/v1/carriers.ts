import { carriersController } from 'controllers/carriers';
import { carrierDto } from 'dto/carrier';

import { createCrudRouter } from './createCrudRouter';

export default createCrudRouter(carriersController, carrierDto);
