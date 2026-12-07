import validator from 'validator';

import { CustomError } from 'utils/response/custom-error/CustomError';
import { ErrorValidation } from 'utils/response/custom-error/types';

const INT_MAX = 2147483647;
const SMALLINT_MAX = 32767;
const MONEY_MAX = 9999999999.99; // numeric(12, 2)

// "create" is POST: required fields must be present. "update" is PATCH: every field is optional.
export type ValidationMode = 'create' | 'update';

type Check = (value: unknown) => string | null;
type Options = { required?: boolean };

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

// validator works with strings, so numbers from JSON are checked in their string form
const isInteger = (value: unknown, min: number, max: number) =>
  typeof value === 'number' && validator.isInt(String(value), { min, max });

const isId = (value: unknown) => isInteger(value, 1, INT_MAX);

const checkText = (value: unknown, maxLength: number, allowEmpty = false): string | null => {
  if (typeof value !== 'string') return 'must be a string';
  if (!allowEmpty && validator.isEmpty(value, { ignore_whitespace: true })) return 'must not be empty';
  if (!validator.isLength(value, { max: maxLength })) return `must be at most ${maxLength} characters long`;
  return null;
};

const checkAddress: Check = (value) => {
  if (!isPlainObject(value)) return 'must be an object { city, street, house }';
  const city = checkText(value.city, 100);
  if (city) return `city ${city}`;
  const street = checkText(value.street, 100);
  if (street) return `street ${street}`;
  if (!isInteger(value.house, 1, SMALLINT_MAX)) return `house must be an integer from 1 to ${SMALLINT_MAX}`;
  if (Object.keys(value).some((key) => !['city', 'street', 'house'].includes(key))) {
    return 'may contain only city, street and house';
  }
  return null;
};

// Checks the fields of req.body one by one and collects every error. validated() throws them all
// as one 400 response, or returns only the described fields, so unknown fields never reach the service.
export class BodyValidator<T> {
  private readonly body: Record<string, unknown> = {};
  private readonly isObject: boolean;
  private readonly errors: ErrorValidation[] = [];
  private readonly data: Partial<T> = {};
  private readonly fields = new Set<string>();
  private readonly refinements: ((data: Partial<T>) => ErrorValidation | null)[] = [];

  constructor(body: unknown, private readonly mode: ValidationMode) {
    this.isObject = isPlainObject(body);
    if (isPlainObject(body)) {
      this.body = body;
    } else {
      this.errors.push({ body: 'must be a JSON object' });
    }
  }

  field(name: keyof T & string, { required = false }: Options, check: Check): this {
    this.fields.add(name);
    if (!this.isObject) return this;
    const value = this.body[name];
    if (value === undefined) {
      if (this.mode === 'create' && required) this.errors.push({ [name]: 'is required' });
      return this;
    }
    const error = check(value);
    if (error) {
      this.errors.push({ [name]: error });
    } else {
      this.data[name] = value as T[keyof T & string];
    }
    return this;
  }

  text(
    name: keyof T & string,
    {
      maxLength,
      allowEmpty,
      nullable,
      ...options
    }: Options & { maxLength: number; allowEmpty?: boolean; nullable?: boolean },
  ) {
    return this.field(name, options, (value) =>
      value === null && nullable ? null : checkText(value, maxLength, allowEmpty),
    );
  }

  email(name: keyof T & string, options: Options = {}) {
    return this.field(name, options, (value) =>
      typeof value === 'string' && validator.isLength(value, { max: 254 }) && validator.isEmail(value)
        ? null
        : 'must be a valid email',
    );
  }

  phone(name: keyof T & string, options: Options = {}) {
    return this.field(name, options, (value) =>
      typeof value === 'string' &&
      validator.isNumeric(value, { no_symbols: true }) &&
      validator.isLength(value, { max: 15 })
        ? null
        : 'must contain 1 to 15 digits',
    );
  }

  oneOf(name: keyof T & string, values: readonly string[], options: Options = {}) {
    return this.field(name, options, (value) =>
      typeof value === 'string' && validator.isIn(value, [...values]) ? null : `must be one of: ${values.join(', ')}`,
    );
  }

  id(name: keyof T & string, options: Options = {}) {
    return this.field(name, options, (value) => (isId(value) ? null : 'must be a positive integer id'));
  }

  integer(name: keyof T & string, { min, max = INT_MAX, ...options }: Options & { min: number; max?: number }) {
    return this.field(name, options, (value) =>
      isInteger(value, min, max) ? null : `must be an integer from ${min} to ${max}`,
    );
  }

  // numeric(12, 2): a number with at most two decimal places
  money(name: keyof T & string, { positive = false, ...options }: Options & { positive?: boolean } = {}) {
    return this.field(name, options, (value) =>
      typeof value === 'number' &&
      validator.isFloat(String(value), positive ? { gt: 0, max: MONEY_MAX } : { min: 0, max: MONEY_MAX }) &&
      validator.isDecimal(String(value), { decimal_digits: '0,2' })
        ? null
        : `must be a number ${positive ? '> 0' : '>= 0'} with at most 2 decimal places`,
    );
  }

  date(name: keyof T & string, options: Options = {}) {
    return this.field(name, options, (value) =>
      typeof value === 'string' &&
      validator.isDate(value, { format: 'YYYY-MM-DD', strictMode: true, delimiters: ['-'] })
        ? null
        : 'must be a date in YYYY-MM-DD format',
    );
  }

  dateTime(name: keyof T & string, options: Options = {}) {
    return this.field(name, options, (value) =>
      typeof value === 'string' && validator.isISO8601(value, { strict: true })
        ? null
        : 'must be an ISO 8601 date-time',
    );
  }

  idArray(name: keyof T & string, options: Options = {}) {
    return this.field(name, options, (value) => {
      if (!Array.isArray(value) || !value.every(isId)) return 'must be an array of positive integer ids';
      return new Set(value).size === value.length ? null : 'must not contain duplicates';
    });
  }

  address(name: keyof T & string, options: Options = {}) {
    return this.field(name, options, checkAddress);
  }

  // A rule that involves several fields. It runs only when every single field is valid.
  refine(check: (data: Partial<T>) => ErrorValidation | null) {
    this.refinements.push(check);
    return this;
  }

  validated(): Partial<T> {
    const unknown = Object.keys(this.body)
      .filter((key) => !this.fields.has(key))
      .map((key) => ({ [key]: 'unknown field' }));
    const errors = [...unknown, ...this.errors];

    if (this.mode === 'update' && errors.length === 0 && Object.keys(this.data).length === 0) {
      errors.push({ body: 'no fields to update' });
    }
    for (const check of this.refinements) {
      if (errors.length !== 0) break;
      const error = check(this.data);
      if (error) errors.push(error);
    }

    if (errors.length !== 0) {
      throw new CustomError(400, 'Validation', 'Validation error', null, null, errors);
    }
    return this.data;
  }
}
