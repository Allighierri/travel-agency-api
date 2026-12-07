import { countriesController } from 'controllers/countries';
import { countryDto } from 'dto/country';

import { createCrudRouter } from './createCrudRouter';

export default createCrudRouter(countriesController, countryDto);
