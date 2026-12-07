import { CARRIER_STATUSES, CarrierStatus } from 'orm/entities/carriers/Carrier';

import { DtoSchema } from './validation';

export interface CarrierDto {
  name: string;
  transportType: string;
  phone: string;
  email: string;
  status?: CarrierStatus;
  notes?: string;
}

export const carrierDto: DtoSchema<CarrierDto> = {
  fields: {
    name: { type: 'string', required: true, maxLength: 100 },
    transportType: { type: 'string', required: true, maxLength: 50 },
    phone: { type: 'phone', required: true },
    email: { type: 'email', required: true },
    status: { type: 'enum', values: CARRIER_STATUSES },
    notes: { type: 'string', maxLength: 5000, allowEmpty: true },
  },
};
