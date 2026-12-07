import { clientService } from 'services/clientService';

import { createCrudController } from '../crud/createCrudController';

export const clientsController = createCrudController(clientService, { name: 'Client' });
