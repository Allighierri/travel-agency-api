import { CountryDto } from 'dto/country';
import { Country } from 'orm/entities/countries/Country';

import { CrudService } from './CrudService';

export class CountryService extends CrudService<Country, CountryDto> {
  constructor() {
    super(Country, 'Country', ['cities']);
  }
}
