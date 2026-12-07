import { TourDepartureDto } from 'dto/tourDeparture';
import { TourDeparture } from 'orm/entities/tourDepartures/TourDeparture';

import { CrudService } from './CrudService';

export class TourDepartureService extends CrudService<TourDeparture, TourDepartureDto> {
  constructor() {
    super(TourDeparture, 'Tour departure', ['tour', 'tour.tourOperator', 'carrier']);
  }
}
