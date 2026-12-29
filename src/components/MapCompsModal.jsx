import { useEffect, useRef, useState } from 'react';
import {
  X,
  Trophy,
  ArrowLeft,
  Sparkles,
  Shield,
  MapPin,
  TrendingUp,
  Zap,
  Star,
  Settings2,
  ChevronDown,
} from 'lucide-react';
import SmartImage from './SmartImage';
import CompCard from './CompCard';
import { getGearLabelFa, getMapMeta, MAP_TYPES } from '../data/metaData';
import { resolveCompMember } from '../utils/brawlerMatcher';
import { getModeLabelFa, toPersianDigits } from '../utils/localization';
import { attachDialogLightDismissFallback } from '../utils/dialogFallback';

function SoloPickCard({ pick, rank, brawlerIndex }) {
  const [expanded, setExpanded] = useState(false);
  const resolved = resolveCompMember(brawlerIndex, pick);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0D1324] p-3.5 transition-colors hover:border-white/20">
      <div className="flex items-start gap-3">
        <div className="relative shrink-0">
          <div
            className="h-14 w-14 overflow-hidden rounded-xl border-2 bg-[#0A0E1A]"
            style={{ borderColor: resolved.rarityColor }}
          >
            <SmartImage
              src={resolved.imageUrl}
              alt={resolved.brawler}
              loading="eager"
              className="h-full w-full object-cover"
              fallback={
                <div className="flex h-full w-full items-center justify-center text-slate-500">
                  <Shield className="h-5 w-5" />
                </div>
              }
            />
          </div>
          <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#FACC15] text-[10px] font-black text-[#0A0E1A] shadow">
            {toPersianDigits(rank)}
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-black text-white">
                {resolved.brawlerObj?.name || resolved.brawler}
              </h3>
              <span className="text-[11px] font-semibold text-slate-400">
                {resolved.role}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              {pick.winRate && (
                <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/30 bg-emerald-500/15 px-2 py-0.5 text-[11px] font-extrabold text-emerald-300">
                  <TrendingUp className="h-3 w-3" />
                  وین‌ریت {pick.winRate}
                </span>
              )}
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-[11px] font-bold text-[#22D3EE] transition hover:bg-white/10"
              >
                <span>بیلد</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    expanded ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          {pick.tip && (
            <p className="mt-1.5 text-xs leading-5 text-slate-300">{pick.tip}</p>
          )}
        </div>
      </div>

      {expanded && (
        <div className="mt-3 rounded-xl border border-[#22D3EE]/25 bg-[#131A2E] p-3">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#0A0E1A]/75 p-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-400/30 bg-[#131A2E] p-1">
                <SmartImage
                  src={resolved.gadgetObj?.imageUrl}
                  alt={resolved.gadget}
                  loading="eager"
                  className="h-full w-full object-contain"
                  fallback={<Zap className="h-4 w-4 text-emerald-400" />}
                />
              </div>
              <div className="min-w-0">
                <span className="block text-[10px] font-bold text-emerald-400">گجت</span>
                <span className="block truncate text-xs font-extrabold text-white">
                  {resolved.gadgetObj?.name || resolved.gadget}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#0A0E1A]/75 p-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#FACC15]/30 bg-[#131A2E] p-1">
                <SmartImage
                  src={resolved.starPowerObj?.imageUrl}
                  alt={resolved.starPower}
                  loading="eager"
                  className="h-full w-full object-contain"
                  fallback={<Star className="h-4 w-4 text-[#FACC15]" />}
                />
              </div>
              <div className="min-w-0">
                <span className="block text-[10px] font-bold text-[#FACC15]">استار پاور</span>
                <span className="block truncate text-xs font-extrabold text-white">
                  {resolved.starPowerObj?.name || resolved.starPower}
                </span>
              </div>
            </div>
          </div>

          {Array.isArray(resolved.gears) && resolved.gears.length > 0 && (
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-400">
                <Settings2 className="h-3 w-3 text-[#A855F7]" />
                گیرها:
              </span>
              {resolved.gears.map((gear) => (
                <span
                  key={gear}
                  className="rounded-lg border border-[#A855F7]/30 bg-[#A855F7]/12 px-2 py-0.5 text-[11px] font-bold text-purple-200"
                >
                  {getGearLabelFa(gear)}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function MapCompsModal({
  event,
  brawlerIndex,
  onClose,
  onOpenDraftAssistant,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (event) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [event]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    return attachDialogLightDismissFallback(dialog);
  }, []);

  if (!event) {
    return <dialog ref={dialogRef} closedby="any" aria-label="ترکیب‌های برنده مپ" />;
  }

  const map = event?.map || {};
  const mode = map?.gameMode || {};
  const modeColor = mode?.color || '#22D3EE';
  const meta = getMapMeta(map?.name, mode?.name);
  const mapTypeInfo = MAP_TYPES[meta.mapType] || MAP_TYPES.balanced;
  const isSolo = meta.teamSize === 1;
  const isDuo = meta.teamSize === 2;

  const handleGoToDraft = () => {
    dialogRef.current?.close();
    onOpenDraftAssistant?.({
      mapName: map?.name || meta.name,
      modeName: mode?.name || meta.mode,
      imageUrl: map?.imageUrl || '',
      modeImageUrl: mode?.imageUrl || '',
      modeColor,
    });
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      onClose={onClose}
      aria-labelledby="map-comps-title"
      className="w-[min(95vw,44rem)] overflow-visible rounded-3xl"
    >
      <div className="flex max-h-[90dvh] flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#131A2E] shadow-2xl">
        {/* Map Header */}
        <div
          className="relative flex items-center gap-3.5 border-b border-white/10 px-4 py-4 sm:px-5"
          style={{
            borderTop: `3px solid ${modeColor}`,
            background: `linear-gradient(135deg, ${modeColor}1A 0%, rgba(19,26,46,0.97) 65%)`,
          }}
        >
          <div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-[#080C17] p-1">
            <SmartImage
              src={map?.imageUrl}
              alt={map?.name || ''}
              loading="eager"
              className="h-full w-full object-contain"
              fallback={
                <div className="flex h-full w-full items-center justify-center text-slate-500">
                  <MapPin className="h-5 w-5" />
                </div>
              }
            />
          </div>

          <div className="min-w-0 flex-1 pl-9">
            <h1
              id="map-comps-title"
              className="truncate text-lg font-black text-white sm:text-xl"
            >
              {map?.name || 'ترکیب‌های برنده'}
            </h1>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              <span
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#0A0E1A]/80 px-2 py-0.5 text-[11px] font-extrabold"
                style={{ color: modeColor }}
              >
                {getModeLabelFa(mode?.name)}
              </span>
              <span
                className={`inline-flex items-center rounded-lg border px-2 py-0.5 text-[11px] font-bold ${mapTypeInfo.badgeClass}`}
              >
                {mapTypeInfo.label}
              </span>
              {meta.isFallback && (
                <span className="inline-flex items-center gap-1 rounded-lg border border-[#22D3EE]/30 bg-[#22D3EE]/12 px-2 py-0.5 text-[10px] font-bold text-[#22D3EE]">
                  <Sparkles className="h-3 w-3" />
                  پیشنهاد هوشمند بر اساس مود
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="بستن ترکیب‌های برنده"
            autoFocus
            className="absolute top-3.5 left-3.5 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#0A0E1A]/75 text-slate-200 transition hover:bg-white/15 active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content (No Bans in Live Maps — mode-accurate Solo / Duo / 3v3) */}
        <div className="custom-scroll flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
          {isSolo ? (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="flex items-center gap-1.5 text-xs font-black text-white sm:text-sm">
                  <TrendingUp className="h-4 w-4 text-emerald-400" />
                  برترین براولرهای تک‌نفره (بالاترین وین‌ریت در سولو)
                </h2>
                <span className="text-[11px] font-semibold text-slate-400">
                  روی دکمه بیلد بزن تا گجت و استارپاور باز شود
                </span>
              </div>

              <div className="space-y-2.5">
                {(meta.soloPicks || []).map((pick, idx) => (
                  <SoloPickCard
                    key={pick.brawler}
                    pick={pick}
                    rank={idx + 1}
                    brawlerIndex={brawlerIndex}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xs font-black text-white sm:text-sm">
                  {isDuo
                    ? '۳ ترکیب برنده دونفره (دوئو شوداون)'
                    : '۳ ترکیب برنده پیشنهادی'}
                </h2>
                <span className="text-[11px] font-semibold text-slate-400">
                  روی هر براولر بزن تا بیلدش باز شود
                </span>
              </div>

              <div className="space-y-3">
                {(meta.comps || []).map((comp, idx) => (
                  <CompCard
                    key={`${comp.title}-${idx}`}
                    comp={comp}
                    index={idx}
                    brawlerIndex={brawlerIndex}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sticky Footer CTA */}
        <div className="border-t border-white/10 bg-[#0D1324] px-4 py-3.5 sm:px-5">
          <button
            type="button"
            onClick={handleGoToDraft}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-[#FACC15] to-[#f59e0b] px-4 py-3 text-sm font-black text-[#0A0E1A] shadow-lg shadow-[#FACC15]/20 transition-all hover:brightness-105 active:scale-[0.98]"
          >
            <Trophy className="h-4 w-4" />
            <span>
              {isSolo || isDuo
                ? 'ورود به دستیار درفت رنکد'
                : 'ورود به دستیار درفت این مپ'}
            </span>
            <ArrowLeft className="h-4 w-4" />
          </button>
        </div>
      </div>
    </dialog>
  );
}
