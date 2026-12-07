import { HotelDto } from 'dto/hotel';
import { Hotel } from 'orm/entities/hotels/Hotel';

import { CrudService } from './CrudService';

export class HotelService extends CrudService<Hotel, HotelDto> {
  constructor() {
    super(Hotel, 'Hotel', ['city', 'city.country']);
  }
}
