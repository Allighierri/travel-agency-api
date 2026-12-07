import validator from 'validator';

import { ErrorValidation } from 'utils/response/custom-error/types';

const INT_MAX = 2147483647;
const SMALLINT_MAX = 32767;
const MONEY_MAX = 9999999999.99; // numeric(12, 2)

export type FieldRule =
  | { type: 'string'; required?: boolean; maxLength: number; allowEmpty?: boolean; nullable?: boolean }
  | { type: 'email'; required?: boolean }
  | { type: 'phone'; required?: boolean }
  | { type: 'enum'; required?: boolean; values: readonly string[] }
  | { type: 'id'; required?: boolean }
  | { type: 'integer'; required?: boolean; min: number; max?: number }
  | { type: 'money'; required?: boolean; positive?: boolean }
  | { type: 'date'; required?: boolean }
  | { type: 'datetime'; required?: boolean }
  | { type: 'idArray'; required?: boolean }
  | { type: 'address'; required?: boolean }
  | { type: 'custom'; required?: boolean; check: (value: unknown) => string | null };

// Validation rules for every field of a DTO, plus an optional check that involves several fields.
export type DtoSchema<T> = {
  fields: { [K in keyof T]-?: FieldRule };
  refine?: (dto: Partial<T>) => ErrorValidation | null;
};

export type ValidationMode = 'create' | 'update';

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isId = (value: unknown) => Number.isInteger(value) && (value as number) >= 1 && (value as number) <= INT_MAX;

const isDate = (value: unknown) =>
  typeof value === 'string' && validator.isDate(value, { format: 'YYYY-MM-DD', strictMode: true, delimiters: ['-'] });

const checkString = (value: unknown, maxLength: number, allowEmpty = false): string | null => {
  if (typeof value !== 'string') return 'must be a string';
  if (!allowEmpty && value.trim() === '') return 'must not be empty';
  if (value.length > maxLength) return `must be at most ${maxLength} characters long`;
  return null;
};

const checkAddress = (value: unknown): string | null => {
  if (!isPlainObject(value)) return 'must be an object { city, street, house }';
  const city = checkString(value.city, 100);
  if (city) return `city ${city}`;
  const street = checkString(value.street, 100);
  if (street) return `street ${street}`;
  if (!Number.isInteger(value.house) || (value.house as number) < 1 || (value.house as number) > SMALLINT_MAX) {
    return `house must be an integer from 1 to ${SMALLINT_MAX}`;
  }
  if (Object.keys(value).some((key) => !['city', 'street', 'house'].includes(key))) {
    return 'may contain only city, street and house';
  }
  return null;
};

export const checkField = (rule: FieldRule, value: unknown): string | null => {
  switch (rule.type) {
    case 'string':
      if (value === null && rule.nullable) return null;
      return checkString(value, rule.maxLength, rule.allowEmpty);
    case 'email':
      return typeof value === 'string' && value.length <= 254 && validator.isEmail(value)
        ? null
        : 'must be a valid email';
    case 'phone':
      return typeof value === 'string' && /^[0-9]{1,15}$/.test(value) ? null : 'must contain 1 to 15 digits';
    case 'enum':
      return typeof value === 'string' && rule.values.includes(value)
        ? null
        : `must be one of: ${rule.values.join(', ')}`;
    case 'id':
      return isId(value) ? null : 'must be a positive integer id';
    case 'integer': {
      const max = rule.max ?? INT_MAX;
      return Number.isInteger(value) && (value as number) >= rule.min && (value as number) <= max
        ? null
        : `must be an integer from ${rule.min} to ${max}`;
    }
    case 'money': {
      const ok =
        typeof value === 'number' &&
        Number.isFinite(value) &&
        (rule.positive ? value > 0 : value >= 0) &&
        value <= MONEY_MAX &&
        Math.round(value * 100) === Number((value * 100).toFixed(6));
      return ok ? null : `must be a number ${rule.positive ? '> 0' : '>= 0'} with at most 2 decimal places`;
    }
    case 'date':
      return isDate(value) ? null : 'must be a date in YYYY-MM-DD format';
    case 'datetime':
      return typeof value === 'string' && validator.isISO8601(value, { strict: true })
        ? null
        : 'must be an ISO 8601 date-time';
    case 'idArray':
      if (!Array.isArray(value) || !value.every(isId)) return 'must be an array of positive integer ids';
      return new Set(value).size === value.length ? null : 'must not contain duplicates';
    case 'address':
      return checkAddress(value);
    case 'custom':
      return rule.check(value);
  }
};

// Returns only the fields described by the schema. In "update" mode every field is optional.
export const validateDto = <T>(schema: DtoSchema<T>, body: unknown, mode: ValidationMode) => {
  const errors: ErrorValidation[] = [];
  const data: Partial<T> = {};

  if (!isPlainObject(body)) {
    return { data, errors: [{ body: 'must be a JSON object' }] };
  }

  for (const key of Object.keys(body)) {
    if (!(key in schema.fields)) errors.push({ [key]: 'unknown field' });
  }

  for (const [field, rule] of Object.entries(schema.fields) as [keyof T & string, FieldRule][]) {
    const value = body[field];
    if (value === undefined) {
      if (mode === 'create' && rule.required) errors.push({ [field]: 'is required' });
      continue;
    }
    const error = checkField(rule, value);
    if (error) {
      errors.push({ [field]: error });
    } else {
      data[field] = value as T[keyof T & string];
    }
  }

  if (mode === 'update' && errors.length === 0 && Object.keys(data).length === 0) {
    errors.push({ body: 'no fields to update' });
  }

  if (errors.length === 0 && schema.refine) {
    const error = schema.refine(data);
    if (error) errors.push(error);
  }

  return { data, errors };
};
