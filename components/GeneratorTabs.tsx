'use client';

import { useState } from 'react';
import { RandomGenerator } from './RandomGenerator';
import { BinGenerator } from './BinGenerator';

type Tab = 'random' | 'bin';

const TABS: Array<{ id: Tab; label: string }> = [
  { id: 'random', label: 'Random' },
  { id: 'bin', label: 'From BIN' },
];

export function GeneratorTabs() {
  const [tab, setTab] = useState<Tab>('random');

  return (
    <div>
      <div className="flex gap-6 border-b border-hairline mb-8">
        {TABS.map(({ id, label }) => {
          const active = tab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`relative pb-3 text-sm font-semibold tracking-[0.01em] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm ${
                active ? 'text-ink' : 'text-muted hover:text-ink'
              }`}
            >
              {label}
              <span
                className={`absolute left-0 right-0 -bottom-px h-[2px] transition-colors ${
                  active ? 'bg-brand' : 'bg-transparent'
                }`}
              />
            </button>
          );
        })}
      </div>
      <div className={tab === 'random' ? '' : 'hidden'}>
        <RandomGenerator />
      </div>
      <div className={tab === 'bin' ? '' : 'hidden'}>
        <BinGenerator />
      </div>
    </div>
  );
}
