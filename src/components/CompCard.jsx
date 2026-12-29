import { useState } from 'react';
import { Shield, Zap, Star, Settings2, ChevronDown, Sparkles } from 'lucide-react';
import SmartImage from './SmartImage';
import { resolveCompMember } from '../utils/brawlerMatcher';
import { getGearLabelFa } from '../data/metaData';
import { toPersianDigits } from '../utils/localization';

export default function CompCard({ comp, index, brawlerIndex }) {
  const [selectedIdx, setSelectedIdx] = useState(null);

  const members = (comp?.members || []).map((m) =>
    resolveCompMember(brawlerIndex, m)
  );
  const activeMember = selectedIdx !== null ? members[selectedIdx] : null;

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0D1324] p-3.5 transition-colors hover:border-white/15">
      {/* Comp Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#FACC15]/15 px-2 py-0.5 text-[11px] font-black text-[#FACC15]">
            <Sparkles className="h-3 w-3" />
            ترکیب {toPersianDigits(index + 1)}
          </span>
          <h3 className="truncate text-sm font-extrabold text-white">
            {comp?.title}
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setSelectedIdx((prev) => (prev === null ? 0 : null))}
          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-[11px] font-bold text-[#22D3EE] transition hover:bg-white/10 active:scale-95"
        >
          <span>{selectedIdx === null ? 'بیلدها' : 'بستن'}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform ${
              selectedIdx !== null ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      {/* Strategy Tip */}
      {comp?.tip && (
        <p className="mt-2 text-xs leading-5 text-slate-300">{comp.tip}</p>
      )}

      {/* Brawler Tiles (2 for Duo, 3 for 3v3) */}
      <div
        className={`mt-3 grid gap-2 ${
          members.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
        }`}
      >
        {members.map((m, idx) => {
          const isSelected = selectedIdx === idx;
          return (
            <button
              key={`${m.brawler}-${idx}`}
              type="button"
              onClick={() => setSelectedIdx((prev) => (prev === idx ? null : idx))}
              className={`group flex flex-col items-center rounded-xl border p-2 text-center transition-all active:scale-[0.97] ${
                isSelected
                  ? 'border-[#22D3EE]/70 bg-[#22D3EE]/12 shadow-md shadow-[#22D3EE]/10'
                  : 'border-white/10 bg-[#131A2E] hover:border-white/25'
              }`}
            >
              <div
                className="h-12 w-12 overflow-hidden rounded-xl border-2 bg-[#0A0E1A] sm:h-14 sm:w-14"
                style={{ borderColor: m.rarityColor }}
              >
                <SmartImage
                  src={m.imageUrl}
                  alt={m.brawler}
                  className="h-full w-full object-cover"
                  fallback={
                    <div className="flex h-full w-full items-center justify-center text-slate-500">
                      <Shield className="h-5 w-5" />
                    </div>
                  }
                />
              </div>
              <span className="mt-1.5 w-full truncate text-xs font-black text-white">
                {m.brawlerObj?.name || m.brawler}
              </span>
              <span className="mt-0.5 line-clamp-1 text-[10px] font-semibold text-slate-400">
                {m.role}
              </span>
            </button>
          );
        })}
      </div>

      {/* Expandable Map-Specific Build */}
      {activeMember && (
        <div className="mt-3 rounded-xl border border-[#22D3EE]/25 bg-[#131A2E] p-3">
          <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-white/10 pb-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black text-white">
                بیلد پیشنهادی {activeMember.brawlerObj?.name || activeMember.brawler}
              </span>
              <span className="rounded-md bg-white/8 px-1.5 py-0.5 text-[10px] font-bold text-slate-300">
                {activeMember.role}
              </span>
            </div>
            <span className="text-[10px] font-semibold text-[#22D3EE]">
              مخصوص این مپ
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {/* Gadget */}
            <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#0A0E1A]/75 p-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-400/30 bg-[#131A2E] p-1">
                <SmartImage
                  src={activeMember.gadgetObj?.imageUrl}
                  alt={activeMember.gadget}
                  loading="eager"
                  className="h-full w-full object-contain"
                  fallback={<Zap className="h-4 w-4 text-emerald-400" />}
                />
              </div>
              <div className="min-w-0">
                <span className="block text-[10px] font-bold text-emerald-400">گجت</span>
                <span className="block truncate text-xs font-extrabold text-white">
                  {activeMember.gadgetObj?.name || activeMember.gadget}
                </span>
              </div>
            </div>

            {/* Star Power */}
            <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#0A0E1A]/75 p-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#FACC15]/30 bg-[#131A2E] p-1">
                <SmartImage
                  src={activeMember.starPowerObj?.imageUrl}
                  alt={activeMember.starPower}
                  loading="eager"
                  className="h-full w-full object-contain"
                  fallback={<Star className="h-4 w-4 text-[#FACC15]" />}
                />
              </div>
              <div className="min-w-0">
                <span className="block text-[10px] font-bold text-[#FACC15]">استار پاور</span>
                <span className="block truncate text-xs font-extrabold text-white">
                  {activeMember.starPowerObj?.name || activeMember.starPower}
                </span>
              </div>
            </div>
          </div>

          {/* Gears */}
          {Array.isArray(activeMember.gears) && activeMember.gears.length > 0 && (
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-400">
                <Settings2 className="h-3 w-3 text-[#A855F7]" />
                گیرها:
              </span>
              {activeMember.gears.map((gear) => (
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
