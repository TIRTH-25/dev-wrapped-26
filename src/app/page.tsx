"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Download,
  GitBranch,
  Globe,
  GraduationCap,
  Palette,
  Terminal,
  Zap,
} from "lucide-react";
import TechBackdrop from "@/components/TechBackdrop";
import WrapCard from "@/components/WrapCard";
import { THEMES } from "@/components/ThemePicker";
import { useWrapStore } from "@/store/useWrapStore";
import { WrapData, WrapPersona } from "@/types/wrap";

const BRAND_ACCENT = "#A3E635"; // Consistent page accent (Acid Lime)

const COMMIT_LOGS = [
  "feat: shipped portfolio v2.0",
  "fix: resolved hydration mismatch",
  "perf: reduced bundle size by 38%",
  "chore: hit 100-day coding streak",
  "feat: integrated GitHub GraphQL API",
  "refactor: clean Zustand state store",
  "feat: added 3x retina PNG export",
];

const HERO_CARDS: WrapData[] = [
  {
    personaType: "developer",
    dataSource: "github",
    name: "Tirth Patel",
    handle: "Dev.TIRTH",
    role: "Full-Stack Developer",
    companyOrCollege: "MSU Baroda",
    persona: "Sharma Ji Ka Dev",
    theme: "obsidian",
    avatarUrl: "",
    polaroidUrl: "",
    customBgUrl: "",
    bgOpacity: 0.25,
    polaroidCaption:
      "2026 plot twist: it worked on my machine. Nobody asked why.",
    stats: [
      { id: "loc", label: "Lines of Code", value: "30k+" },
      { id: "commits", label: "Commits", value: "480+" },
      { id: "bugs", label: "Bugs Fixed", value: "143" },
      { id: "projects", label: "Projects Shipped", value: "12+" },
      { id: "hours", label: "Hours Coded", value: "1,200+" },
      { id: "coffee", label: "Coffees Consumed", value: "500+" },
    ],
    tools: ["vscode", "git", "postman"],
    languages: ["typescript", "python", "javascript"],
  },
  {
    personaType: "student",
    dataSource: "manual",
    name: "Aarav Mehta",
    handle: "aarav.dev",
    role: "CS Undergrad",
    companyOrCollege: "IIT Bombay",
    persona: "DSA Grinder",
    theme: "midnight",
    avatarUrl: "",
    polaroidUrl: "",
    customBgUrl: "",
    bgOpacity: 0.25,
    polaroidCaption:
      "Started 2026 in tutorial hell. Ended it still Googling how to center a div.",
    stats: [
      { id: "dsa", label: "DSA Solved", value: "340+" },
      { id: "hackathons", label: "Hackathons", value: "6" },
      { id: "courses", label: "Courses Done", value: "9" },
      { id: "streak", label: "Longest Streak", value: "64d" },
      { id: "projects", label: "Projects Built", value: "8" },
      { id: "nights", label: "Late Nights", value: "120+" },
    ],
    tools: ["vscode", "git", "notion"],
    languages: ["cpp", "python", "javascript"],
  },
  {
    personaType: "open-source",
    dataSource: "github",
    name: "Maya Verma",
    handle: "maya-oss",
    role: "OSS Maintainer",
    companyOrCollege: "GitHub",
    persona: "Bug Hunter",
    theme: "emerald",
    avatarUrl: "",
    polaroidUrl: "",
    customBgUrl: "",
    bgOpacity: 0.25,
    polaroidCaption:
      "Opened 100 PRs, reviewed 50, and still got roasted by a maintainer bot.",
    stats: [
      { id: "prs", label: "PRs Merged", value: "94" },
      { id: "stars", label: "Stars Earned", value: "1.4k" },
      { id: "repos", label: "Repos", value: "28" },
      { id: "commits", label: "Commits", value: "890+" },
      { id: "streak", label: "Streak", value: "112d" },
      { id: "hours", label: "Hours Coded", value: "950+" },
    ],
    tools: ["vscode", "git", "docker"],
    languages: ["typescript", "rust", "go"],
  },
  {
    personaType: "developer",
    dataSource: "manual",
    name: "Rhea Kapoor",
    handle: "dev.rhea",
    role: "Frontend Engineer",
    companyOrCollege: "Indie",
    persona: "3AM Debugger",
    theme: "sunset",
    avatarUrl: "",
    polaroidUrl: "",
    customBgUrl: "",
    bgOpacity: 0.25,
    polaroidCaption:
      "Pushed to prod on a Friday, prayed once, and somehow survived 2026.",
    stats: [
      { id: "loc", label: "Lines of Code", value: "42k+" },
      { id: "commits", label: "Commits", value: "610+" },
      { id: "bugs", label: "Bugs Fixed", value: "198" },
      { id: "projects", label: "Projects Shipped", value: "16+" },
      { id: "hours", label: "Hours Coded", value: "1,450+" },
      { id: "coffee", label: "Coffees Consumed", value: "620+" },
    ],
    tools: ["vscode", "figma", "git"],
    languages: ["typescript", "javascript", "css"],
  },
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
    id: "developer",
    title: "Developer Wrapped",
    tag: "Manual + GitHub",
    description:
      "Highlight lines shipped, commits, bugs squashed, projects launched, and your daily coding stack.",
    icon: Code2,
    accent: "text-violet-400",
    tagBg: "bg-violet-500/10 text-violet-300 border-violet-500/20",
    border: "hover:border-violet-500/50",
    glow: "from-violet-500/15 via-transparent to-transparent",
  },
  {
    id: "student",
    title: "Student Wrapped",
    tag: "College & DSA",
    description:
      "Celebrate courses finished, DSA problems solved, hackathons joined, and projects built in 2026.",
    icon: GraduationCap,
    accent: "text-sky-400",
    tagBg: "bg-sky-500/10 text-sky-300 border-sky-500/20",
    border: "hover:border-sky-500/50",
    glow: "from-sky-500/15 via-transparent to-transparent",
  },
  {
    id: "open-source",
    title: "Open Source Wrapped",
    tag: "Auto-Sync GitHub",
    description:
      "Pull real 2026 GitHub contributions, PRs, longest streaks, stars earned, and top languages.",
    icon: GitBranch,
    accent: "text-emerald-400",
    tagBg: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
    border: "hover:border-emerald-500/50",
    glow: "from-emerald-500/15 via-transparent to-transparent",
  },
];

