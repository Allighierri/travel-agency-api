import { TouristDto } from 'dto/tourist';
import { Tourist } from 'orm/entities/tourists/Tourist';

import { CrudService } from './CrudService';

export const touristService = new CrudService<Tourist, TouristDto>(Tourist, ['bookings']);
