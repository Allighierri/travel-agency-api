import { CityDto } from 'dto/city';
import { City } from 'orm/entities/cities/City';

import { CrudService } from './CrudService';

export class CityService extends CrudService<City, CityDto> {
  constructor() {
    super(City, 'City', ['country', 'hotels']);
  }
}
