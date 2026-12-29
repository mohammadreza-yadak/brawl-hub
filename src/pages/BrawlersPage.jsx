import { useMemo, useState } from 'react';
import { Search, X, Shield, RefreshCw, WifiOff, RotateCcw, Sparkles } from 'lucide-react';
import BrawlerModal from '../components/BrawlerModal';
import SmartImage from '../components/SmartImage';
import { getBrawlerTier, TIER_STYLES } from '../data/brawlerGuides';
import {
  CLASS_LABELS,
  RARITY_META,
  getClassLabelFa,
  getRarityColor,
  getRarityLabelFa,
  toPersianDigits,
} from '../utils/localization';

const RARITY_ORDER = Object.keys(RARITY_META);
const CLASS_ORDER = Object.keys(CLASS_LABELS);
const TIER_FILTERS = [
  { id: 'all', label: 'همه تیرها' },
  { id: 'S', label: 'Tier S' },
  { id: 'A', label: 'Tier A' },
  { id: 'B', label: 'Tier B' },
];

function BrawlerCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#131A2E] p-2.5">
      <div className="aspect-square w-full rounded-xl skeleton-shimmer" />
      <div className="mt-2.5 space-y-1.5">
        <div className="h-4 w-2/3 rounded skeleton-shimmer" />
        <div className="h-3 w-1/2 rounded skeleton-shimmer" />
      </div>
    </div>
  );
}

