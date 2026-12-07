import { CarrierDto } from 'dto/carrier';
import { Carrier } from 'orm/entities/carriers/Carrier';

import { CrudService } from './CrudService';

export class CarrierService extends CrudService<Carrier, CarrierDto> {
  constructor() {
    super(Carrier, 'Carrier');
  }
}
