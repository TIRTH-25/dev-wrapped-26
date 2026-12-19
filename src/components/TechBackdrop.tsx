'use client';

import { useMemo } from 'react';

export default function TechBackdrop() {
  const cells = useMemo(() => {
    return Array.from({ length: 140 }, (_, i) => {
      const level = (i * 7 + (i % 5) * 3) % 5;
      return { id: i, level };
    });
  }, []);

  const levelClasses = [
    'bg-white/[0.03]',
    'bg-emerald-500/15',
    'bg-emerald-500/30',
    'bg-violet-500/30',
    'bg-sky-400/35',
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Crisp subtle line grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Focused top-right glow behind the interactive card */}
      <div className="absolute -right-24 top-10 h-[440px] w-[440px] rounded-full bg-violet-600/20 blur-[120px]" />
      <div className="absolute left-1/4 top-0 h-[300px] w-[420px] rounded-full bg-emerald-500/10 blur-[120px]" />

      {/* Subtle 2026 Heatmap faded cleanly across the top */}
      <div className="absolute inset-x-0 top-16 flex justify-center opacity-25 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_30%,black_30%,transparent_85%)]">
        <div className="grid grid-cols-[repeat(28,minmax(0,1fr))] gap-1.5">
          {cells.map((cell) => (
            <span
              key={cell.id}
              className={`h-3 w-3 rounded-[3px] ${levelClasses[cell.level]}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}