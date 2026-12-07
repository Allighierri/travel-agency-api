import { ClientRequestDTO } from 'dto/ClientRequestDTO';
import { Client } from 'orm/entities/clients/Client';

import { CrudService } from './CrudService';

export class ClientService extends CrudService<Client, ClientRequestDTO> {
  constructor() {
    super(Client, 'Client', ['bookings']);
  }
}
