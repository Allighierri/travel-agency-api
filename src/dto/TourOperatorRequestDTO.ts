import { Address } from 'orm/entities/common/Address';

// Body of POST /v1/tour-operators; PATCH accepts any subset of the fields.
export interface TourOperatorRequestDTO {
  name: string;
  phone: string;
  email: string;
  address: Address;
  notes?: string;
}
