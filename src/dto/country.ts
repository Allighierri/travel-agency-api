import { DtoSchema } from './validation';

export interface CountryDto {
  name: string;
}

export const countryDto: DtoSchema<CountryDto> = {
  fields: {
    name: { type: 'string', required: true, maxLength: 60 },
  },
};
