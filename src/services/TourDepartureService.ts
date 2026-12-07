import { TourDepartureRequestDTO } from 'dto/TourDepartureRequestDTO';
import { TourDeparture } from 'orm/entities/tourDepartures/TourDeparture';

import { CrudService } from './CrudService';

export class TourDepartureService extends CrudService<TourDeparture, TourDepartureRequestDTO> {
  constructor() {
    super(TourDeparture, 'Tour departure', ['tour', 'tour.tourOperator', 'carrier']);
  }
}
