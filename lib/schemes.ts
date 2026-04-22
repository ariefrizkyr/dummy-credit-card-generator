export type Scheme =
  | 'visa'
  | 'mastercard'
  | 'jcb'
  | 'amex'
  | 'unionpay'
  | 'discover'
  | 'diners';

export type PrefixPool = {
  start: number;
  end: number;
  digits: number;
};

export type SchemeSpec = {
  label: string;
  length: number;
  prefixPools: PrefixPool[];
  grouping: number[];
};

export const SCHEME_SPECS: Record<Scheme, SchemeSpec> = {
  visa: {
    label: 'Visa',
    length: 16,
    prefixPools: [{ start: 4, end: 4, digits: 1 }],
    grouping: [4, 4, 4, 4],
  },
  mastercard: {
    label: 'Mastercard',
    length: 16,
    prefixPools: [
      { start: 51, end: 55, digits: 2 },
      { start: 2221, end: 2720, digits: 4 },
    ],
    grouping: [4, 4, 4, 4],
  },
  jcb: {
    label: 'JCB',
    length: 16,
    prefixPools: [{ start: 3528, end: 3589, digits: 4 }],
    grouping: [4, 4, 4, 4],
  },
  amex: {
    label: 'American Express',
    length: 15,
    prefixPools: [
      { start: 34, end: 34, digits: 2 },
      { start: 37, end: 37, digits: 2 },
    ],
    grouping: [4, 6, 5],
  },
  unionpay: {
    label: 'UnionPay',
    length: 16,
    prefixPools: [{ start: 62, end: 62, digits: 2 }],
    grouping: [4, 4, 4, 4],
  },
  discover: {
    label: 'Discover',
    length: 16,
    prefixPools: [
      { start: 6011, end: 6011, digits: 4 },
      { start: 644, end: 649, digits: 3 },
      { start: 65, end: 65, digits: 2 },
    ],
    grouping: [4, 4, 4, 4],
  },
  diners: {
    label: 'Diners Club',
    length: 14,
    prefixPools: [
      { start: 30, end: 30, digits: 2 },
      { start: 36, end: 36, digits: 2 },
      { start: 38, end: 38, digits: 2 },
      { start: 39, end: 39, digits: 2 },
    ],
    grouping: [4, 6, 4],
  },
};

export const SCHEME_ORDER: Scheme[] = [
  'visa',
  'mastercard',
  'jcb',
  'amex',
  'unionpay',
  'discover',
  'diners',
];
