import { TouristRequestDTO } from 'dto/TouristRequestDTO';
import { Tourist } from 'orm/entities/tourists/Tourist';

import { CrudService } from './CrudService';

export class TouristService extends CrudService<Tourist, TouristRequestDTO> {
  constructor() {
    super(Tourist, 'Tourist', ['bookings']);
  }
}
