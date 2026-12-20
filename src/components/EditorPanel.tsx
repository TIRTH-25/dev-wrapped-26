"use client";

import { useState, ChangeEvent } from "react";
import {
  BarChart3,
  Code2,
  Image as ImageIcon,
  LayoutGrid,
  Loader2,
  Palette,
  Search,
  Upload,
  User,
  X,
} from "lucide-react";
import { useWrapStore } from "@/store/useWrapStore";
import { WrapPersona } from "@/types/wrap";
import ThemePicker, { THEMES } from "./ThemePicker";
import StackPicker from "./StackPicker";
import AvatarCropModal from "./AvatarCropModal";
import { LANGUAGE_OPTIONS, TOOL_OPTIONS } from "@/data/stackOptions";

const PERSONA_OPTIONS: { id: WrapPersona; label: string }[] = [
  { id: "developer", label: "Developer" },
  { id: "student", label: "Student" },
  { id: "open-source", label: "Open Source" },
];

const PERSONA_PRESETS = [
  "3AM Debugger",
  "Claude Paglu",
  "Night Owl",
  "Chai & Deploy",
  "Bug Hunter",
  "Works On My PC",
  "DSA Grinder",
  "System Architect",
  "Dark Mode Only",
  "Clean Coder",
  "Terminal Ninja",
  "Open Source Hero",
  "Sharma Ji Ka Dev",
];

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

