import { CityDto } from 'dto/city';
import { City } from 'orm/entities/cities/City';

import { CrudService } from './CrudService';

export const cityService = new CrudService<City, CityDto>(City, ['country', 'hotels']);
