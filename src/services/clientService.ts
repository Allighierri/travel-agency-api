import { ClientDto } from 'dto/client';
import { Client } from 'orm/entities/clients/Client';

import { CrudService } from './CrudService';

export const clientService = new CrudService<Client, ClientDto>(Client, ['bookings']);
