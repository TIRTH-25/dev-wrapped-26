'use client';

import { useEffect, useRef, useState } from 'react';
import { Plus, Search, X } from 'lucide-react';
import type { StackOption } from '@/data/stackOptions';

interface StackPickerProps {
  label: string;
  selected: string[];
  options: StackOption[];
  onToggle: (name: string) => void;
  max?: number;
  placeholder?: string;
}

export default function StackPicker({
  label,
  selected,
  options,
  onToggle,
  max = 8,
  placeholder = 'Search...',
}: StackPickerProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filtered = options.filter(
    (opt) =>
      !selected.includes(opt.name) &&
      opt.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div ref={wrapperRef} className="space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-white/55">
          {label}
        </span>
        <span className="font-mono text-[10px] text-white/35">
          {selected.length}/{max}
        </span>
      </div>

      {/* Selected Icon Tiles + "+" Button */}
      <div className="flex flex-wrap items-center gap-2.5">
        {selected.map((name) => {
          const opt = options.find(
            (o) => o.name.toLowerCase() === name.toLowerCase()
          );
          const Icon = opt?.icon;
          return (
            <button
              key={name}
              type="button"
              onClick={() => onToggle(name)}
              title={`Remove ${name}`}
              className="group relative flex h-16 w-16 flex-col items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-black/40 p-2 transition hover:border-rose-500/40 hover:bg-rose-500/10"
            >
              <span className="absolute right-1 top-1 hidden rounded-full bg-rose-500 p-0.5 text-white group-hover:block">
                <X className="h-2.5 w-2.5" />
              </span>
              {Icon && (
                <Icon
                  className="h-6 w-6"
                  style={{ color: opt?.color || '#fff' }}
                />
              )}
              <span className="w-full truncate text-center text-[10px] font-medium text-white/75">
                {name}
              </span>
            </button>
          );
        })}

        {selected.length < max && (
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setOpen((prev) => !prev);
                setQuery('');
              }}
              className={`flex h-16 w-16 items-center justify-center rounded-xl border border-dashed transition ${
                open
                  ? 'border-violet-500 bg-violet-500/15 text-violet-300'
                  : 'border-white/20 bg-white/[0.03] text-white/60 hover:border-violet-400 hover:text-white'
              }`}
              aria-label={`Add ${label}`}
            >
              <Plus className="h-5 w-5" />
            </button>

            {/* Searchable Dropdown anchored directly below "+" */}
            {open && (
              <div className="absolute left-0 top-full z-40 mt-2 w-64 overflow-hidden rounded-2xl border border-white/15 bg-[#0C0E16] shadow-2xl shadow-black/70">
                <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2.5">
                  <Search className="h-3.5 w-3.5 shrink-0 text-white/40" />
                  <input
                    type="text"
                    autoFocus
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={placeholder}
                    className="w-full bg-transparent text-xs text-white placeholder:text-white/35 focus:outline-none"
                  />
                </div>

                <div className="max-h-52 overflow-y-auto p-1.5">
                  {filtered.length === 0 ? (
                    <p className="px-3 py-3 text-center text-xs text-white/40">
                      No matches found
                    </p>
                  ) : (
                    filtered.map((opt) => {
                      const Icon = opt.icon;
                      return (
                        <button
                          key={opt.name}
                          type="button"
                          onClick={() => {
                            onToggle(opt.name);
                            setOpen(false);
                            setQuery('');
                          }}
                          className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition hover:bg-white/10"
                        >
                          <Icon
                            className="h-4 w-4 shrink-0"
                            style={{ color: opt.color }}
                          />
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-white">
                              {opt.name}
                            </p>
                            <p className="text-[10px] text-white/40">
                              {opt.category === 'App' ? 'App' : 'Language'}
                            </p>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}