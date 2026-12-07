import { ClientDto } from 'dto/client';
import { Client } from 'orm/entities/clients/Client';

import { CrudService } from './CrudService';

export class ClientService extends CrudService<Client, ClientDto> {
  constructor() {
    super(Client, 'Client', ['bookings']);
  }
}
