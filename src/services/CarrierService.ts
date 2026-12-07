import { CarrierRequestDTO } from 'dto/CarrierRequestDTO';
import { Carrier } from 'orm/entities/carriers/Carrier';

import { CrudService } from './CrudService';

export class CarrierService extends CrudService<Carrier, CarrierRequestDTO> {
  constructor() {
    super(Carrier, 'Carrier');
  }
}
