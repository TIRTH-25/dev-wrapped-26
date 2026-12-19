"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { useWrapStore } from "@/store/useWrapStore";
import EditorPanel from "@/components/EditorPanel";
import WrapCard from "@/components/WrapCard";
import ExportModal from "@/components/ExportModal";
import { THEMES } from "@/components/ThemePicker";

export default function WrapPage() {
  const { data } = useWrapStore();
  const [modalOpen, setModalOpen] = useState(false);
  const accentHex = THEMES[data.theme].swatch[1];

  return (
    <main className="min-h-screen bg-[#07080D] px-4 py-8 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        {/* Top Nav */}
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-white/60 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <span className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 text-xs font-semibold text-white">
            Dev Wrapped <span className="font-mono text-lime-400">2026</span>
          </span>
        </div>

        {/* Split-Screen Layout */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <EditorPanel />
          </div>

          <div className="flex flex-col items-center gap-4 lg:sticky lg:top-8 lg:col-span-5">
            <div className="flex w-full max-w-[400px] items-center justify-between px-1">
              <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
                <span
                  className="h-1.5 w-1.5 animate-pulse rounded-full"
                  style={{ backgroundColor: accentHex }}
                />
                Live Preview
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-white/30">
                Updates as you type
              </span>
            </div>

            <WrapCard data={data} />

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="flex w-full max-w-[400px] items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-black text-black shadow-lg shadow-white/10 transition hover:bg-zinc-200 active:scale-[0.99] disabled:opacity-50"
            >
              <Download className="h-4 w-4" />
              Save &amp; Share Image
            </button>
          </div>
        </div>
      </div>

      {/* 9:16 / 1:1 / 4:3 Export Modal */}
      <ExportModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        data={data}
      />
    </main>
  );
}