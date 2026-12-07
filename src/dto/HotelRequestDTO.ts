import { Address } from 'orm/entities/common/Address';

// Body of POST /v1/hotels; PATCH accepts any subset of the fields.
export interface HotelRequestDTO {
  cityId: number;
  name: string;
  address: Address;
  description: string;
  phone: string;
  email: string;
}
