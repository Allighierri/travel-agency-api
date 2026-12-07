import { TouristDto } from 'dto/tourist';
import { Tourist } from 'orm/entities/tourists/Tourist';

import { CrudService } from './CrudService';

export class TouristService extends CrudService<Tourist, TouristDto> {
  constructor() {
    super(Tourist, 'Tourist', ['bookings']);
  }
}
