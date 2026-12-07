import { TourOperatorDto } from 'dto/tourOperator';
import { TourOperator } from 'orm/entities/tourOperators/TourOperator';

import { CrudService } from './CrudService';

export class TourOperatorService extends CrudService<TourOperator, TourOperatorDto> {
  constructor() {
    super(TourOperator, 'Tour operator', ['tours']);
  }
}
