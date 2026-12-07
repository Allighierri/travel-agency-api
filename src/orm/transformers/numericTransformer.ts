import { ValueTransformer } from 'typeorm';

// pg returns NUMERIC as a string to avoid precision loss; prices here fit into a JS number.
export const numericTransformer: ValueTransformer = {
  to: (value?: number | null) => value,
  from: (value?: string | null) => (value === null || value === undefined ? value : Number(value)),
};
