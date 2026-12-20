'use client';

import { useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import { Download, Loader2, Share2, X } from 'lucide-react';
import { WrapData } from '@/types/wrap';
import WrapCard from './WrapCard';
import { THEMES } from './ThemePicker';

export type ExportFormat = 'story' | 'square' | 'wide';

interface FormatConfig {
  id: ExportFormat;
  label: string;
  ratio: string;
  dims: string;
  width: number;
  height: number;
  hint: string;
  cardScale: number;
  btnLabel: string;
}

const FORMATS: FormatConfig[] = [
  {
    id: 'story',
    label: 'Story',
    ratio: '9:16',
    dims: '1080×1920',
    width: 1080,
    height: 1920,
    hint: 'Best for Instagram & TikTok stories.',
    cardScale: 2.15,
    btnLabel: 'Download Story PNG',
  },
  {
    id: 'square',
    label: 'Square',
    ratio: '1:1',
    dims: '1080×1080',
    width: 1080,
    height: 1080,
    hint: 'Best for Instagram posts & X feeds.',
    cardScale: 1.4,
    btnLabel: 'Download Square PNG',
  },
  {
    id: 'wide',
    label: 'Post',
    ratio: '4:3',
    dims: '1440×1080',
    width: 1440,
    height: 1080,
    hint: 'Best for Instagram posts, LinkedIn & slides.',
    cardScale: 1.45,
    btnLabel: 'Download Post PNG',
  },
];

const THEME_BG: Record<WrapData['theme'], string> = {
  default: '#09090B',
  obsidian: '#050507',
  midnight: '#070B19',
  crimson: '#16070B',
  sunset: '#160A14',
  bloodred: '#0A0000',
  violet: '#120724',
};

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: WrapData;
}

