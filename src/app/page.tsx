'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowRight,
  Code2,
  Download,
  GitBranch,
  GraduationCap,
  Palette,
  Sparkles,
  Zap,
} from 'lucide-react';
import TechBackdrop from '@/components/TechBackdrop';
import { THEMES } from '@/components/ThemePicker';
import { useWrapStore } from '@/store/useWrapStore';
import { ThemeId, WrapPersona } from '@/types/wrap';

const COMMIT_LOGS = [
  'feat: shipped portfolio v2.0',
  'fix: resolved hydration mismatch',
  'perf: reduced bundle size by 38%',
  'chore: hit 100-day coding streak',
  'feat: integrated GitHub GraphQL API',
  'refactor: clean Zustand state store',
  'feat: added 3x retina PNG export',
];

const PERSONA_CARDS: {
  id: WrapPersona;
  title: string;
  tag: string;
  description: string;
  icon: typeof Code2;
  accent: string;
  tagBg: string;
  border: string;
  glow: string;
}[] = [
  {
    id: 'developer',
    title: 'Developer Wrapped',
    tag: 'Manual + GitHub',
    description:
      'Highlight lines shipped, commits, bugs squashed, projects launched, and your daily coding stack.',
    icon: Code2,
    accent: 'text-violet-400',
    tagBg: 'bg-violet-500/10 text-violet-300 border-violet-500/20',
    border: 'hover:border-violet-500/50',
    glow: 'from-violet-500/15 via-transparent to-transparent',
  },
  {
    id: 'student',
    title: 'Student Wrapped',
    tag: 'College & DSA',
    description:
      'Celebrate courses finished, DSA problems solved, hackathons joined, and projects built in 2026.',
    icon: GraduationCap,
    accent: 'text-sky-400',
    tagBg: 'bg-sky-500/10 text-sky-300 border-sky-500/20',
    border: 'hover:border-sky-500/50',
    glow: 'from-sky-500/15 via-transparent to-transparent',
  },
  {
    id: 'open-source',
    title: 'Open Source Wrapped',
    tag: 'Auto-Sync GitHub',
    description:
      'Pull real 2026 GitHub contributions, PRs, longest streaks, stars earned, and top languages.',
    icon: GitBranch,
    accent: 'text-emerald-400',
    tagBg: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
    border: 'hover:border-emerald-500/50',
    glow: 'from-emerald-500/15 via-transparent to-transparent',
  },
];

const FEATURES = [
  {
    icon: Zap,
    title: 'Hybrid Input',
    text: 'Auto-fill straight from GitHub GraphQL or type every stat manually—and edit anything anytime.',
  },
  {
    icon: Palette,
    title: 'Curated Dark Themes',
    text: 'Switch instantly between Obsidian, Midnight, Emerald, and Sunset or upload a custom background.',
  },
  {
    icon: Download,
    title: '3× Retina PNG Export',
    text: 'Download razor-sharp cards built with html-to-image, ready for LinkedIn, X, or Instagram Stories.',
  },
];

