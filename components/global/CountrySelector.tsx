'use client';

import { Check, ChevronDown, Search } from 'lucide-react';
import { useMemo, useState } from 'react';

export interface CountryOption {
  code: string;
  name: string;
  flag: string;
  currency: string;
}

export const POPULAR_COUNTRIES: CountryOption[] = [
  { code: 'US', name: 'USA', flag: '🇺🇸', currency: 'USD' },
  { code: 'UK', name: 'UK', flag: '🇬🇧', currency: 'GBP' },
  { code: 'AE', name: 'UAE', flag: '🇦🇪', currency: 'AED' },
  { code: 'CN', name: 'China', flag: '🇨🇳', currency: 'CNY' },
  { code: 'IN', name: 'India', flag: '🇮🇳', currency: 'INR' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪', currency: 'EUR' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺', currency: 'AUD' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦', currency: 'CAD' },
  { code: 'SA', name: 'Saudi Arabia', flag: '🇸🇦', currency: 'SAR' },
  { code: 'TR', name: 'Turkey', flag: '🇹🇷', currency: 'TRY' },
];

const ALL_COUNTRIES: CountryOption[] = [
  ...POPULAR_COUNTRIES,
  { code: 'PK', name: 'Pakistan', flag: '🇵🇰', currency: 'PKR' },
  { code: 'FR', name: 'France', flag: '🇫🇷', currency: 'EUR' },
  { code: 'IT', name: 'Italy', flag: '🇮🇹', currency: 'EUR' },
  { code: 'ES', name: 'Spain', flag: '🇪🇸', currency: 'EUR' },
  { code: 'NL', name: 'Netherlands', flag: '🇳🇱', currency: 'EUR' },
  { code: 'JP', name: 'Japan', flag: '🇯🇵', currency: 'JPY' },
  { code: 'KR', name: 'South Korea', flag: '🇰🇷', currency: 'KRW' },
  { code: 'SG', name: 'Singapore', flag: '🇸🇬', currency: 'SGD' },
  { code: 'MY', name: 'Malaysia', flag: '🇲🇾', currency: 'MYR' },
  { code: 'ID', name: 'Indonesia', flag: '🇮🇩', currency: 'IDR' },
  { code: 'BD', name: 'Bangladesh', flag: '🇧🇩', currency: 'BDT' },
  { code: 'EG', name: 'Egypt', flag: '🇪🇬', currency: 'EGP' },
  { code: 'ZA', name: 'South Africa', flag: '🇿🇦', currency: 'ZAR' },
  { code: 'BR', name: 'Brazil', flag: '🇧🇷', currency: 'BRL' },
  { code: 'MX', name: 'Mexico', flag: '🇲🇽', currency: 'MXN' },
];

export function CountrySelector({
  selected,
  onChange,
  multi = true,
}: {
  selected: string[];
  onChange: (codes: string[]) => void;
  multi?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return ALL_COUNTRIES;
    return ALL_COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(s) ||
        c.code.toLowerCase().includes(s) ||
        c.currency.toLowerCase().includes(s)
    );
  }, [q]);

  function toggle(code: string) {
    if (!multi) {
      onChange([code]);
      setOpen(false);
      return;
    }
    if (selected.includes(code)) {
      onChange(selected.filter((c) => c !== code));
    } else {
      onChange([...selected, code]);
    }
  }

  const selectedObjs = selected
    .map((c) => ALL_COUNTRIES.find((x) => x.code === c))
    .filter(Boolean) as CountryOption[];

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full max-w-xl items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-white transition hover:border-[#6C63FF]/40"
      >
        <span className="flex flex-wrap items-center gap-1">
          {selectedObjs.length ? (
            selectedObjs.map((c) => (
              <span key={c.code} className="text-lg" title={c.name}>
                {c.flag}
              </span>
            ))
          ) : (
            <span className="text-[var(--text-secondary)]">Select countries</span>
          )}
        </span>
        <ChevronDown className="h-4 w-4 shrink-0 opacity-60" />
      </button>

      {selectedObjs.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {selectedObjs.map((c) => (
            <button
              key={c.code}
              type="button"
              onClick={() => toggle(c.code)}
              className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white"
            >
              {c.flag} {c.name}
              <span className="text-[var(--text-secondary)]">×</span>
            </button>
          ))}
        </div>
      )}

      {open && (
        <div className="absolute z-50 mt-2 max-h-96 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0f0f16] shadow-2xl shadow-[#6C63FF]/20">
          <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
            <Search className="h-4 w-4 text-[var(--text-secondary)]" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search country or currency…"
              className="w-full bg-transparent py-2 text-sm text-white outline-none"
            />
          </div>
          <div className="max-h-72 overflow-y-auto p-2">
            <p className="px-2 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
              Popular
            </p>
            <ul className="space-y-1">
              {POPULAR_COUNTRIES.map((c) => (
                <li key={c.code}>
                  <button
                    type="button"
                    onClick={() => toggle(c.code)}
                    className="flex w-full items-center justify-between rounded-lg px-2 py-2 text-left text-sm hover:bg-white/5"
                  >
                    <span>
                      {c.flag} {c.name}{' '}
                      <span className="text-[var(--text-secondary)]">
                        ({c.currency})
                      </span>
                    </span>
                    {selected.includes(c.code) && (
                      <Check className="h-4 w-4 text-[#00F5A0]" />
                    )}
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-2 px-2 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
              All
            </p>
            <ul className="space-y-1">
              {filtered.map((c) => (
                <li key={`all-${c.code}`}>
                  <button
                    type="button"
                    onClick={() => toggle(c.code)}
                    className="flex w-full items-center justify-between rounded-lg px-2 py-2 text-left text-sm hover:bg-white/5"
                  >
                    <span>
                      {c.flag} {c.name}{' '}
                      <span className="text-[var(--text-secondary)]">
                        ({c.currency})
                      </span>
                    </span>
                    {selected.includes(c.code) && (
                      <Check className="h-4 w-4 text-[#00F5A0]" />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
