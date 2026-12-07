import { Address } from 'orm/entities/common/Address';

import { DtoSchema } from './validation';

export interface HotelDto {
  cityId: number;
  name: string;
  address: Address;
  description: string;
  phone: string;
  email: string;
}

export const hotelDto: DtoSchema<HotelDto> = {
  fields: {
    cityId: { type: 'id', required: true },
    name: { type: 'string', required: true, maxLength: 100 },
    address: { type: 'address', required: true },
    description: { type: 'string', required: true, maxLength: 5000 },
    phone: { type: 'phone', required: true },
    email: { type: 'email', required: true },
  },
};
