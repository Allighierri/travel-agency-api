import { CountryDto } from 'dto/country';
import { Country } from 'orm/entities/countries/Country';

import { CrudService } from './CrudService';

export const countryService = new CrudService<Country, CountryDto>(Country, ['cities']);
