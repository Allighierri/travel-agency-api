import { TourOperatorRequestDTO } from 'dto/TourOperatorRequestDTO';
import { TourOperator } from 'orm/entities/tourOperators/TourOperator';

import { CrudService } from './CrudService';

export class TourOperatorService extends CrudService<TourOperator, TourOperatorRequestDTO> {
  constructor() {
    super(TourOperator, 'Tour operator', ['tours']);
  }
}
