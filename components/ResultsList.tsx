'use client';

import { useState } from 'react';
import { formatPan } from '@/lib/format';

type Props = {
  pans: string[];
  grouping: number[];
};

export function ResultsList({ pans, grouping }: Props) {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const copy = async (text: string, idx: number | 'all') => {
    try {
      await navigator.clipboard.writeText(text);
      if (idx === 'all') {
        setCopiedAll(true);
        setTimeout(() => setCopiedAll(false), 1500);
      } else {
        setCopiedIdx(idx);
        setTimeout(() => setCopiedIdx(null), 1500);
      }
    } catch {
      // Clipboard access denied — silent fail is fine for a dev utility.
    }
  };

  if (pans.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-dashed border-hairline bg-surface/40 p-8 text-center">
        <p className="text-sm text-muted">
          No numbers yet. Fill the form above and click Generate.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
          {pans.length} generated
        </span>
        <button
          type="button"
          onClick={() => copy(pans.join('\n'), 'all')}
          className="text-xs font-semibold text-brand hover:text-link transition-colors"
        >
          {copiedAll ? 'Copied!' : 'Copy all'}
        </button>
      </div>
      <ul className="space-y-2">
        {pans.map((pan, i) => (
          <li
            key={`${pan}-${i}`}
            className="flex items-center justify-between gap-3 rounded-2xl border border-hairline bg-white px-4 py-3 transition-colors hover:border-brand/30"
          >
            <span className="font-mono text-base tracking-wider text-ink">
              {formatPan(pan, grouping)}
            </span>
            <button
              type="button"
              onClick={() => copy(pan, i)}
              className="shrink-0 rounded-full border border-hairline bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
            >
              {copiedIdx === i ? 'Copied!' : 'Copy'}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
