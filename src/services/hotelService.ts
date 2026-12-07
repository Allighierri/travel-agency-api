import { HotelDto } from 'dto/hotel';
import { Hotel } from 'orm/entities/hotels/Hotel';

import { CrudService } from './CrudService';

export const hotelService = new CrudService<Hotel, HotelDto>(Hotel, ['city', 'city.country']);
