import { CityRequestDTO } from 'dto/CityRequestDTO';
import { City } from 'orm/entities/cities/City';

import { CrudService } from './CrudService';

export class CityService extends CrudService<City, CityRequestDTO> {
  constructor() {
    super(City, 'City', ['country', 'hotels']);
  }
}
