import { GeneratorTabs } from '@/components/GeneratorTabs';
import { FAQ_ITEMS } from '@/lib/faq';
import { SCHEME_ORDER, SCHEME_SPECS } from '@/lib/schemes';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      name: 'Credit Card Generator',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Any (browser-only)',
      browserRequirements: 'Requires JavaScript. Works offline after first load.',
      description:
        'Free credit card generator for developers and QA. Generate Luhn-valid test numbers for Visa, Mastercard, JCB, American Express, UnionPay, Discover, and Diners Club, or from any 6- or 8-digit BIN.',
      url: SITE_URL,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      featureList: [
        'Luhn-valid (mod-10) checksum',
        'Seven card schemes (Visa, Mastercard, JCB, Amex, UnionPay, Discover, Diners Club)',
        'BIN-based generation (6- or 8-digit input)',
        'Batch up to 10 numbers per generation',
        'Copy-to-clipboard per number and bulk copy',
        'No sign-up, no backend, no data storage',
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
  ],
};

function formatPrefixes(
  pools: { start: number; end: number; digits: number }[],
): string {
  return pools
    .map((p) =>
      p.start === p.end
        ? String(p.start).padStart(p.digits, '0')
        : `${p.start}–${p.end}`,
    )
    .join(', ');
}

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <section className="bg-ink text-white">
        <div className="mx-auto w-full max-w-3xl px-6 pt-20 pb-24 sm:pt-28 sm:pb-32">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand">
            Free Developer Tool
          </p>
          <h1 className="mt-4 font-display text-5xl font-normal leading-[1.0] tracking-tight sm:text-6xl">
            Credit Card Generator
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-[1.56] text-white/70">
            Generate Luhn-valid test card numbers for Visa, Mastercard, JCB,
            American Express, UnionPay, Discover, and Diners Club — or from a
            custom BIN. Built for payment engineers and QA. For testing only;
            these are not real cards.
          </p>
        </div>
      </section>

      <section className="flex-1 bg-white">
        <div className="mx-auto w-full max-w-3xl px-6 -mt-12 pb-16">
          <div className="rounded-[24px] border border-hairline bg-white p-6 shadow-[0_1px_2px_rgba(10,11,13,0.04)] sm:p-8">
            <GeneratorTabs />
          </div>
        </div>
      </section>

      <section className="bg-white" aria-labelledby="about-heading">
        <div className="mx-auto w-full max-w-3xl px-6 pb-12">
          <h2
            id="about-heading"
            className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
          >
            Built for payment testing
          </h2>
          <p className="mt-4 text-base leading-[1.6] text-muted">
            Every generated number is structurally valid: correct length,
            correct IIN prefix for the chosen scheme, and a valid Luhn check
            digit. That makes them drop-in replacements for real cards when
            you&apos;re testing client-side validation, card-brand detection from
            BIN, PAN formatting in checkout forms, or anywhere your code needs
            a well-formed card number without the compliance overhead of using
            a real one.
          </p>
          <p className="mt-4 text-base leading-[1.6] text-muted">
            They are <span className="font-semibold text-ink">not</span> real
            cards. They will be declined by any live processor and will not
            work in gateway sandboxes that publish their own fixed test numbers
            (Stripe, Adyen, Braintree, etc.).
          </p>
        </div>
      </section>

      <section
        className="bg-surface/60 border-y border-hairline"
        aria-labelledby="schemes-heading"
      >
        <div className="mx-auto w-full max-w-3xl px-6 py-14">
          <h2
            id="schemes-heading"
            className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
          >
            Supported card schemes
          </h2>
          <p className="mt-3 text-base leading-[1.6] text-muted">
            Seven of the most commonly tested networks. Prefix and length
            follow the ISO/IEC 7812 assignments published by each issuer.
          </p>
          <div className="mt-6 overflow-hidden rounded-2xl border border-hairline bg-white">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-hairline bg-white text-left">
                  <th className="px-4 py-3 font-semibold text-ink">Scheme</th>
                  <th className="px-4 py-3 font-semibold text-ink">
                    IIN prefix
                  </th>
                  <th className="px-4 py-3 font-semibold text-ink">Length</th>
                  <th className="px-4 py-3 font-semibold text-ink">Grouping</th>
                </tr>
              </thead>
              <tbody>
                {SCHEME_ORDER.map((s) => {
                  const spec = SCHEME_SPECS[s];
                  return (
                    <tr
                      key={s}
                      className="border-b border-hairline last:border-b-0"
                    >
                      <td className="px-4 py-3 font-semibold text-ink">
                        {spec.label}
                      </td>
                      <td className="px-4 py-3 font-mono text-ink/80">
                        {formatPrefixes(spec.prefixPools)}
                      </td>
                      <td className="px-4 py-3 text-ink/80">
                        {spec.length} digits
                      </td>
                      <td className="px-4 py-3 font-mono text-ink/80">
                        {spec.grouping.join('-')}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-white" aria-labelledby="faq-heading">
        <div className="mx-auto w-full max-w-3xl px-6 py-14">
          <h2
            id="faq-heading"
            className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
          >
            Frequently asked questions
          </h2>
          <dl className="mt-6 divide-y divide-hairline border-y border-hairline">
            {FAQ_ITEMS.map((item) => (
              <div key={item.question} className="py-5">
                <dt className="text-base font-semibold text-ink">
                  {item.question}
                </dt>
                <dd className="mt-2 text-base leading-[1.6] text-muted">
                  {item.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <footer className="border-t border-hairline bg-white">
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-2 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            Free and open source. Built by{' '}
            <a
              href="https://ariefrizkyr.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ink underline decoration-hairline underline-offset-4 hover:decoration-brand hover:text-brand"
            >
              Arief R Ramadhan
            </a>
            .
          </p>
          <a
            href="https://github.com/ariefrizkyr/dummy-credit-card-generator"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-brand hover:text-link"
          >
            View source on GitHub →
          </a>
        </div>
      </footer>
    </div>
  );
}
