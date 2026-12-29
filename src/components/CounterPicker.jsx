import { useMemo, useState } from 'react';
import {
  Crosshair,
  Search,
  X,
  RotateCcw,
  Shield,
  Sparkles,
  Plus,
} from 'lucide-react';
import SmartImage from './SmartImage';
import {
  COUNTERS_DATA,
  PLAYSTYLE_TAG_LABELS,
  computeCounterRecommendations,
} from '../data/countersData';
import { findBrawler, normalizeKey } from '../utils/brawlerMatcher';
import { toPersianDigits } from '../utils/localization';

const QUICK_ENEMIES = ['Edgar', 'Frank', 'Mortis', 'Fang', 'Dynamike', 'Kenji', 'Piper', 'Rico'];

export default function CounterPicker({ mapMeta, brawlerIndex }) {
  const [enemies, setEnemies] = useState([]);
  const [search, setSearch] = useState('');

  const enemyKeys = useMemo(
    () => new Set(enemies.map(normalizeKey)),
    [enemies]
  );

  const searchMatches = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return [];
    return COUNTERS_DATA.filter((entry) => {
      if (enemyKeys.has(normalizeKey(entry.name))) return false;
      const nameMatch = entry.name.toLowerCase().includes(q);
      const tagMatch = (entry.tags || []).some(
        (t) =>
          t.toLowerCase().includes(q) ||
          (PLAYSTYLE_TAG_LABELS[t] || '').includes(q)
      );
      return nameMatch || tagMatch;
    }).slice(0, 6);
  }, [search, enemyKeys]);

  const recommendations = useMemo(
    () => computeCounterRecommendations(enemies, mapMeta, brawlerIndex),
    [enemies, mapMeta, brawlerIndex]
  );

  const addEnemy = (name) => {
    if (!name || enemies.length >= 3) return;
    if (enemyKeys.has(normalizeKey(name))) return;
    setEnemies((prev) => [...prev, name]);
    setSearch('');
  };

  const removeEnemy = (name) => {
    const target = normalizeKey(name);
    setEnemies((prev) => prev.filter((e) => normalizeKey(e) !== target));
  };

  const resetAll = () => {
    setEnemies([]);
    setSearch('');
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-[#131A2E] p-4 sm:p-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#22D3EE]/30 bg-[#22D3EE]/12 text-[#22D3EE]">
            <Crosshair className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-black text-white sm:text-lg">
              دستیار سریع کانترپیک
            </h2>
            <p className="text-[11px] font-medium text-slate-400">
              ۱ تا ۳ براولر حریف را انتخاب کن تا بهترین کانترها بر اساس این مپ محاسبه شوند
            </p>
          </div>
        </div>

        {enemies.length > 0 && (
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-400/30 bg-rose-500/10 px-3 py-1.5 text-xs font-extrabold text-rose-200 transition hover:bg-rose-500/20 active:scale-95"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>پاک کردن همه</span>
          </button>
        )}
      </div>

      {/* Selected Enemy Chips */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {[0, 1, 2].map((slotIdx) => {
          const enemyName = enemies[slotIdx];
          if (!enemyName) {
            return (
              <div
                key={`empty-${slotIdx}`}
                className="flex h-11 items-center gap-1.5 rounded-xl border border-dashed border-white/15 bg-[#0A0E1A]/50 px-3 text-xs font-semibold text-slate-500"
              >
                <span>حریف {toPersianDigits(slotIdx + 1)}</span>
              </div>
            );
          }

          const b = findBrawler(brawlerIndex, enemyName);
          return (
            <div
              key={enemyName}
              className="flex h-11 items-center gap-2 rounded-xl border border-rose-400/40 bg-rose-500/12 py-1 pr-1.5 pl-2.5"
            >
              <div className="h-8 w-8 overflow-hidden rounded-lg border border-rose-400/50 bg-[#0A0E1A]">
                <SmartImage
                  src={b?.imageUrl}
                  alt={enemyName}
                  className="h-full w-full object-cover"
                  fallback={
                    <div className="flex h-full w-full items-center justify-center text-rose-300">
                      <Shield className="h-4 w-4" />
                    </div>
                  }
                />
              </div>
              <span className="text-xs font-black text-white">
                {b?.name || enemyName}
              </span>
              <button
                type="button"
                onClick={() => removeEnemy(enemyName)}
                aria-label={`حذف ${enemyName}`}
                className="flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-rose-200 transition hover:bg-rose-500/40"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Enemy Search Input */}
      <div className="relative mt-3">
        <Search className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          disabled={enemies.length >= 3}
          placeholder={
            enemies.length >= 3
              ? 'حداکثر ۳ براولر حریف انتخاب شده است'
              : 'نام براولر حریف را جستجو کن (مثلاً Edgar, Frank, Piper...)'
          }
          aria-label="جستجوی براولر حریف برای کانترپیک"
          className="w-full rounded-2xl border border-white/10 bg-[#0A0E1A] py-2.5 pr-10 pl-10 text-xs font-medium text-white placeholder:text-slate-500 focus:border-[#22D3EE]/60 focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/20 disabled:opacity-50 sm:text-sm"
        />
        {search && (
          <button
            type="button"
            onClick={() => setSearch('')}
            aria-label="پاک کردن متن جستجو"
            className="absolute top-1/2 left-3 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-slate-300"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}

        {/* Instant Search Dropdown */}
        {searchMatches.length > 0 && (
          <div className="mt-1.5 grid grid-cols-2 gap-1.5 rounded-2xl border border-white/15 bg-[#0A0E1A] p-2 shadow-xl sm:grid-cols-3">
            {searchMatches.map((entry) => {
              const b = findBrawler(brawlerIndex, entry.name);
              return (
                <button
                  key={entry.name}
                  type="button"
                  onClick={() => addEnemy(entry.name)}
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#131A2E] p-2 text-right transition hover:border-[#22D3EE]/50 active:scale-[0.98]"
                >
                  <div className="h-8 w-8 shrink-0 overflow-hidden rounded-lg bg-[#0A0E1A]">
                    <SmartImage
                      src={b?.imageUrl}
                      alt={entry.name}
                      className="h-full w-full object-cover"
                      fallback={<Shield className="m-2 h-4 w-4 text-slate-500" />}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-extrabold text-white">
                      {b?.name || entry.name}
                    </span>
                    <span className="block truncate text-[10px] text-slate-400">
                      {(entry.tags || [])
                        .slice(0, 1)
                        .map((t) => PLAYSTYLE_TAG_LABELS[t] || t)
                        .join('، ')}
                    </span>
                  </div>
                  <Plus className="h-3.5 w-3.5 shrink-0 text-[#22D3EE]" />
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick-add popular enemies */}
      {enemies.length < 3 && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold text-slate-400">پیک‌های رایج حریف:</span>
          {QUICK_ENEMIES.filter((n) => !enemyKeys.has(normalizeKey(n))).map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => addEnemy(name)}
              className="rounded-full border border-white/10 bg-[#0A0E1A]/80 px-2.5 py-1 text-[11px] font-bold text-slate-300 transition hover:border-[#22D3EE]/40 hover:text-white active:scale-95"
            >
              + {name}
            </button>
          ))}
        </div>
      )}

      {/* Counter Recommendations Output */}
      {recommendations.length > 0 ? (
        <div className="mt-5 space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black text-[#FACC15] sm:text-sm">
              بهترین کانترپیک‌های پیشنهادی
            </h3>
            <span className="text-[11px] font-semibold text-slate-400">
              مرتب‌شده بر اساس پوشش همزمان + سینرژی مپ
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {recommendations.map((rec) => (
              <div
                key={rec.name}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#0D1324] p-3 transition hover:border-[#22D3EE]/35"
              >
                <div
                  className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border-2 bg-[#0A0E1A]"
                  style={{ borderColor: rec.rarityColor }}
                >
                  <SmartImage
                    src={rec.imageUrl}
                    alt={rec.name}
                    className="h-full w-full object-cover"
                    fallback={
                      <div className="flex h-full w-full items-center justify-center text-slate-500">
                        <Shield className="h-5 w-5" />
                      </div>
                    }
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="text-sm font-black text-white">
                      {rec.name}
                    </span>
                    <span className="rounded-lg bg-emerald-500/15 px-2 py-0.5 text-xs font-black text-emerald-300">
                      {toPersianDigits(rec.score)}٪
                    </span>
                  </div>

                  <div className="mt-1 flex flex-wrap items-center gap-1">
                    {rec.matchCount > 1 && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#A855F7]/20 px-1.5 py-0.5 text-[10px] font-extrabold text-purple-200">
                        <Sparkles className="h-2.5 w-2.5" />
                        کانتر {toPersianDigits(rec.matchCount)} حریف
                      </span>
                    )}
                    {rec.mapSynergy && (
                      <span className="rounded-md bg-[#FACC15]/15 px-1.5 py-0.5 text-[10px] font-extrabold text-[#FACC15]">
                        عالی در این مپ
                      </span>
                    )}
                  </div>

                  <p className="mt-1.5 text-xs leading-5 text-slate-300">
                    {rec.reason}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-4 rounded-2xl border border-dashed border-white/10 bg-[#0A0E1A]/40 px-4 py-6 text-center text-xs font-medium text-slate-400">
          برای شروع، یک یا چند براولر حریف (مثلاً <strong className="text-slate-200">Edgar</strong> و{' '}
          <strong className="text-slate-200">Frank</strong>) را انتخاب کن تا بهترین کانترپیک‌ها فوری محاسبه شوند.
        </div>
      )}
    </div>
  );
}