const FEATURES = [
  {
    icon: Zap,
    title: "Hybrid Input",
    text: "Auto-fill straight from GitHub GraphQL or type every stat manually—and edit anything anytime.",
  },
  {
    icon: Palette,
    title: "Curated Dark Themes",
    text: "Switch instantly between Obsidian, Midnight, Emerald, and Sunset or upload a custom background.",
  },
  {
    icon: Download,
    title: "3× Retina PNG Export",
    text: "Download razor-sharp cards built with html-to-image, ready for LinkedIn, X, or Instagram Stories.",
  },
];

export default function HomePage() {
  const router = useRouter();
  const { setPersonaType } = useWrapStore();
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_CARDS.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeCardGlow = THEMES[HERO_CARDS[activeIdx].theme].swatch[1];

  const handleSelectPersona = (persona: WrapPersona) => {
    setPersonaType(persona);
    router.push("/wrap");
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#06070B] text-white">
      <TechBackdrop />

      {/* Navbar */}
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#06070B]/75 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="group flex select-none items-center gap-3"
            aria-label="Dev Wrapped 2026 Home"
          >
            <div
              className="relative flex h-9 w-9 items-center justify-center rounded-xl border transition-all duration-300 group-hover:-rotate-6 group-hover:scale-105"
              style={{
                borderColor: `${BRAND_ACCENT}55`,
                backgroundColor: `${BRAND_ACCENT}14`,
                boxShadow: `0 0 20px -6px ${BRAND_ACCENT}55`,
              }}
            >
              <span
                className="pointer-events-none absolute inset-0 rounded-xl opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-50"
                style={{ backgroundColor: BRAND_ACCENT }}
              />
              <Terminal
                className="relative h-4 w-4 transition-transform duration-300 group-hover:scale-110"
                style={{ color: BRAND_ACCENT }}
              />
            </div>

            <div className="flex flex-col leading-none">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-extrabold tracking-tight text-white sm:text-base">
                  Dev
                  <span className="font-semibold text-white/70">Wrapped</span>
                </span>
                <span
                  className="rounded-md px-1.5 py-0.5 font-mono text-[9px] font-black tracking-wider text-black transition-transform duration-300 group-hover:translate-x-0.5 group-hover:scale-105"
                  style={{ backgroundColor: BRAND_ACCENT }}
                >
                  26
                </span>
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-5">
            <a
              href="https://github.com/TIRTH-25/dev-wrapped-26"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
            >
              {/* GitHub Mark */}
              <svg
                className="h-3.5 w-3.5 fill-current text-white/65 transition group-hover:text-white"
                viewBox="0 0 24 24"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>

              <span>Star on GitHub</span>

              {/* Only the Star is Gold */}
              <svg
                className="h-3.5 w-3.5 text-amber-400 transition-transform duration-200 group-hover:rotate-12 group-hover:scale-125 group-hover:fill-amber-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </a>
          </div>
        </div>
      </header>

      {/* Split Hero Section */}
      <section className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 pb-10 pt-10 lg:grid-cols-12 lg:pb-12 lg:pt-12">
        {/* Left: Copy + CTA */}
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[11px] font-medium text-white/80">
            <span
              className="h-1.5 w-1.5 animate-pulse rounded-full"
              style={{ backgroundColor: BRAND_ACCENT }}
            />
            2026_YEAR_IN_CODE.SH
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Your 2026 Code,
            <br />
            <span className="bg-gradient-to-r from-[#A3E635] via-lime-200 to-emerald-400 bg-clip-text text-transparent">
              Wrapped in Seconds
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/60 sm:text-base">
            Turn your 2026 commits, streaks, projects, and top languages into a
            shareable developer card. Pull real stats from GitHub or customize
            every metric manually.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/wrap"
              style={{
                backgroundColor: BRAND_ACCENT,
                boxShadow: `0 12px 30px -8px ${BRAND_ACCENT}55`,
              }}
              className="inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-black text-black transition hover:-translate-y-0.5 hover:brightness-110"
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

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/60">
            {[
              "No login required",
              "Free & open source",
              "Instant PNG export",
            ].map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-lime-400/80" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Animated 4-Card Real WrapCard Stack */}
        <div
          className="flex flex-col items-center lg:col-span-6"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative flex h-[540px] w-full max-w-[390px] items-center justify-center">
            {/* Soft Ambient Glow Behind Active Card */}
            <div
              className="pointer-events-none absolute h-72 w-72 rounded-full opacity-25 blur-[90px] transition-colors duration-700"
              style={{ backgroundColor: activeCardGlow }}
            />

            {HERO_CARDS.map((card, i) => {
              const offset =
                (i - activeIdx + HERO_CARDS.length) % HERO_CARDS.length;

              const stackClass =
                offset === 0
                  ? "z-40 translate-x-0 translate-y-0 rotate-0 scale-100 opacity-100 drop-shadow-[0_25px_50px_rgba(0,0,0,0.65)]"
                  : offset === 1
                    ? "z-30 translate-x-12 translate-y-3 rotate-[7deg] scale-[0.88] opacity-60 hover:opacity-85 hover:translate-x-14 cursor-pointer"
                    : offset === 2
                      ? "z-20 -translate-x-12 translate-y-3 -rotate-[7deg] scale-[0.88] opacity-50 hover:opacity-75 hover:-translate-x-14 cursor-pointer"
                      : "z-10 translate-x-0 translate-y-6 rotate-0 scale-[0.78] opacity-20 hover:opacity-45 cursor-pointer";

              return (
                <div
                  key={card.handle}
                  onClick={() => setActiveIdx(i)}
                  className={`absolute transition-all duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${stackClass}`}
                >
                  <div
                    className={`pointer-events-none origin-center scale-[0.9] sm:scale-95 ${
                      offset === 0
                        ? "animate-[float_4s_ease-in-out_infinite]"
                        : ""
                    }`}
                  >
                    <WrapCard data={card} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Clean Theme Switcher Dots (Card Stack Only) */}
          <div className="mt-2 flex items-center gap-2.5 rounded-full border border-white/10 bg-[#0C0E16]/90 px-3.5 py-1.5 backdrop-blur-md">
            {HERO_CARDS.map((card, i) => (
              <button
                key={card.handle}
                type="button"
                onClick={() => setActiveIdx(i)}
                title={`${THEMES[card.theme].name} — ${card.handle}`}
                className={`h-3.5 w-3.5 rounded-full border transition-all duration-300 ${
                  activeIdx === i
                    ? "scale-125 border-white ring-2 ring-white/25"
                    : "border-white/20 opacity-55 hover:opacity-100"
                }`}
                style={{ backgroundColor: THEMES[card.theme].swatch[1] }}
              />
            ))}
            <span className="ml-1 border-l border-white/10 pl-2.5 font-mono text-[10px] text-white/45">
              {isPaused ? "Paused" : "Auto-cycling"}
            </span>
          </div>
        </div>
      </section>

      {/* Clean Non-Overlapping Commit Log Marquee Band */}
      <div className="relative z-10 overflow-hidden border-y border-white/[0.06] bg-white/[0.015] py-3">
        <div className="flex w-max animate-[marquee_30s_linear_infinite] gap-6 font-mono text-xs text-white/55">
          {[...COMMIT_LOGS, ...COMMIT_LOGS].map((log, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-2 whitespace-nowrap"
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: BRAND_ACCENT }}
              />
              {log}
            </span>
          ))}
        </div>
      </div>

      {/* Persona Mode Selector */}
      <section
        id="modes"
        className="relative z-10 mx-auto max-w-6xl px-6 py-14"
      >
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
                <Icon
                  className="mb-3 h-5 w-5"
                  style={{ color: BRAND_ACCENT }}
                />
                <h3 className="text-sm font-bold text-white">{feat.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/55">
                  {feat.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/[0.07] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-6 text-center text-xs text-white/40">
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/TIRTH-25"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-white/45 transition hover:text-white"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>

            <a
              href="https://linkedin.com/in/tirth25"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-white/45 transition hover:text-white"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>

            <a
              href="https://tirth-25.github.io/portfolio/"
              target="_blank"
              rel="noreferrer"
              aria-label="Portfolio"
              className="text-white/45 transition hover:text-white"
            >
              <Globe className="h-4 w-4" />
            </a>
          </div>

          <p>
            Dev Wrapped 2026 • Made for developers • Built by{" "}
            <a
              href="https://github.com/TIRTH-25"
              target="_blank"
              rel="noreferrer"
              className="text-white/60 transition hover:text-white"
            >
              @TIRTH-25
            </a>
          </p>
        </div>
      </footer>
    </main>
  );
}
