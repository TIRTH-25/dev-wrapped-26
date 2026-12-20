"use client";

import { forwardRef } from "react";
import {
  Award,
  Brain,
  Briefcase,
  Bug,
  Clock,
  Code2,
  Coffee,
  Cpu,
  GitBranch,
  Rocket,
  Sparkles,
  Star,
  Trophy,
  Video,
  GraduationCap,
  Globe,
  Terminal,
} from "lucide-react";
import { WrapData } from "@/types/wrap";
import { THEMES } from "./ThemePicker";
import { getLanguageOption, getToolOption } from "@/data/stackOptions";

interface WrapCardProps {
  data: WrapData;
}

const PERSONA_TITLES: Record<WrapData["personaType"], string> = {
  developer: "DEVELOPER",
  student: "STUDENT",
  "open-source": "OPEN SOURCE DEV",
};

const TAGLINES: Record<WrapData["personaType"], string> = {
  developer: "Code, Coffee, and Deploys",
  student: "DSA, Late Nights, and Tutorials",
  "open-source": "Commits, PRs, and Releases",
};

function getStatIcon(id: string) {
  switch (id) {
    case "loc":
    case "courses":
      return Code2;
    case "commits":
    case "total":
    case "prs":
      return GitBranch;
    case "coffee":
      return Coffee;
    case "hours":
    case "streak":
      return Clock;
    case "bugs":
      return Bug;
    case "dsa":
    case "problems":
      return Brain;
    case "hackathons":
      return Trophy;
    case "focus":
    case "semester":
    case "cgpa":
      return Award;
    case "projects":
    case "repos":
      return Rocket;
    case "meetings":
      return Video;
    case "stars":
      return Star;
    default:
      return Cpu;
  }
}

