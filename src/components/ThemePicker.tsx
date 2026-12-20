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
  default: {
    name: "Default",
    bg: "from-[#09090B]/90 via-[#09090B]/80 to-[#09090B]/95",
    border: "border-white/20",
    accent: "text-white",
    badgeBg: "bg-white/10 text-white/90 border-white/20",
    swatch: ["#09090B", "#FFFFFF"],
  },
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
  crimson: {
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
  bloodred: {
    name: "Blood Red",
    bg: "from-[#000000] via-[#2B0000] to-[#0A0000]",
    border: "border-[#FF0000]/40",
    accent: "text-[#FF3333]",
    badgeBg: "bg-[#830000]/30 text-[#FF6666] border-[#BC0202]/50",
    swatch: ["#000000", "#FF0000"],
  },
  violet: {
    name: "Violet",
    bg: "from-[#120724] via-[#2E1065] to-[#0B0416]",
    border: "border-fuchsia-500/40",
    accent: "text-purple-400",
    badgeBg: "bg-purple-500/20 text-purple-200 border-purple-400/40",
    swatch: ["#2E1065", "#C084FC"],
  },
};

interface ThemePickerProps {
  value: ThemeId;
  onChange: (theme: ThemeId) => void;
}

export default function ThemePicker({ value, onChange }: ThemePickerProps) {
  return (
    <div className="grid grid-cols-2 gap-2.5">
      {(Object.keys(THEMES) as ThemeId[]).map((id) => {
        const theme = THEMES[id];
        const isActive = value === id;
        const isDefault = id === "default";

        return (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            aria-pressed={isActive}
            className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition ${
              isDefault ? "col-span-2" : ""
            } ${
              isActive
                ? "border-lime-400 bg-lime-400/10"
                : "border-white/10 bg-white/5 hover:border-white/25"
            }`}
          >
            <div className="flex shrink-0 -space-x-1.5">
              <span
                className="h-4 w-4 rounded-full border border-white/20"
                style={{ backgroundColor: theme.swatch[0] }}
              />
              <span
                className="h-4 w-4 rounded-full border border-white/20"
                style={{ backgroundColor: theme.swatch[1] }}
              />
            </div>
            <span className="truncate text-xs font-semibold text-white">
              {theme.name}
            </span>
            {isDefault && (
              <span className="ml-auto text-[10px] text-white/40">
                Best for Custom BG
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}