export default function EditorPanel() {
  const {
    data,
    setPersonaType,
    updateField,
    updateStat,
    toggleLanguage,
    toggleTool,
    applyGitHubData,
  } = useWrapStore();

  const [githubInput, setGithubInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [rawAvatar, setRawAvatar] = useState<string | null>(null);

  // Fetch 2026 GitHub stats from Next.js API route
  const handleFetchGitHub = async () => {
    const username = githubInput.trim().replace(/^@/, "");
    if (!username) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `/api/github?username=${encodeURIComponent(username)}`,
      );
      const json = await res.json();

      if (!res.ok) {
        setError(json.error || "Could not fetch GitHub stats.");
        return;
      }

      applyGitHubData(json);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Convert uploaded image file into base64 Data URL (safe for PNG export)
  const handleImageUpload = (
    e: ChangeEvent<HTMLInputElement>,
    field: "avatarUrl" | "customBgUrl",
  ) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setUploadError("");

    if (!file.type.startsWith("image/")) {
      setUploadError("Please upload a valid image file.");
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      setUploadError("Image must be under 5 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        if (field === "avatarUrl") {
          setRawAvatar(reader.result);
        } else {
          updateField(field, reader.result);
        }
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-4">
      {/* 1. Card Type + GitHub Auto-Fill */}
      <div className="grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 md:grid-cols-2 md:gap-0">
        <div className="space-y-2 md:pr-5">
          <div className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-lime-400/15 text-lime-400">
              <LayoutGrid className="h-3 w-3" />
            </span>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Who Are You?
            </h3>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {PERSONA_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPersonaType(opt.id)}
                aria-pressed={data.personaType === opt.id}
                className={`whitespace-nowrap rounded-xl border py-2 text-[11px] font-semibold transition sm:text-xs ${
                  data.personaType === opt.id
                    ? "border-lime-400 bg-lime-400 text-black"
                    : "border-white/15 bg-black/30 text-white/75 hover:border-white/40 hover:text-white"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2 border-t border-white/10 pt-4 md:border-l md:border-t-0 md:pl-5 md:pt-0">
          <div className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-white/10 text-white">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-3 w-3"
                aria-hidden="true"
              >
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
            </span>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              GitHub Auto-Fill (Optional)
            </h3>
          </div>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/40" />
              <input
                type="text"
                maxLength={39}
                aria-label="GitHub username"
                placeholder="Username (e.g. torvalds)"
                value={githubInput}
                onChange={(e) => setGithubInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleFetchGitHub()}
                className="w-full rounded-xl border border-white/15 bg-black/40 py-2 pl-8 pr-2.5 text-base text-white placeholder:text-white/35 focus:border-lime-400 focus:outline-none sm:text-xs"
              />
            </div>
            <button
              type="button"
              onClick={handleFetchGitHub}
              disabled={loading}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-black transition hover:bg-lime-400 disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                "Fetch"
              )}
            </button>
          </div>
          {error && <p className="text-[11px] text-rose-400">{error}</p>}
        </div>
      </div>

      {/* 2. Your Stats */}
      <section className="space-y-2.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-lime-400/15 text-lime-400">
            <BarChart3 className="h-3 w-3" />
          </span>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
            Your Stats
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {data.stats.map((stat) => (
            <label
              key={stat.id}
              className="block space-y-1 rounded-xl border border-white/10 bg-black/30 px-3 py-2 transition focus-within:border-lime-400"
            >
              <span className="block truncate text-[10px] font-medium uppercase tracking-wide text-white/55">
                {stat.label}
              </span>
              <input
                type="text"
                maxLength={10}
                value={stat.value}
                onChange={(e) => updateStat(stat.id, e.target.value)}
                className="w-full bg-transparent text-base font-bold text-white focus:outline-none sm:text-sm"
              />
            </label>
          ))}
        </div>
      </section>

      {/* 3. Profile Details */}
      <section className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-lime-400/15 text-lime-400">
            <User className="h-3 w-3" />
          </span>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
            Profile Details
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <label className="block space-y-1">
            <span className="block text-[10px] font-medium uppercase tracking-wide text-white/55">
              Handle
            </span>
            <input
              type="text"
              maxLength={24}
              placeholder="e.g. lala.sh"
              value={data.handle}
              onChange={(e) => updateField("handle", e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-1.5 text-base text-white placeholder:text-white/30 focus:border-lime-400 focus:outline-none sm:text-sm"
            />
          </label>

          <label className="block space-y-1">
            <span className="block text-[10px] font-medium uppercase tracking-wide text-white/55">
              Role
            </span>
            <input
              type="text"
              maxLength={26}
              placeholder="e.g. Full-Stack Dev"
              value={data.role}
              onChange={(e) => updateField("role", e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-1.5 text-base text-white placeholder:text-white/30 focus:border-lime-400 focus:outline-none sm:text-sm"
            />
          </label>

          <label className="block space-y-1">
            <span className="block text-[10px] font-medium uppercase tracking-wide text-white/55">
              Personality Badge
            </span>
            <input
              type="text"
              maxLength={20}
              placeholder="e.g. 3AM Debugger"
              value={data.persona}
              onChange={(e) => updateField("persona", e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-1.5 text-base text-white placeholder:text-white/30 focus:border-lime-400 focus:outline-none sm:text-sm"
            />
          </label>

          <label className="block space-y-1">
            <span className="block text-[10px] font-medium uppercase tracking-wide text-white/55">
              Company / College
            </span>
            <input
              type="text"
              maxLength={24}
              placeholder="e.g. Google / IIT / Indie"
              value={data.companyOrCollege}
              onChange={(e) => updateField("companyOrCollege", e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-1.5 text-base text-white placeholder:text-white/30 focus:border-lime-400 focus:outline-none sm:text-sm"
            />
          </label>

          <label className="block space-y-1 sm:col-span-2">
            <div className="flex items-center justify-between">
              <span className="block text-[10px] font-medium uppercase tracking-wide text-white/55">
                Card Tagline
              </span>
              <span
                className={`font-mono text-[10px] ${
                  (data.tagline?.length || 0) >= 28
                    ? "text-lime-400"
                    : "text-white/35"
                }`}
              >
                {data.tagline?.length || 0}/32
              </span>
            </div>
            <input
              type="text"
              maxLength={32}
              placeholder="e.g. Code, Coffee, and Deploys"
              value={data.tagline}
              onChange={(e) => updateField("tagline", e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-1.5 text-base text-white placeholder:text-white/30 focus:border-lime-400 focus:outline-none sm:text-sm"
            />
          </label>
        </div>

        {/* 1-Click Personality Badge Presets */}
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {PERSONA_PRESETS.map((preset) => {
            const isSelected =
              data.persona.toLowerCase() === preset.toLowerCase();
            return (
              <button
                key={preset}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateField("persona", preset)}
                className={`rounded-lg border px-2 py-0.5 text-[10px] font-semibold transition ${
                  isSelected
                    ? "border-lime-400 bg-lime-400/15 text-lime-300"
                    : "border-white/10 bg-black/30 text-white/60 hover:border-white/35 hover:text-white"
                }`}
              >
                {preset}
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. Languages & Tools */}
      <section className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-lime-400/15 text-lime-400">
            <Code2 className="h-3 w-3" />
          </span>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
            Your Tools &amp; Languages
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          <StackPicker
            label="Most Used Apps"
            selected={data.tools}
            options={TOOL_OPTIONS}
            onToggle={toggleTool}
            max={4}
            placeholder="Search Apps..."
          />
          <StackPicker
            label="Most Used Languages"
            selected={data.languages}
            options={LANGUAGE_OPTIONS}
            onToggle={toggleLanguage}
            max={4}
            placeholder="Search Languages..."
          />
        </div>
      </section>

      {/* 5. Theme + Images & Note */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <section className="flex flex-col space-y-3 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <div className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-lime-400/15 text-lime-400">
              <Palette className="h-3 w-3" />
            </span>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Choose Theme
            </h3>
          </div>
          <ThemePicker
            value={data.theme}
            onChange={(theme) => updateField("theme", theme)}
          />
        </section>

        <section className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <div className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-lime-400/15 text-lime-400">
              <ImageIcon className="h-3 w-3" />
            </span>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Images &amp; Note
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-dashed border-white/25 bg-black/30 px-2 py-2.5 text-[11px] font-medium text-white transition hover:border-lime-400 hover:text-lime-300">
              <Upload className="h-3 w-3 shrink-0" />
              Avatar
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleImageUpload(e, "avatarUrl")}
              />
            </label>
            <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-dashed border-white/25 bg-black/30 px-2 py-2.5 text-[11px] font-medium text-white transition hover:border-lime-400 hover:text-lime-300">
              <Upload className="h-3 w-3 shrink-0" />
              BG Img
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleImageUpload(e, "customBgUrl")}
              />
            </label>
          </div>

          {uploadError && (
            <p className="text-[11px] text-rose-400">{uploadError}</p>
          )}

          {/* Note of the Year — Matches Your Site Theme */}
          <label className="flex flex-1 flex-col gap-1.5 rounded-xl border border-white/10 bg-black/30 p-3 transition focus-within:border-lime-400 focus-within:bg-black/45">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-white/60">
                <span className="h-1.5 w-1.5 rounded-full bg-lime-400" />
                Note of the Year
              </span>
              <span
                className={`font-mono text-[10px] ${
                  data.polaroidCaption.length >= 80
                    ? "text-lime-400"
                    : "text-white/35"
                }`}
              >
                {data.polaroidCaption.length}/90
              </span>
            </div>

            <textarea
              value={data.polaroidCaption}
              onChange={(e) => {
                // Allow at most 2 line breaks & collapse multiple blank lines
                const sanitized = e.target.value
                  .replace(/\r\n/g, "\n")
                  .replace(/\n{2,}/g, "\n")
                  .split("\n")
                  .slice(0, 3)
                  .join("\n");
                updateField("polaroidCaption", sanitized);
              }}
              placeholder="Write a short 2026 note..."
              maxLength={90}
              className="min-h-[68px] flex-1 resize-none bg-transparent text-base italic leading-relaxed text-white placeholder:text-xs placeholder:not-italic placeholder:text-white/35 focus:outline-none sm:text-xs"
            />
          </label>

          {data.customBgUrl && (
            <div className="flex items-center gap-2.5 pt-0.5">
              <span className="shrink-0 text-[10px] font-medium uppercase tracking-wide text-white/55">
                BG Opacity
              </span>
              <input
                type="range"
                min="0.05"
                max="0.8"
                step="0.05"
                aria-label="Background opacity"
                value={data.bgOpacity}
                onChange={(e) =>
                  updateField("bgOpacity", parseFloat(e.target.value))
                }
                className="flex-1 accent-lime-400"
              />
              <button
                type="button"
                onClick={() => updateField("customBgUrl", "")}
                className="rounded-lg p-1 text-white/50 transition hover:bg-white/10 hover:text-white"
                title="Remove background"
                aria-label="Remove background"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </section>
      </div>

      {/* Avatar Crop & Resize Modal */}
      <AvatarCropModal
        imageSrc={rawAvatar}
        accentHex={THEMES[data.theme].swatch[1]}
        onClose={() => setRawAvatar(null)}
        onSave={(croppedUrl) => updateField("avatarUrl", croppedUrl)}
      />
    </div>
  );
}
