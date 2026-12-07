import { DtoSchema } from './validation';

export interface ClientDto {
  fullName: string;
  birthDate: string;
  phone: string;
  email: string;
  notes?: string;
  // defaults to the current date
  createdAt?: string;
}

export const clientDto: DtoSchema<ClientDto> = {
  fields: {
    fullName: { type: 'string', required: true, maxLength: 100 },
    birthDate: { type: 'date', required: true },
    phone: { type: 'phone', required: true },
    email: { type: 'email', required: true },
    notes: { type: 'string', maxLength: 5000, allowEmpty: true },
    createdAt: { type: 'date' },
  },
  refine: ({ birthDate, createdAt }) =>
    birthDate && createdAt && createdAt <= birthDate ? { createdAt: 'must be later than birthDate' } : null,
};
