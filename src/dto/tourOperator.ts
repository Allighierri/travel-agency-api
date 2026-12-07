import { Address } from 'orm/entities/common/Address';

import { DtoSchema } from './validation';

export interface TourOperatorDto {
  name: string;
  phone: string;
  email: string;
  address: Address;
  notes?: string;
}

export const tourOperatorDto: DtoSchema<TourOperatorDto> = {
  fields: {
    name: { type: 'string', required: true, maxLength: 100 },
    phone: { type: 'phone', required: true },
    email: { type: 'email', required: true },
    address: { type: 'address', required: true },
    notes: { type: 'string', maxLength: 5000, allowEmpty: true },
  },
};
