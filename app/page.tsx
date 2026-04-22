import { GeneratorTabs } from '@/components/GeneratorTabs';

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-white">
      <section className="bg-ink text-white">
        <div className="mx-auto w-full max-w-3xl px-6 pt-20 pb-24 sm:pt-28 sm:pb-32">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand">
            Developer Tool
          </p>
          <h1
            className="mt-4 font-display text-5xl font-normal leading-[1.0] tracking-tight sm:text-6xl"
          >
            Credit Card Generator
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-[1.56] text-white/70">
            Generate Luhn-valid test card numbers for Visa, Mastercard, JCB,
            American Express, UnionPay, Discover, and Diners Club — or from a
            custom BIN. For testing only; these are not real cards.
          </p>
        </div>
      </section>
      <section className="flex-1 bg-white">
        <div className="mx-auto w-full max-w-3xl px-6 -mt-12 pb-24">
          <div className="rounded-[24px] border border-hairline bg-white p-6 shadow-[0_1px_2px_rgba(10,11,13,0.04)] sm:p-8">
            <GeneratorTabs />
          </div>
        </div>
      </section>
    </div>
  );
}
