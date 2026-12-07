import { DtoSchema } from './validation';

export interface CityDto {
  countryId: number;
  name: string;
}

export const cityDto: DtoSchema<CityDto> = {
  fields: {
    countryId: { type: 'id', required: true },
    name: { type: 'string', required: true, maxLength: 100 },
  },
};
