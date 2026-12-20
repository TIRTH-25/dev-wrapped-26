"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Download, Eye } from "lucide-react";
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
    <main className="min-h-screen overflow-x-hidden bg-[#07080D] px-4 pb-20 pt-5 text-white sm:px-6 sm:py-8 lg:px-10 lg:pb-8">
      <div className="mx-auto max-w-6xl">
        {/* Top Nav */}
        <div className="mb-6 flex items-center justify-between gap-2 sm:mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs text-white/60 transition hover:text-white sm:gap-2 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span>Back to Home</span>
          </Link>
          <span className="whitespace-nowrap rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] font-semibold text-white sm:px-3.5 sm:text-xs">
            Dev Wrapped <span className="font-mono text-lime-400">2026</span>
          </span>
        </div>

        {/* Split-Screen Layout */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Editor Panel */}
          <div className="lg:col-span-7">
            <EditorPanel />
          </div>

          {/* Live Preview + Export */}
          <div
            id="preview"
            className="scroll-mt-6 flex flex-col items-center gap-3 sm:gap-4 lg:sticky lg:top-8 lg:col-span-5"
          >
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

            {/* Scale preview wrapper only on very narrow phones so WrapCard never clips */}
            <div className="flex w-full justify-center overflow-hidden sm:overflow-visible">
              <div className="origin-top scale-[0.86] sm:scale-100">
                <WrapCard data={data} />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="mt-1 flex w-full max-w-[400px] items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-black text-black shadow-lg shadow-white/10 transition hover:bg-zinc-200 active:scale-[0.99] disabled:opacity-50 sm:mt-0"
            >
              <Download className="h-4 w-4" />
              Save &amp; Share Image
            </button>
          </div>
        </div>
      </div>

      {/* Floating Quick-Jump Button (Mobile & Tablet Only) */}
      <a
        href="#preview"
        className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-1.5 rounded-full bg-lime-400 px-4 py-2.5 text-xs font-black text-black shadow-xl shadow-black/40 transition active:scale-95 lg:hidden"
      >
        <Eye className="h-3.5 w-3.5" />
        Preview Card
      </a>

      {/* 9:16 / 1:1 / 4:3 Export Modal */}
      <ExportModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        data={data}
      />
    </main>
  );
}