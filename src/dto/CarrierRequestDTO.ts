import { CarrierStatus } from 'orm/entities/carriers/Carrier';

// Body of POST /v1/carriers; PATCH accepts any subset of the fields.
export interface CarrierRequestDTO {
  name: string;
  transportType: string;
  phone: string;
  email: string;
  status?: CarrierStatus;
  notes?: string;
}
