# Credit Card Generator

A developer tool for generating **Luhn-valid** test credit card numbers. Useful for populating dev/staging databases, exercising payment form validation, and wiring up checkout flows before real PSP sandbox credentials are available.

> **For testing only.** These numbers satisfy the Luhn checksum and match real network prefix ranges, but they are not issued to any account. They will not authorize against any real payment processor.

## Features

- **Random generator** — pick a card network and generate up to 10 numbers at a time. Supported schemes:
  - Visa (16 digits, prefix `4`)
  - Mastercard (16 digits, prefixes `51–55`, `2221–2720`)
  - JCB (16 digits, prefix `3528–3589`)
  - American Express (15 digits, prefix `34`/`37`)
  - UnionPay (16 digits, prefix `62`)
  - Discover (16 digits, prefixes `6011`, `644–649`, `65`)
  - Diners Club (14 digits, prefixes `30`, `36`, `38`, `39`)
- **BIN generator** — supply a custom 6- or 8-digit BIN and generate numbers that extend it to a full 16-digit card.
- **Luhn-valid output** — every generated number has a correct Luhn check digit.
- **Formatted display** — numbers are rendered with scheme-appropriate grouping (e.g. `4 6 5` for Amex, `4 4 4 4` for Visa).

## Project Structure

```
app/                  Next.js App Router entry
  layout.tsx
  page.tsx            Hero + generator panel
components/
  GeneratorTabs.tsx   Tab switcher (Random / BIN)
  RandomGenerator.tsx Scheme + count form
  BinGenerator.tsx    Custom BIN form
  ResultsList.tsx     Copyable results list
lib/
  luhn.ts             Luhn check-digit computation
  schemes.ts          Card-network specs (length, prefix pools, grouping)
  generator.ts        Pure generation + BIN validation
  format.ts           Display formatting
```

The generation logic in `lib/` is UI-free — the React components are a thin shell around pure functions.

## Tech Stack

- **Next.js 16** with the App Router (see `AGENTS.md` — this is a newer major with breaking changes from older guides)
- **React 19**
- **TypeScript 5**
- **Tailwind CSS v4** via `@tailwindcss/postcss`
- Design system inspired by Coinbase — see `DESIGN.md` for the full spec (colors, type scale, component rules)

## Getting Started

Install dependencies and run the dev server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
```

## How It Works

1. `lib/schemes.ts` defines each network as data — total length, prefix ranges, and display grouping.
2. `lib/generator.ts` picks a prefix from the scheme's pool, fills the body with random digits, and appends a Luhn check digit.
3. `lib/luhn.ts` implements the Luhn algorithm: from the right, double every second digit (subtracting 9 when the result exceeds 9), sum everything, and the check digit is whatever brings the total to a multiple of 10.
4. BIN mode skips prefix selection and uses the supplied BIN directly — the same checksum pass runs at the end.

## Legal & Ethical Use

This tool produces **synthetic** numbers for software testing. Do not use generated numbers to attempt real transactions, to defraud merchants, or to represent them as belonging to any person. If you need numbers that actually authorize in a sandbox, use your payment processor's official test cards (Stripe, Adyen, Braintree, etc. all publish them).
