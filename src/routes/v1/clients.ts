import { clientsController } from 'controllers/clients';
import { clientDto } from 'dto/client';

import { createCrudRouter } from './createCrudRouter';

export default createCrudRouter(clientsController, clientDto);
