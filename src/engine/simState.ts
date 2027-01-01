import { clamp } from './prng';

export interface SimField<P> {
  key: keyof P;
  /** One-letter code used in the shared link. */
  code: string;
  min: number;
  max: number;
  /** For enumerated parameters: the link stores the option's index. */
  options?: readonly string[];
}

/** `{ minorityPct: 30, seed: 481 }` -> `m30-s481`. */
export function encodeSim<P extends object>(
  fields: readonly SimField<P>[],
  params: P,
): string {
  return fields
    .map(({ key, code, options }) => {
      const value = params[key];
      return `${code}${options ? options.indexOf(String(value)) : Math.round(Number(value))}`;
    })
    .join('-');
}

/** Tolerant inverse: unknown codes are ignored and values are clamped. */
export function decodeSim<P extends object>(
  fields: readonly SimField<P>[],
  source: string | null,
  defaults: P,
): P {
  const next = { ...defaults };
  if (!source) return next;
  for (const match of source.matchAll(/([a-z])(\d{1,6})/g)) {
    const field = fields.find((item) => item.code === match[1]);
    if (!field) continue;
    const value = clamp(Number(match[2]), field.min, field.max);
    (next as Record<keyof P, unknown>)[field.key] = field.options
      ? field.options[value]
      : value;
  }
  return next;
}

export function readSimParam(): string | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get('sim');
}

export function buildSimUrl(sim: string): string {
  const url = new URL(window.location.href);
  url.searchParams.set('sim', sim);
  return url.toString();
}
