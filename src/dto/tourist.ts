import { GENDERS, Gender } from 'orm/entities/tourists/Tourist';

import { DtoSchema } from './validation';

export interface TouristDto {
  fullName: string;
  birthDate: string;
  gender: Gender;
  passportData?: string | null;
  citizenship: string;
  notes?: string;
}

export const touristDto: DtoSchema<TouristDto> = {
  fields: {
    fullName: { type: 'string', required: true, maxLength: 100 },
    birthDate: { type: 'date', required: true },
    gender: { type: 'enum', required: true, values: GENDERS },
    passportData: { type: 'string', maxLength: 10, nullable: true },
    citizenship: { type: 'string', required: true, maxLength: 100 },
    notes: { type: 'string', maxLength: 5000, allowEmpty: true },
  },
};
