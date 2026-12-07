import { CarrierDto } from 'dto/carrier';
import { Carrier } from 'orm/entities/carriers/Carrier';

import { CrudService } from './CrudService';

export const carrierService = new CrudService<Carrier, CarrierDto>(Carrier);
