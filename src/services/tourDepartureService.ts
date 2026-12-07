import { TourDepartureDto } from 'dto/tourDeparture';
import { TourDeparture } from 'orm/entities/tourDepartures/TourDeparture';

import { CrudService } from './CrudService';

export const tourDepartureService = new CrudService<TourDeparture, TourDepartureDto>(TourDeparture, [
  'tour',
  'tour.tourOperator',
  'carrier',
]);