export default function BrawlersPage({
  brawlersState,
  brawlerIndex,
  onOpenTrio,
  onRetry,
}) {
  const [query, setQuery] = useState('');
  const [selectedTier, setSelectedTier] = useState('all');
  const [selectedRarity, setSelectedRarity] = useState('all');
  const [selectedClass, setSelectedClass] = useState('all');
  const [activeBrawler, setActiveBrawler] = useState(null);

  const { data, loading, error } = brawlersState;
  const allBrawlers = data?.list || [];

  const availableRarities = useMemo(() => {
    const present = new Set(allBrawlers.map((b) => b?.rarity?.name).filter(Boolean));
    return RARITY_ORDER.filter((r) => present.has(r));
  }, [allBrawlers]);

  const availableClasses = useMemo(() => {
    const present = new Set(allBrawlers.map((b) => b?.class?.name).filter(Boolean));
    return CLASS_ORDER.filter((c) => present.has(c));
  }, [allBrawlers]);

  const filteredBrawlers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allBrawlers.filter((b) => {
      if (selectedTier !== 'all' && getBrawlerTier(b) !== selectedTier) return false;
      if (selectedRarity !== 'all' && b?.rarity?.name !== selectedRarity) return false;
      if (selectedClass !== 'all' && b?.class?.name !== selectedClass) return false;
      if (!q) return true;

      const nameMatch = b?.name?.toLowerCase().includes(q);
      const classEnMatch = b?.class?.name?.toLowerCase().includes(q);
      const classFaMatch = getClassLabelFa(b?.class?.name).includes(q);
      const rarityEnMatch = b?.rarity?.name?.toLowerCase().includes(q);
      const rarityFaMatch = getRarityLabelFa(b?.rarity?.name).includes(q);
      return nameMatch || classEnMatch || classFaMatch || rarityEnMatch || rarityFaMatch;
    });
  }, [allBrawlers, query, selectedTier, selectedRarity, selectedClass]);

  const hasFilters =
    query.trim() !== '' ||
    selectedTier !== 'all' ||
    selectedRarity !== 'all' ||
    selectedClass !== 'all';

  const resetFilters = () => {
    setQuery('');
    setSelectedTier('all');
    setSelectedRarity('all');
    setSelectedClass('all');
  };

  return (
    <section aria-labelledby="brawlers-heading" className="space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 id="brawlers-heading" className="text-xl font-black text-white sm:text-2xl">
            دایرکتوری حرفه‌ای براولرها
          </h1>
          <p className="mt-0.5 text-xs font-medium text-slate-400 sm:text-sm">
            بیلد برتر، هایپرشارژ، نکات طلایی و مچ‌آپ‌های کامل برای تمام براولرها
          </p>
        </div>

        {allBrawlers.length > 0 && (
          <span className="rounded-full border border-white/10 bg-[#131A2E] px-3 py-1 text-xs font-bold text-[#FACC15]">
            {toPersianDigits(filteredBrawlers.length)} از {toPersianDigits(allBrawlers.length)} براولر
          </span>
        )}
      </div>

      {data?.isOfflineFallback && (
        <div className="flex items-center gap-2.5 rounded-2xl border border-amber-400/25 bg-amber-500/10 px-4 py-3 text-xs font-semibold text-amber-200">
          <WifiOff className="h-4 w-4 shrink-0 text-amber-400" />
          <span>حالت آفلاین: نمایش لیست ذخیره‌شده براولرها.</span>
        </div>
      )}

      {/* Search Bar */}
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="جستجوی نام براولر (مثلاً Piper, Edgar, تانک، افسانه‌ای)..."
          aria-label="جستجوی براولر"
          className="w-full rounded-2xl border border-white/10 bg-[#131A2E] py-3 pr-10 pl-10 text-sm font-medium text-white placeholder:text-slate-500 focus:border-[#22D3EE]/60 focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/20"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="پاک کردن جستجو"
            className="absolute top-1/2 left-3 flex h-6 w-6 select-none items-center justify-center rounded-full bg-white/10 text-slate-300 hover:bg-white/20"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Meta Tier Filter */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1 text-[11px] font-bold text-slate-400">
            <Sparkles className="h-3 w-3 text-[#FACC15]" />
            فیلتر سطح متا (Meta Tier)
          </span>
          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex select-none items-center gap-1 text-[11px] font-bold text-[#22D3EE] hover:underline"
            >
              <RotateCcw className="h-3 w-3" />
              پاک کردن فیلترها
            </button>
          )}
        </div>
        <div
          role="group"
          aria-label="فیلتر سطح متا"
          className="pill-scroller -mx-4 flex items-center gap-1.5 overflow-x-auto px-4 pb-1"
        >
          {TIER_FILTERS.map((tf) => {
            const isSelected = selectedTier === tf.id;
            const tStyle = TIER_STYLES[tf.id];
            return (
              <button
                key={tf.id}
                type="button"
                onClick={() => setSelectedTier(isSelected && tf.id !== 'all' ? 'all' : tf.id)}
                className={`shrink-0 select-none rounded-full border px-3.5 py-1.5 text-xs font-extrabold transition-all active:scale-95 ${
                  isSelected
                    ? tf.id === 'all'
                      ? 'border-white bg-white text-[#0A0E1A]'
                      : `${tStyle.bg} border-transparent ${tStyle.glow}`
                    : 'border-white/10 bg-[#131A2E] text-slate-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {tf.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Rarity Filter Chips */}
      <div className="space-y-1.5">
        <span className="block text-[11px] font-bold text-slate-400">فیلتر کمیابی (Rarity)</span>
        <div
          role="group"
          aria-label="فیلتر کمیابی"
          className="pill-scroller -mx-4 flex items-center gap-1.5 overflow-x-auto px-4 pb-1"
        >
          <button
            type="button"
            onClick={() => setSelectedRarity('all')}
            className={`shrink-0 select-none rounded-full px-3 py-1.5 text-xs font-bold transition-all active:scale-95 ${
              selectedRarity === 'all'
                ? 'bg-white text-[#0A0E1A]'
                : 'border border-white/10 bg-[#131A2E] text-slate-300 hover:border-white/25'
            }`}
          >
            همه
          </button>
          {(availableRarities.length > 0 ? availableRarities : RARITY_ORDER).map((rName) => {
            const color = getRarityColor(rName);
            const isSelected = selectedRarity === rName;
            return (
              <button
                key={rName}
                type="button"
                onClick={() => setSelectedRarity(isSelected ? 'all' : rName)}
                style={
                  isSelected
                    ? { backgroundColor: color, color: '#0A0E1A', borderColor: color }
                    : { borderColor: `${color}55` }
                }
                className={`flex shrink-0 select-none items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-all active:scale-95 ${
                  isSelected ? 'shadow-sm' : 'bg-[#131A2E] text-slate-200 hover:bg-white/5'
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: isSelected ? '#0A0E1A' : color }}
                />
                {getRarityLabelFa(rName)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Class Filter Chips */}
      <div className="space-y-1.5">
        <span className="block text-[11px] font-bold text-slate-400">فیلتر کلاس (Class)</span>
        <div
          role="group"
          aria-label="فیلتر کلاس براولر"
          className="pill-scroller -mx-4 flex items-center gap-1.5 overflow-x-auto px-4 pb-1"
        >
          <button
            type="button"
            onClick={() => setSelectedClass('all')}
            className={`shrink-0 select-none rounded-full px-3 py-1.5 text-xs font-bold transition-all active:scale-95 ${
              selectedClass === 'all'
                ? 'bg-[#22D3EE] text-[#0A0E1A]'
                : 'border border-white/10 bg-[#131A2E] text-slate-300 hover:border-white/25'
            }`}
          >
            همه کلاس‌ها
          </button>
          {(availableClasses.length > 0 ? availableClasses : CLASS_ORDER).map((cName) => {
            const isSelected = selectedClass === cName;
            return (
              <button
                key={cName}
                type="button"
                onClick={() => setSelectedClass(isSelected ? 'all' : cName)}
                className={`shrink-0 select-none rounded-full px-3 py-1.5 text-xs font-bold transition-all active:scale-95 ${
                  isSelected
                    ? 'bg-[#22D3EE] text-[#0A0E1A]'
                    : 'border border-white/10 bg-[#131A2E] text-slate-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {getClassLabelFa(cName)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid / Loading / Error / Empty */}
      {loading && allBrawlers.length === 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 sm:gap-4">
          {Array.from({ length: 15 }).map((_, idx) => (
            <BrawlerCardSkeleton key={idx} />
          ))}
        </div>
      ) : error && allBrawlers.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-rose-500/25 bg-[#131A2E] px-6 py-14 text-center">
          <p className="text-sm font-bold text-rose-300">{error}</p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-4 inline-flex select-none items-center gap-2 rounded-xl bg-[#FACC15] px-4 py-2 text-xs font-extrabold text-[#0A0E1A] transition hover:bg-[#fde047]"
          >
            <RefreshCw className="h-4 w-4" />
            تلاش مجدد
          </button>
        </div>
      ) : filteredBrawlers.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-[#131A2E] px-6 py-14 text-center">
          <p className="text-sm font-bold text-slate-200">
            براولری با این مشخصات پیدا نشد.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-3 select-none rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-[#22D3EE] hover:bg-white/10"
          >
            نمایش همه براولرها
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 sm:gap-4">
          {filteredBrawlers.map((brawler) => {
            const rarityColor = getRarityColor(brawler?.rarity?.name, brawler?.rarity?.color);
            const tier = getBrawlerTier(brawler);
            const tierStyle = TIER_STYLES[tier] || TIER_STYLES.B;
            return (
              <button
                key={brawler.id}
                type="button"
                onClick={() => setActiveBrawler(brawler)}
                style={{
                  borderColor: `${rarityColor}45`,
                }}
                className="group relative flex select-none flex-col overflow-hidden rounded-2xl border bg-[#131A2E] p-2.5 text-right transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.98]"
              >
                {/* Rarity top strip */}
                <span
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 opacity-85"
                  style={{ backgroundColor: rarityColor }}
                />

                {/* Portrait */}
                <div
                  className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#0A0E1A]"
                  style={{
                    boxShadow: `inset 0 0 24px -12px ${rarityColor}`,
                  }}
                >
                  <SmartImage
                    src={brawler?.imageUrl}
                    alt={brawler.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    fallback={
                      <div className="flex h-full w-full items-center justify-center text-slate-600">
                        <Shield className="h-8 w-8" />
                      </div>
                    }
                  />

                  {/* Glowing Tier badge (top-right in RTL) */}
                  <span
                    className={`absolute top-2 right-2 flex h-6 min-w-6 items-center justify-center rounded-md px-1.5 text-[11px] font-black ${tierStyle.bg} ${tierStyle.glow}`}
                  >
                    {tierStyle.short}
                  </span>

                  {/* Rarity badge (top-left in RTL) */}
                  <span
                    className="absolute top-2 left-2 rounded-md px-1.5 py-0.5 text-[10px] font-black text-[#0A0E1A] shadow"
                    style={{ backgroundColor: rarityColor }}
                  >
                    {getRarityLabelFa(brawler?.rarity?.name)}
                  </span>
                </div>

                {/* Info */}
                <div className="mt-2.5 flex items-center justify-between gap-1 px-0.5">
                  <div className="min-w-0">
                    <h2 className="truncate text-sm font-black text-white">
                      {brawler.name}
                    </h2>
                    <p className="truncate text-[11px] font-semibold text-slate-400">
                      {getClassLabelFa(brawler?.class?.name)}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Upgraded 3-Tab Pro Brawler Detail Modal */}
      <BrawlerModal
        brawler={activeBrawler}
        brawlerIndex={brawlerIndex}
        onSelectBrawler={setActiveBrawler}
        onOpenTrio={(trio) => {
          setActiveBrawler(null);
          onOpenTrio?.(trio);
        }}
        onClose={() => setActiveBrawler(null)}
      />
    </section>
  );
}
