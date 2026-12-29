import { Clock, Expand, Swords, MapPin } from 'lucide-react';
import SmartImage from './SmartImage';
import { getModeLabelFa } from '../utils/localization';
import { getCountdownParts } from '../utils/time';

export default function MapCard({
  event,
  phase,
  nowMs,
  onOpenLightbox,
  onOpenComps,
}) {
  const map = event?.map || {};
  const mode = map?.gameMode || {};
  const modeColor = mode?.color || '#22D3EE';
  const modeLabelFa = getModeLabelFa(mode?.name);

  const targetTime = phase === 'upcoming' ? event?.startTime : event?.endTime;
  const countdown = getCountdownParts(targetTime, nowMs);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#131A2E] transition-all duration-200 hover:border-white/20 hover:shadow-xl hover:shadow-black/30">
      {/* Mode color accent bar */}
      <div
        className="h-1.5 w-full"
        style={{
          background: `linear-gradient(90deg, ${modeColor}, ${mode?.bgColor || modeColor}88)`,
        }}
      />

      {/* Card header */}
      <div className="flex items-center justify-between gap-2 px-4 pt-3.5 pb-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0A0E1A]/80 p-1.5"
            style={{ boxShadow: `0 0 18px -6px ${modeColor}` }}
          >
            <SmartImage
              src={mode?.imageUrl}
              alt={mode?.name || ''}
              className="h-full w-full object-contain"
              fallback={<MapPin className="h-5 w-5" style={{ color: modeColor }} />}
            />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span
                className="truncate text-xs font-extrabold"
                style={{ color: modeColor }}
              >
                {modeLabelFa}
              </span>
              {mode?.name && (
                <span className="hidden truncate text-[10px] font-medium text-slate-400 sm:inline">
                  ({mode.name})
                </span>
              )}
            </div>
            <h2 className="truncate text-base font-black text-white">
              {map?.name || 'نقشه بدون نام'}
            </h2>
          </div>
        </div>

        {/* Live countdown pill */}
        <div className="flex shrink-0 flex-col items-end rounded-xl border border-white/10 bg-[#0A0E1A]/80 px-2.5 py-1.5">
          <span className="flex items-center gap-1 text-[10px] font-semibold text-slate-400">
            <Clock className="h-3 w-3 text-[#22D3EE]" />
            {phase === 'upcoming' ? 'شروع تا' : 'پایان تا'}
          </span>
          <span className="tabular-nums-ltr text-xs font-extrabold text-[#FACC15]">
            {countdown.formatted}
          </span>
        </div>
      </div>

      {/* Map preview thumbnail */}
      <div className="px-4 py-1">
        <button
          type="button"
          onClick={() => onOpenLightbox(event)}
          aria-label={`بزرگ‌نمایی نقشه ${map?.name || ''}`}
          className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#080C17] transition-transform active:scale-[0.98]"
        >
          <SmartImage
            src={map?.imageUrl}
            alt={`پیش‌نمایش نقشه ${map?.name || ''}`}
            className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
            fallback={
              <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-slate-500">
                <MapPin className="h-7 w-7" />
                <span className="text-xs font-semibold">تصویر نقشه در دسترس نیست</span>
              </div>
            }
          />

          {/* Zoom affordance badge */}
          <span className="pointer-events-none absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#0A0E1A]/85 px-2 py-1 text-[11px] font-bold text-slate-200 backdrop-blur-md">
            <Expand className="h-3 w-3 text-[#22D3EE]" />
            بزرگ‌نمایی
          </span>
        </button>
      </div>

      {/* Phase 2 Active Winning Comps CTA */}
      <div className="mt-auto px-4 pt-3 pb-4">
        <button
          type="button"
          onClick={() => onOpenComps?.(event)}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#A855F7]/40 bg-gradient-to-l from-[#A855F7]/20 to-[#22D3EE]/15 px-3 py-2.5 text-xs font-extrabold text-white transition-all hover:border-[#A855F7]/70 hover:from-[#A855F7]/30 hover:to-[#22D3EE]/25 active:scale-[0.98]"
        >
          <Swords className="h-4 w-4 text-[#FACC15]" />
          <span>ترکیب‌های برنده</span>
        </button>
      </div>
    </article>
  );
}
