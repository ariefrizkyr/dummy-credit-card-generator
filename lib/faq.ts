export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is a Luhn-valid credit card number?',
    answer:
      'The Luhn algorithm is a mod-10 checksum that every major card network uses to catch typos in a card number. A Luhn-valid number passes this checksum but says nothing about whether the underlying account actually exists. Every number this tool produces is Luhn-valid.',
  },
  {
    question: 'Are these real credit cards? Can they be charged?',
    answer:
      'No. The numbers are structurally correct — right length, right IIN prefix for each scheme, valid Luhn check digit — but the accounts they describe are not issued by any bank. They cannot be charged and will be declined by any real payment processor.',
  },
  {
    question: 'Will these work in the Stripe, Adyen, or Braintree sandbox?',
    answer:
      "Usually no. Sandbox gateways publish their own fixed test numbers (Stripe's 4242 4242 4242 4242, for example) and only those produce successful authorizations. Use this generator to exercise your own validation, formatting, and BIN-detection logic — not to hit a sandbox gateway.",
  },
  {
    question: "What's the difference between random mode and BIN mode?",
    answer:
      'Random mode picks a prefix valid for the scheme you select and fills the rest. BIN mode takes a specific 6- or 8-digit BIN (Bank Identification Number) and generates numbers that start with that exact prefix — useful when you want to test how your code handles a particular issuer or co-branded card range.',
  },
  {
    question: 'Which card schemes are supported?',
    answer:
      'Visa (prefix 4, 16 digits), Mastercard (51–55 or 2221–2720, 16 digits), JCB (3528–3589, 16 digits), American Express (34 or 37, 15 digits), UnionPay (62, 16 digits), Discover (6011, 644–649, 65; 16 digits), and Diners Club International (30, 36, 38, 39; 14 digits).',
  },
  {
    question: 'Is anything stored or sent to a server?',
    answer:
      'No. The tool is frontend-only — there is no backend, no database, no analytics on the numbers you generate. Everything runs in your browser and the page works offline after it has loaded.',
  },
  {
    question: 'Can I use this to test card-brand detection?',
    answer:
      "Yes — that's a common use case. Generate a batch per scheme in Random mode (or per BIN in BIN mode) and feed the numbers into the code that infers brand from prefix. Because the numbers are Luhn-valid, they also exercise any downstream checksum validation in the same call.",
  },
];
