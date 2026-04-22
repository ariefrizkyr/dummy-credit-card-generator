import { computeLuhnCheckDigit } from './luhn';
import { SCHEME_SPECS, type Scheme, type SchemeSpec } from './schemes';

export const MAX_COUNT = 10;

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickPrefix(spec: SchemeSpec): string {
  const pool = spec.prefixPools[randomInt(0, spec.prefixPools.length - 1)];
  const n = randomInt(pool.start, pool.end);
  return n.toString().padStart(pool.digits, '0');
}

function fillAndChecksum(prefix: string, totalLength: number): string {
  const bodyLength = totalLength - prefix.length - 1;
  let body = '';
  for (let i = 0; i < bodyLength; i++) {
    body += randomInt(0, 9).toString();
  }
  const withoutCheck = prefix + body;
  return withoutCheck + computeLuhnCheckDigit(withoutCheck);
}

function clampCount(count: number): number {
  if (!Number.isFinite(count)) return 1;
  return Math.max(1, Math.min(MAX_COUNT, Math.floor(count)));
}

export function generateRandom(scheme: Scheme, count: number): string[] {
  const spec = SCHEME_SPECS[scheme];
  const n = clampCount(count);
  return Array.from({ length: n }, () => fillAndChecksum(pickPrefix(spec), spec.length));
}

export function validateBin(bin: string): { ok: true } | { ok: false; error: string } {
  if (!/^\d+$/.test(bin)) return { ok: false, error: 'BIN must contain digits only.' };
  if (bin.length !== 6 && bin.length !== 8) return { ok: false, error: 'BIN must be 6 or 8 digits.' };
  return { ok: true };
}

export function generateFromBin(bin: string, count: number, totalLength = 16): string[] {
  const check = validateBin(bin);
  if (!check.ok) throw new Error(check.error);
  const n = clampCount(count);
  return Array.from({ length: n }, () => fillAndChecksum(bin, totalLength));
}
