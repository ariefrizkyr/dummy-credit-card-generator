'use client';

import { useState } from 'react';
import { generateFromBin, validateBin, MAX_COUNT } from '@/lib/generator';
import { DEFAULT_GROUPING_16 } from '@/lib/format';
import { ResultsList } from './ResultsList';

export function BinGenerator() {
  const [bin, setBin] = useState('');
  const [count, setCount] = useState(1);
  const [pans, setPans] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const validation = bin === '' ? null : validateBin(bin);
  const canGenerate = validation?.ok === true;

  const handleGenerate = () => {
    try {
      setError(null);
      setPans(generateFromBin(bin, count));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to generate.');
      setPans([]);
    }
  };

  return (
    <div>
      <div className="space-y-6">
        <div>
          <label
            htmlFor="bin-input"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted mb-3"
          >
            BIN (6 or 8 digits)
          </label>
          <input
            id="bin-input"
            type="text"
            inputMode="numeric"
            pattern="\d*"
            maxLength={8}
            value={bin}
            onChange={(e) => setBin(e.target.value.replace(/\D/g, ''))}
            placeholder="411111  or  55555555"
            className="w-full sm:w-72 px-4 py-2.5 text-base font-mono tracking-wider rounded-xl border border-hairline bg-white text-ink placeholder:text-muted/60 outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
          {validation && !validation.ok && (
            <p className="mt-2 text-xs font-medium text-red-600">{validation.error}</p>
          )}
        </div>
        <div>
          <label
            htmlFor="bin-count"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted mb-3"
          >
            How many? (1–{MAX_COUNT})
          </label>
          <input
            id="bin-count"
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
          disabled={!canGenerate}
          className="inline-flex items-center justify-center rounded-full bg-ink px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:bg-surface disabled:text-muted"
        >
          Generate
        </button>
        {error && <p className="text-xs font-medium text-red-600">{error}</p>}
      </div>
      <ResultsList pans={pans} grouping={DEFAULT_GROUPING_16} />
    </div>
  );
}
