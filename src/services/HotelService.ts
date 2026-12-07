import { HotelRequestDTO } from 'dto/HotelRequestDTO';
import { Hotel } from 'orm/entities/hotels/Hotel';

import { CrudService } from './CrudService';

export class HotelService extends CrudService<Hotel, HotelRequestDTO> {
  constructor() {
    super(Hotel, 'Hotel', ['city', 'city.country']);
  }
}