const WrapCard = forwardRef<HTMLDivElement, WrapCardProps>(({ data }, ref) => {
  const theme = THEMES[data.theme];
  const accentHex = theme.swatch[1];

  const OrgIcon =
    data.personaType === "student"
      ? GraduationCap
      : data.personaType === "open-source"
        ? Globe
        : Briefcase;

  const bgColorMap: Record<WrapData["theme"], string> = {
    default: "#09090B",
    obsidian: "#050507",
    midnight: "#070B19",
    crimson: "#16070B",
    sunset: "#160A14",
    bloodred: "#0A0000",
    violet: "#120724",
  };

  return (
    <div
      ref={ref}
      style={{
        backgroundColor: bgColorMap[data.theme],
        color: "#FFFFFF",
        backgroundImage: `radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)`,
        backgroundSize: "18px 18px",
      }}
      className="relative w-full max-w-[400px] overflow-hidden rounded-[28px] border border-white/15 px-7 py-7 text-white shadow-2xl"
    >
      {/* Top-Right Accent Glow */}
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full blur-3xl"
        style={{ backgroundColor: `${accentHex}33` }}
      />

      {/* Bottom-Left Subtle Glow */}
      <div
        className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full blur-3xl"
        style={{ backgroundColor: `${accentHex}22` }}
      />

      {/* Optional Custom Background Image + Dark Readability Scrim */}
      {data.customBgUrl && (
        <>
          <img
            src={data.customBgUrl}
            alt="Custom background"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            style={{ opacity: data.bgOpacity }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.45) 45%, rgba(0,0,0,0.82) 100%)",
            }}
          />
        </>
      )}

      <div className="relative z-10 flex flex-col gap-5">
        {/* 1. Header: Avatar + Handle (Left) | Title + WRAP 2026 (Right) */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            {data.avatarUrl ? (
              <img
                src={data.avatarUrl}
                alt={data.name}
                crossOrigin="anonymous"
                className="h-11 w-11 shrink-0 rounded-full object-cover shadow-lg"
                style={{
                  border: `2px solid ${accentHex}`,
                  boxShadow: `0 0 18px ${accentHex}35`,
                }}
              />
            ) : (
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-base font-black text-white"
                style={{
                  border: `2px solid ${accentHex}99`,
                  boxShadow: `0 0 18px ${accentHex}25`,
                }}
              >
                {data.name.charAt(0).toUpperCase() || "T"}
              </div>
            )}

            <div className="min-w-0">
              <p className="truncate text-[17px] font-extrabold leading-tight tracking-tight text-white">
                {data.handle || data.name}
              </p>
              {data.dataSource === "github" && (
                <span
                  className="mt-0.5 inline-block rounded-full px-2 py-0.5 font-mono text-[8px] font-semibold uppercase tracking-wider"
                  style={{
                    backgroundColor: `${accentHex}22`,
                    color: accentHex,
                    border: `1px solid ${accentHex}45`,
                  }}
                >
                  GitHub Verified
                </span>
              )}
            </div>
          </div>

          <div className="shrink-0 text-right">
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/55">
              {PERSONA_TITLES[data.personaType]}
            </p>
            <div className="mt-0.5 flex items-center justify-end gap-1.5">
              <h2 className="text-[22px] font-black leading-none tracking-tight text-white">
                WRAP
              </h2>
              <span
                className="rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold leading-none"
                style={{
                  backgroundColor: `${accentHex}25`,
                  color: accentHex,
                  border: `1px solid ${accentHex}45`,
                }}
              >
                2026
              </span>
            </div>
          </div>
        </div>

        {/* Centered Tagline Separator */}
        <div className="flex items-center gap-3">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-white/15" />
          <p className="max-w-[260px] truncate font-serif text-[11px] italic tracking-wide text-white/65">
            {data.tagline || TAGLINES[data.personaType]}
          </p>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-white/15" />
        </div>

        {/* 2. Clean 2-Column Stat Grid */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-5">
          {data.stats.slice(0, 8).map((stat) => {
            const Icon = getStatIcon(stat.id);
            return (
              <div key={stat.id} className="space-y-1">
                <div className="flex items-center gap-1.5 text-white/55">
                  <Icon
                    className="h-3.5 w-3.5 shrink-0"
                    style={{ color: accentHex }}
                  />
                  <span className="truncate text-[10px] font-semibold uppercase tracking-wider">
                    {stat.label}
                  </span>
                </div>
                <p className="truncate text-[26px] font-black leading-none tracking-tight text-white">
                  {stat.value || "0"}
                </p>
              </div>
            );
          })}
        </div>

        {/* 3. Pinned Note of the Year + Brand Icon Tiles */}
        <div className="grid grid-cols-12 items-center gap-4 pt-1">
          <div className="col-span-6 flex justify-center">
            <div className="relative w-full max-w-[148px] -rotate-2 rounded-sm bg-amber-100 p-2.5 pt-3.5 shadow-2xl">
              {/* Red pushpin */}
              <span className="absolute -top-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-red-500 shadow-md ring-2 ring-red-900/40" />

              <p className="mb-1 font-mono text-[7.5px] font-bold uppercase tracking-widest text-amber-900/60">
                2026 Remark
              </p>

              <p className="line-clamp-4 min-h-[54px] overflow-hidden whitespace-pre-wrap break-words font-serif text-[9.5px] italic leading-snug text-zinc-800">
                {data.polaroidCaption ||
                  "2026 plot twist: \nit worked on my machine. Nobody asked why."}
              </p>

              <p className="mt-1.5 truncate border-t border-amber-900/15 pt-1 text-right font-mono text-[7.5px] text-amber-900/50">
                — {data.handle || "@developer"}
              </p>
            </div>
          </div>

          <div className="col-span-6 space-y-3.5">
            <div>
              <p className="mb-1.5 text-[9px] font-semibold uppercase tracking-widest text-white/55">
                Most Used Apps
              </p>
              <div className="flex flex-wrap gap-2">
                {data.tools.slice(0, 4).map((tool) => {
                  const opt = getToolOption(tool);
                  const Icon = opt.icon;
                  return (
                    <div
                      key={tool}
                      title={tool}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06]"
                    >
                      <Icon className="h-4 w-4" style={{ color: opt.color }} />
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-1.5 text-[9px] font-semibold uppercase tracking-widest text-white/55">
                Most Used Languages
              </p>
              <div className="flex flex-wrap gap-2">
                {data.languages.slice(0, 4).map((lang) => {
                  const opt = getLanguageOption(lang);
                  const Icon = opt.icon;
                  return (
                    <div
                      key={lang}
                      title={lang}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06]"
                    >
                      <Icon className="h-4 w-4" style={{ color: opt.color }} />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 4. Footer: Role & Personality (Row 1) + Centered Watermark (Row 2) */}
        <div className="mt-1 space-y-3 border-t border-white/10 pt-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex min-w-0 items-start gap-2">
              <OrgIcon
                className="mt-0.5 h-3.5 w-3.5 shrink-0"
                style={{ color: accentHex }}
              />
              <div className="min-w-0">
                <p className="truncate text-xs font-bold leading-tight text-white">
                  {data.role || "Developer"}
                </p>
                <p className="truncate text-[10px] text-white/50">
                  at {data.companyOrCollege || "Google / IIT / Indie"}
                </p>
              </div>
            </div>

            <div className="shrink-0 text-right">
              <p className="flex items-center justify-end gap-1 text-[9px] font-semibold uppercase tracking-widest text-white/50">
                <Terminal
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: accentHex }}
                />
                Personality
              </p>
              <p className="mt-0.5 truncate whitespace-nowrap text-xs font-black uppercase tracking-wide text-white">
                {data.persona || "Sharma Ji Ka Dev"}
              </p>
            </div>
          </div>

          {/* watermark */}
          {/* <div className="flex items-center justify-center gap-1.5 border-t border-white/[0.06] pt-2.5 text-white/25">
                <span className="font-mono text-[10px] leading-none">{"</>"}</span>
                    <span className="font-mono text-[9px] tracking-widest">
                        devwrap.2026
                    </span>
            </div> */}
        </div>
      </div>
    </div>
  );
});

WrapCard.displayName = "WrapCard";
export default WrapCard;