export default function ExportModal({ isOpen, onClose, data }: ExportModalProps) {
  const [format, setFormat] = useState<ExportFormat>('story');
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState('');
  const exportNodeRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const active = FORMATS.find((f) => f.id === format)!;
  const bgHex = THEME_BG[data.theme] ?? '#050507';
  const accentHex = THEMES[data.theme].swatch[1];
  const safeName = (data.handle || 'dev').replace(/[^a-zA-Z0-9_-]/g, '');

  const generateDataUrl = async () => {
    if (!exportNodeRef.current) throw new Error('Export node missing');
    // Brief delay helps web fonts and external avatars settle before capture on Safari/iOS
    await new Promise((r) => setTimeout(r, 80));
    return toPng(exportNodeRef.current, {
      cacheBust: true,
      pixelRatio: 1,
      backgroundColor: bgHex,
      width: active.width,
      height: active.height,
      skipAutoScale: true,
    });
  };

  const handleDownload = async () => {
    setBusy(true);
    setToast('');
    try {
      const dataUrl = await generateDataUrl();
      const link = document.createElement('a');
      link.download = `${safeName}-wrapped-2026-${active.id}.png`;
      link.href = dataUrl;
      link.click();
      setToast('Image downloaded!');
    } catch (err) {
      console.error('Export failed:', err);
      setToast('Failed to export image.');
    } finally {
      setBusy(false);
    }
  };

  const handleShare = async () => {
    setBusy(true);
    setToast('');
    try {
      const dataUrl = await generateDataUrl();
      const blob = await (await fetch(dataUrl)).blob();
      const file = new File([blob], `${safeName}-wrapped-2026-${active.id}.png`, {
        type: 'image/png',
      });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: 'Dev Wrapped 2026',
          text: `My 2026 Year in Code (${active.ratio})`,
        });
      } else if (navigator.clipboard && 'ClipboardItem' in window) {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        setToast('Copied to clipboard — paste into any app!');
      } else {
        await handleDownload();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      {/* Off-screen exact-dimension canvas */}
      <div className="pointer-events-none fixed -left-[9999px] top-0">
        <div
          ref={exportNodeRef}
          style={{
            width: `${active.width}px`,
            height: `${active.height}px`,
            backgroundColor: bgHex,
            backgroundImage:
              'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
          className="flex items-center justify-center"
        >
          <div style={{ transform: `scale(${active.cardScale})` }}>
            <WrapCard data={data} />
          </div>
        </div>
      </div>

      {/* Dark Glassmorphic Modal */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[420px] rounded-3xl border border-white/10 bg-[#0C0E16]/95 p-6 text-white shadow-2xl shadow-black/60 backdrop-blur-xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <p
              className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em]"
              style={{ color: accentHex }}
            >
              Export Wrap
            </p>
            <h3 className="mt-0.5 text-xl font-extrabold tracking-tight text-white">
              Save &amp; Share Image
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Live Framed Preview */}
        <div
          className="mt-5 flex h-[220px] items-center justify-center rounded-2xl border border-white/10 bg-[#06070B] p-3"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        >
          <div
            className="relative flex items-center justify-center overflow-hidden rounded-xl border border-white/15 shadow-2xl transition-all duration-200"
            style={{
              backgroundColor: bgHex,
              aspectRatio: `${active.width} / ${active.height}`,
              maxHeight: '100%',
              maxWidth: '100%',
              height: active.id === 'story' ? '100%' : '82%',
            }}
          >
            <div
              className="pointer-events-none origin-center"
              style={{
                transform:
                  active.id === 'wide' ? 'scale(0.22)' : 'scale(0.24)',
              }}
            >
              <WrapCard data={data} />
            </div>
          </div>
        </div>

        {/* Aspect Ratio Selector: 9:16 | 1:1 | 4:3 */}
        <div className="mt-5 grid grid-cols-3 gap-2.5">
          {FORMATS.map((f) => {
            const isSelected = format === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setFormat(f.id);
                  setToast('');
                }}
                style={
                  isSelected
                    ? {
                        borderColor: accentHex,
                        backgroundColor: `${accentHex}1F`,
                        boxShadow: `0 0 0 1px ${accentHex}40`,
                      }
                    : undefined
                }
                className={`flex flex-col items-center rounded-2xl border px-2 py-2.5 text-center transition ${
                  isSelected
                    ? 'text-white'
                    : 'border-white/10 bg-white/[0.03] text-white/70 hover:border-white/20 hover:bg-white/[0.06]'
                }`}
              >
                <span
                  className="mb-1.5 rounded-[3px] border transition"
                  style={{
                    width: f.id === 'story' ? 10 : f.id === 'square' ? 14 : 18,
                    height: 14,
                    borderColor: isSelected ? accentHex : 'rgba(255,255,255,0.4)',
                    backgroundColor: isSelected ? `${accentHex}CC` : 'transparent',
                  }}
                />
                <span className="text-xs font-bold">{f.label}</span>
                <span
                  className="mt-0.5 font-mono text-[9px]"
                  style={{ color: isSelected ? accentHex : 'rgba(255,255,255,0.4)' }}
                >
                  {f.ratio} · {f.dims}
                </span>
              </button>
            );
          })}
        </div>

        <p className="mt-3 text-center text-xs text-white/50">{active.hint}</p>

        {/* Actions */}
        <div className="mt-5 space-y-2.5">
          <button
            type="button"
            disabled={busy}
            onClick={handleDownload}
            style={{
              backgroundColor: accentHex,
              boxShadow: `0 10px 28px -6px ${accentHex}55`,
            }}
            className="flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-black text-black transition hover:brightness-110 active:scale-[0.99] disabled:opacity-50"
          >
            {busy ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                <Download className="h-4 w-4" />
                {active.btnLabel}
              </>
            )}
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={handleShare}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] py-3 text-sm font-semibold text-white/90 transition hover:border-white/25 hover:bg-white/[0.08] disabled:opacity-50"
          >
            <Share2 className="h-4 w-4" style={{ color: accentHex }} />
            Share or Copy Image
          </button>
        </div>

        {toast && (
          <p
            className="mt-3 text-center font-mono text-xs"
            style={{ color: accentHex }}
          >
            {toast}
          </p>
        )}
      </div>
    </div>
  );
}