"use client";

import { ThemeId } from "@/types/wrap";

export const THEMES: Record<
  ThemeId,
  {
    name: string;
    bg: string;
    border: string;
    accent: string;
    badgeBg: string;
    swatch: [string, string];
  }
> = {
  obsidian: {
    name: "Obsidian",
    bg: "from-[#0B0D14] via-[#111525] to-[#0B0D14]",
    border: "border-lime-400/40",
    accent: "text-lime-400",
    badgeBg: "bg-lime-400/15 text-lime-300 border-lime-400/30",
    swatch: ["#111525", "#A3E635"],
  },
  midnight: {
    name: "Midnight",
    bg: "from-[#070B19] via-[#0F1E3F] to-[#060913]",
    border: "border-sky-500/40",
    accent: "text-sky-400",
    badgeBg: "bg-sky-500/15 text-sky-300 border-sky-500/30",
    swatch: ["#0F1E3F", "#38BDF8"],
  },
  emerald: {
    name: "Crimson",
    bg: "from-[#16070B] via-[#2A0D16] to-[#110508]",
    border: "border-rose-500/40",
    accent: "text-rose-400",
    badgeBg: "bg-rose-500/15 text-rose-300 border-rose-500/30",
    swatch: ["#2A0D16", "#FB7185"],
  },
  sunset: {
    name: "Sunset",
    bg: "from-[#160A14] via-[#2A1020] to-[#12080E]",
    border: "border-orange-400/40",
    accent: "text-orange-300",
    badgeBg: "bg-orange-500/15 text-orange-200 border-orange-400/30",
    swatch: ["#2A1020", "#FB923C"],
  },
};

interface ThemePickerProps {
  value: ThemeId;
  onChange: (theme: ThemeId) => void;
}

export default function ThemePicker({ value, onChange }: ThemePickerProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {(Object.keys(THEMES) as ThemeId[]).map((id) => {
        const theme = THEMES[id];
        const isActive = value === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            className={`flex items-center gap-3 rounded-xl border p-3 text-left transition ${
              isActive
                ? "border-lime-400 bg-lime-400/10"
                : "border-white/10 bg-white/5 hover:border-white/25"
            }`}
          >
            <div className="flex -space-x-1.5">
              <span
                className="h-5 w-5 rounded-full border border-white/20"
                style={{ backgroundColor: theme.swatch[0] }}
              />
              <span
                className="h-5 w-5 rounded-full border border-white/20"
                style={{ backgroundColor: theme.swatch[1] }}
              />
            </div>
            <span className="text-sm font-medium text-white">{theme.name}</span>
          </button>
        );
      })}
    </div>
  );
}
