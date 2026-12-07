import { Gender } from 'orm/entities/tourists/Tourist';

// Body of POST /v1/tourists; PATCH accepts any subset of the fields.
export interface TouristRequestDTO {
  fullName: string;
  birthDate: string;
  gender: Gender;
  passportData?: string | null;
  citizenship: string;
  notes?: string;
}
