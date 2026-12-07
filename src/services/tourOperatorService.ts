import { TourOperatorDto } from 'dto/tourOperator';
import { TourOperator } from 'orm/entities/tourOperators/TourOperator';

import { CrudService } from './CrudService';

export const tourOperatorService = new CrudService<TourOperator, TourOperatorDto>(TourOperator, ['tours']);
