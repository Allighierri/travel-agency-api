import { CountryRequestDTO } from 'dto/CountryRequestDTO';
import { Country } from 'orm/entities/countries/Country';

import { CrudService } from './CrudService';

export class CountryService extends CrudService<Country, CountryRequestDTO> {
  constructor() {
    super(Country, 'Country', ['cities']);
  }
}