export default function HomePage() {
  const router = useRouter();
  const { setPersonaType } = useWrapStore();
  const [previewTheme, setPreviewTheme] = useState<ThemeId>('obsidian');
  const activeTheme = THEMES[previewTheme];

  const handleSelectPersona = (persona: WrapPersona) => {
    setPersonaType(persona);
    router.push('/wrap');
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#06070B] text-white">
      <TechBackdrop />

      {/* Navbar */}
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#06070B]/75 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10">
              <Sparkles className="h-4 w-4 text-violet-400" />
            </div>
            <span className="text-sm font-bold tracking-tight sm:text-base">
              Dev Wrapped <span className="text-violet-400">2026</span>
            </span>
          </div>
          <Link
            href="/wrap"
            className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-violet-600/20 transition hover:bg-violet-500"
          >
            Open Editor
          </Link>
        </div>
      </header>

      {/* Split Hero Section */}
      <section className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 pb-14 pt-12 lg:grid-cols-12 lg:pt-16">
        {/* Left: Copy + CTA */}
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            2026_YEAR_IN_CODE.SH
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl">
            Celebrate Your Code,
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-sky-400 to-emerald-400 bg-clip-text text-transparent">
              One Wrap at a Time
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/60 sm:text-base">
            Turn your 2026 commits, streaks, projects, and top languages into a
            shareable developer card. Pull real stats from GitHub or customize
            every metric manually—no login required.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/wrap"
              className="inline-flex items-center gap-2 rounded-2xl bg-violet-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-600/25 transition hover:-translate-y-0.5 hover:bg-violet-500"
            >
              Create Your Wrap
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#modes"
              className="rounded-2xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white/85 transition hover:border-white/25 hover:bg-white/[0.08]"
            >
              Explore Modes
            </a>
          </div>
        </div>

        {/* Right: Interactive Live Card Preview */}
        <div className="flex flex-col items-center lg:col-span-5 lg:items-end">
          <div
            className={`w-full max-w-[350px] rounded-3xl border ${activeTheme.border} bg-gradient-to-br ${activeTheme.bg} p-5 shadow-2xl transition-all duration-300`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className={`text-[10px] font-bold tracking-[0.2em] ${activeTheme.accent}`}>
                  DEVELOPER WRAPPED
                </p>
                <p className="mt-0.5 text-3xl font-extrabold">2026</p>
              </div>
              <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${activeTheme.badgeBg}`}>
                Night Owl
              </span>
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-sm font-bold">
                D
              </div>
              <div>
                <p className="text-sm font-bold">Alex Rivera</p>
                <p className="text-[11px] text-white/55">@alexdev • Full-Stack</p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {[
                ['1,840', 'Contributions'],
                ['64d', 'Longest Streak'],
                ['42', 'Pull Requests'],
                ['318', 'Total Stars'],
              ].map(([val, lbl]) => (
                <div
                  key={lbl}
                  className="rounded-xl border border-white/10 bg-black/30 p-3"
                >
                  <p className="text-lg font-extrabold">{val}</p>
                  <p className="text-[10px] text-white/50">{lbl}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {['TypeScript', 'Python', 'React'].map((lang) => (
                <span
                  key={lang}
                  className={`rounded-lg border px-2 py-0.5 text-[10px] font-medium ${activeTheme.badgeBg}`}
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>

          {/* Interactive Theme Switcher under Preview Card */}
          <div className="mt-3 flex items-center gap-2 rounded-full border border-white/10 bg-[#0C0E16]/90 px-3 py-1.5">
            <span className="mr-1 font-mono text-[10px] text-white/45">
              Theme:
            </span>
            {(Object.keys(THEMES) as ThemeId[]).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setPreviewTheme(id)}
                title={THEMES[id].name}
                className={`h-4 w-4 rounded-full border transition ${
                  previewTheme === id
                    ? 'scale-125 border-white ring-2 ring-white/20'
                    : 'border-white/20 opacity-60 hover:opacity-100'
                }`}
                style={{ backgroundColor: THEMES[id].swatch[1] }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Clean Non-Overlapping Commit Log Marquee Band */}
      <div className="relative z-10 overflow-hidden border-y border-white/[0.06] bg-white/[0.015] py-3">
        <div className="flex w-max animate-[marquee_30s_linear_infinite] gap-6 font-mono text-xs text-white/55">
          {[...COMMIT_LOGS, ...COMMIT_LOGS].map((log, idx) => (
            <span key={idx} className="inline-flex items-center gap-2 whitespace-nowrap">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {log}
            </span>
          ))}
        </div>
      </div>

      {/* Persona Mode Selector */}
      <section id="modes" className="relative z-10 mx-auto max-w-6xl px-6 py-14">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Choose Your Wrapped Experience
          </h2>
          <p className="mt-1.5 text-sm text-white/50">
            Any mode works with both manual entry and GitHub auto-fill.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {PERSONA_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => handleSelectPersona(card.id)}
                className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0C0E16]/90 p-6 text-left transition duration-200 hover:-translate-y-1 ${card.border}`}
              >
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${card.glow} opacity-0 transition group-hover:opacity-100`}
                />
                <div className="relative z-10 flex h-full flex-col">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="inline-flex rounded-2xl border border-white/10 bg-black/50 p-3">
                      <Icon className={`h-5 w-5 ${card.accent}`} />
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${card.tagBg}`}
                    >
                      {card.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{card.title}</h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-white/60">
                    {card.description}
                  </p>
                  <span
                    className={`mt-5 inline-flex items-center gap-1.5 text-xs font-semibold ${card.accent}`}
                  >
                    Create Now
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 pb-14">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 transition hover:border-white/15"
              >
                <Icon className="mb-3 h-5 w-5 text-violet-400" />
                <h3 className="text-sm font-bold text-white">{feat.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/55">
                  {feat.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/[0.07] py-7 text-center text-xs text-white/40">
        Built with Next.js, Tailwind CSS, Zustand, html-to-image & GitHub GraphQL API • 2026
      </footer>
    </main>
  );
}