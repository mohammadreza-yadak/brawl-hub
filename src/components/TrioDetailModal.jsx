import { useEffect, useRef } from 'react';
import { X, Shield, EyeOff, Users, BookOpen, ArrowUpLeft } from 'lucide-react';
import SmartImage from './SmartImage';
import { findBrawler } from '../utils/brawlerMatcher';
import { attachDialogLightDismissFallback } from '../utils/dialogFallback';

export default function TrioDetailModal({
  trio,
  brawlerIndex,
  onSelectBrawler,
  onClose,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (trio) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [trio]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    return attachDialogLightDismissFallback(dialog);
  }, []);

  if (!trio) {
    return <dialog ref={dialogRef} closedby="any" aria-label="جزئیات سه‌گانه استار پارک" />;
  }

  const accent = trio.color || '#FACC15';

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      onClose={onClose}
      aria-labelledby="trio-modal-title"
      className="w-[min(95vw,40rem)] overflow-visible rounded-3xl"
    >
      <div className="flex max-h-[88dvh] flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#131A2E] shadow-2xl">
        {/* Header */}
        <div
          className="relative flex items-center gap-3.5 border-b border-white/10 px-4 py-4 sm:px-5"
          style={{
            borderTop: `3px solid ${accent}`,
            background: `linear-gradient(135deg, ${accent}22 0%, rgba(19,26,46,0.97) 68%)`,
          }}
        >
          <div
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-[#0A0E1A]/90 text-2xl shadow-lg"
            style={{ boxShadow: `0 0 24px -8px ${accent}` }}
          >
            <span aria-hidden="true">{trio.icon}</span>
          </div>

          <div className="min-w-0 flex-1 pl-9">
            <h1
              id="trio-modal-title"
              className="truncate text-lg font-black text-white sm:text-xl"
            >
              {trio.areaFa}
            </h1>
            <p className="text-xs font-bold tracking-wide" style={{ color: accent }}>
              {trio.areaEn} • آرشیو استار پارک
            </p>
          </div>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="بستن جزئیات سه‌گانه"
            autoFocus
            className="absolute top-3.5 left-3.5 flex h-9 w-9 select-none items-center justify-center rounded-xl border border-white/10 bg-[#0A0E1A]/75 text-slate-200 transition hover:bg-white/15 active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="custom-scroll flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
          {/* Members (clickable to open Phase 3 Pro Brawler Profile) */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-1.5 text-xs font-black text-white sm:text-sm">
                <Users className="h-4 w-4 text-[#22D3EE]" />
                اعضای منطقه
              </h2>
              <span className="text-[10px] font-semibold text-slate-400">
                برای باز کردن پروفایل روی هر براولر بزن
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {(trio.members || []).map((memberName) => {
                const b = findBrawler(brawlerIndex, memberName);
                return (
                  <button
                    key={memberName}
                    type="button"
                    disabled={!b || !onSelectBrawler}
                    onClick={() => {
                      if (b && onSelectBrawler) {
                        dialogRef.current?.close();
                        onSelectBrawler(b);
                      }
                    }}
                    className="group flex select-none items-center gap-2.5 rounded-2xl border border-white/10 bg-[#0A0E1A]/80 p-2 text-right transition hover:border-[#22D3EE]/50 hover:bg-[#10182D] active:scale-[0.98] disabled:cursor-default"
                  >
                    <div
                      className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border-2 bg-[#131A2E]"
                      style={{ borderColor: b?.rarity?.color || accent }}
                    >
                      <SmartImage
                        src={b?.imageUrl}
                        alt={memberName}
                        loading="eager"
                        className="h-full w-full object-cover"
                        fallback={
                          <div className="flex h-full w-full items-center justify-center text-slate-500">
                            <Shield className="h-4 w-4" />
                          </div>
                        }
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="block truncate text-xs font-black text-white">
                        {b?.name || memberName}
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-[#22D3EE]">
                        پروفایل
                        <ArrowUpLeft className="h-2.5 w-2.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Area Lore */}
          <div className="rounded-2xl border border-white/10 bg-[#0A0E1A]/65 p-3.5">
            <h2 className="flex items-center gap-1.5 text-xs font-black text-slate-200">
              <BookOpen className="h-4 w-4 text-[#FACC15]" />
              داستان منطقه
            </h2>
            <p className="mt-2 text-xs leading-6 text-slate-300 sm:text-sm">
              {trio.lore}
            </p>
          </div>

          {/* Member Dynamics */}
          <div className="rounded-2xl border border-white/10 bg-[#0A0E1A]/65 p-3.5">
            <h2 className="flex items-center gap-1.5 text-xs font-black text-slate-200">
              <Users className="h-4 w-4 text-[#22D3EE]" />
              روابط و پویایی اعضا
            </h2>
            <p className="mt-2 text-xs leading-6 text-slate-300 sm:text-sm">
              {trio.dynamics}
            </p>
          </div>

          {/* Highlighted Secret Note */}
          {trio.secretNote && (
            <div className="rounded-2xl border border-[#FACC15]/40 bg-gradient-to-l from-[#FACC15]/12 via-[#1A1525] to-[#0D1324] p-3.5">
              <h2 className="flex items-center gap-1.5 text-xs font-black text-[#FACC15]">
                <EyeOff className="h-4 w-4" />
                راز پنهان پرونده
              </h2>
              <p className="mt-1.5 text-xs leading-6 text-amber-100/95">
                {trio.secretNote}
              </p>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
