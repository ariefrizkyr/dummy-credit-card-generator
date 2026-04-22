'use client';

import { useState } from 'react';
import { generateRandom, MAX_COUNT } from '@/lib/generator';
import { SCHEME_ORDER, SCHEME_SPECS, type Scheme } from '@/lib/schemes';
import { ResultsList } from './ResultsList';

type Result = { pans: string[]; grouping: number[] };

export function RandomGenerator() {
  const [scheme, setScheme] = useState<Scheme>('visa');
  const [count, setCount] = useState(1);
  const [result, setResult] = useState<Result>({ pans: [], grouping: [4, 4, 4, 4] });

  const handleGenerate = () => {
    const spec = SCHEME_SPECS[scheme];
    setResult({ pans: generateRandom(scheme, count), grouping: spec.grouping });
  };

  return (
    <div>
      <div className="space-y-6">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted mb-3">
            Card scheme
          </label>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {SCHEME_ORDER.map((s) => {
              const active = scheme === s;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => setScheme(s)}
                  className={`px-4 py-2.5 text-sm font-semibold rounded-full border transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
                    active
                      ? 'border-brand bg-brand/5 text-brand'
                      : 'border-hairline bg-surface text-ink hover:border-brand/40'
                  }`}
                >
                  {SCHEME_SPECS[s].label}
                </button>
              );
            })}
          </div>
        </div>
        <div>
          <label
            htmlFor="random-count"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted mb-3"
          >
            How many? (1–{MAX_COUNT})
          </label>
          <input
            id="random-count"
            type="number"
            min={1}
            max={MAX_COUNT}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="w-28 px-4 py-2.5 text-sm font-semibold rounded-xl border border-hairline bg-white text-ink outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
        </div>
        <button
          type="button"
          onClick={handleGenerate}
          className="inline-flex items-center justify-center rounded-full bg-ink px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-2"
        >
          Generate
        </button>
      </div>
      <ResultsList pans={result.pans} grouping={result.grouping} />
    </div>
  );
}
