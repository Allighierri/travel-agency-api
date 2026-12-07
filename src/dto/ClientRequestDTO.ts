// Body of POST /v1/clients; PATCH accepts any subset of the fields.
export interface ClientRequestDTO {
  fullName: string;
  birthDate: string;
  phone: string;
  email: string;
  notes?: string;
  // defaults to the current date
  createdAt?: string;
}
