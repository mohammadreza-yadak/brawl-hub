import { useEffect, useMemo, useState } from 'react';
import {
  Trophy,
  Ban,
  Crown,
  Shield,
  Sparkles,
  Flame,
  Zap,
  Target,
  MapPin,
  Search,
  Expand,
  HelpCircle,
  ChevronDown,
  X,
} from 'lucide-react';
import SmartImage from '../components/SmartImage';
import CompCard from '../components/CompCard';
import CounterPicker from '../components/CounterPicker';
import MapLightbox from '../components/MapLightbox';
import BrawlerModal from '../components/BrawlerModal';
import {
  MAP_TYPES,
  RANK_TIERS,
  getMapMeta,
} from '../data/metaData';
import { findBrawler, normalizeKey } from '../utils/brawlerMatcher';
import { getModeLabelFa, toPersianDigits } from '../utils/localization';

const RANKED_MODE_FILTERS = [
  { id: 'all', label: 'همه مودهای رنکد' },
  { id: 'Gem Grab', label: 'جم‌گرب' },
  { id: 'Brawl Ball', label: 'براول بال' },
  { id: 'Knockout', label: 'ناک‌اوت' },
  { id: 'Heist', label: 'هایست' },
  { id: 'Hot Zone', label: 'هات‌زون' },
  { id: 'Bounty', label: 'بانتی' },
];

const RANKED_MODES_ONLY = new Set([
  'gem grab',
  'brawl ball',
  'knockout',
  'heist',
  'hot zone',
  'bounty',
]);

function BrawlerPill({ name, brawlerIndex, tone = 'default', onInspect }) {
  const b = findBrawler(brawlerIndex, name);
  const styles = {
    ban: 'border-rose-500/35 bg-rose-500/12 text-rose-100 hover:border-rose-400/60',
    gold: 'border-[#FACC15]/35 bg-[#FACC15]/12 text-amber-100 hover:border-[#FACC15]/60',
    cyan: 'border-[#22D3EE]/35 bg-[#22D3EE]/12 text-cyan-100 hover:border-[#22D3EE]/60',
    purple: 'border-[#A855F7]/35 bg-[#A855F7]/15 text-purple-100 hover:border-[#A855F7]/60',
    default: 'border-white/15 bg-[#0A0E1A]/80 text-white hover:border-white/30',
  };

  return (
    <button
      type="button"
      onClick={() => b && onInspect?.(b)}
      title={b ? `مشاهده جزئیات و گجت‌های ${b.name}` : name}
      className={`flex items-center gap-2 rounded-xl border py-1.5 pr-2 pl-3 transition active:scale-[0.97] ${
        styles[tone] || styles.default
      }`}
    >
      <div
        className="h-8 w-8 shrink-0 overflow-hidden rounded-lg border bg-[#0A0E1A]"
        style={{ borderColor: b?.rarity?.color || 'rgba(255,255,255,0.2)' }}
      >
        <SmartImage
          src={b?.imageUrl}
          alt={name}
          className="h-full w-full object-cover"
          fallback={
            <div className="flex h-full w-full items-center justify-center text-slate-400">
              <Shield className="h-4 w-4" />
            </div>
          }
        />
      </div>
      <span className="text-xs font-extrabold">{b?.name || name}</span>
    </button>
  );
}

export default function RankedPage({
  eventsState,
  rankedMapsState,
  brawlerIndex,
  preselectedMap,
  onOpenTrio,
}) {
  const [rankTier, setRankTier] = useState('diamond_mythic');
  const [modeFilter, setModeFilter] = useState('all');
  const [mapQuery, setMapQuery] = useState('');
  const [selectedMapObj, setSelectedMapObj] = useState(null);
  const [showGuide, setShowGuide] = useState(true);
  const [lightboxMap, setLightboxMap] = useState(null);
  const [inspectedBrawler, setInspectedBrawler] = useState(null);

  // Merge ALL live 3v3 Ranked rotation maps + ALL active BrawlAPI Ranked maps with real images
  const combinedMaps = useMemo(() => {
    const mapByKey = new Map();
    const liveActive = eventsState?.data?.active || [];
    const allActiveRanked = rankedMapsState?.data?.list || [];

    // 1. Live active rotation maps in Ranked modes first
    for (const ev of liveActive) {
      const name = ev?.map?.name;
      const modeName = ev?.map?.gameMode?.name || '';
      if (!name || !RANKED_MODES_ONLY.has(modeName.toLowerCase())) continue;
      const key = `${modeName.toLowerCase()}::${normalizeKey(name)}`;
      if (!mapByKey.has(key)) {
        mapByKey.set(key, {
          id: ev?.map?.id,
          name,
          mode: modeName,
          imageUrl: ev?.map?.imageUrl || '',
          modeImageUrl: ev?.map?.gameMode?.imageUrl || '',
          modeColor: ev?.map?.gameMode?.color || '#22D3EE',
          isLive: true,
        });
      }
    }

    // 2. All active Ranked-mode maps from live BrawlAPI /v1/maps (all with real images)
    for (const m of allActiveRanked) {
      if (!m?.name || !m?.mode) continue;
      const key = `${m.mode.toLowerCase()}::${normalizeKey(m.name)}`;
      if (!mapByKey.has(key)) {
        mapByKey.set(key, {
          id: m.id,
          name: m.name,
          mode: m.mode,
          imageUrl: m.imageUrl || '',
          modeImageUrl: m.modeImageUrl || '',
          modeColor: m.modeColor || '#22D3EE',
          isLive: false,
        });
      }
    }

    return Array.from(mapByKey.values());
  }, [eventsState, rankedMapsState]);

  // Sync deep-link from Live Maps ("ورود به دستیار درفت این مپ")
  useEffect(() => {
    if (preselectedMap?.mapName) {
      const isRankedMode = RANKED_MODES_ONLY.has(
        (preselectedMap.modeName || '').toLowerCase()
      );
      if (isRankedMode) {
        setSelectedMapObj({
          name: preselectedMap.mapName,
          mode: preselectedMap.modeName,
          imageUrl: preselectedMap.imageUrl || '',
          modeImageUrl: preselectedMap.modeImageUrl || '',
          modeColor: preselectedMap.modeColor || '#22D3EE',
          isLive: true,
        });
        setModeFilter('all');
        setMapQuery('');
      }
    }
  }, [preselectedMap]);

  const activeMap = selectedMapObj || combinedMaps[0] || {
    name: 'Hard Rock Mine',
    mode: 'Gem Grab',
    imageUrl: 'https://cdn.brawlify.com/maps/regular/15000007.png',
    modeColor: '#d852ff',
    isLive: false,
  };

  const filteredMaps = useMemo(() => {
    const q = mapQuery.trim().toLowerCase();
    return combinedMaps.filter((m) => {
      if (modeFilter !== 'all' && m.mode.toLowerCase() !== modeFilter.toLowerCase()) {
        return false;
      }
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        getModeLabelFa(m.mode).includes(q)
      );
    });
  }, [combinedMaps, modeFilter, mapQuery]);

  const mapMeta = useMemo(
    () => getMapMeta(activeMap.name, activeMap.mode),
    [activeMap.name, activeMap.mode]
  );

  const mapTypeInfo = MAP_TYPES[mapMeta.mapType] || MAP_TYPES.balanced;
  const activeTierMeta =
    RANK_TIERS.find((t) => t.id === rankTier) || RANK_TIERS[1];
  const tierData =
    mapMeta.rankedTiers?.[rankTier] || mapMeta.rankedTiers?.diamond_mythic;

  const bansToShow =
    rankTier === 'diamond_mythic' && tierData?.mustBans?.length
      ? tierData.mustBans
      : mapMeta.bestBans || [];

  return (
    <section aria-labelledby="ranked-heading" className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 id="ranked-heading" className="text-xl font-black text-white sm:text-2xl">
              رنکد و دستیار درفت
            </h1>
            <span className="rounded-lg bg-[#A855F7]/20 px-2 py-0.5 text-[11px] font-extrabold text-purple-200">
              اطلاعات لایو
            </span>
          </div>
          <p className="mt-0.5 text-xs font-medium text-slate-400 sm:text-sm">
            راهنمای هوشمند پیک و بن بر اساس رنک، مپ‌های فعال بازی و تیم حریف
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowGuide((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#131A2E] px-3 py-1.5 text-xs font-bold text-slate-200 transition hover:border-[#22D3EE]/40 hover:text-[#22D3EE]"
        >
          <HelpCircle className="h-3.5 w-3.5 text-[#22D3EE]" />
          <span>راهنمای استفاده</span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform ${showGuide ? 'rotate-180' : ''}`}
          />
        </button>
      </div>

      {/* Onboarding / How-To Guide */}
      {showGuide && (
        <div className="rounded-2xl border border-[#22D3EE]/25 bg-gradient-to-l from-[#131A2E] to-[#0E172D] p-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xs font-black text-[#22D3EE] sm:text-sm">
              این بخش چطور به بالا بردن رنک تو کمک می‌کند؟
            </h2>
            <button
              type="button"
              onClick={() => setShowGuide(false)}
              aria-label="بستن راهنما"
              className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <div className="rounded-xl border border-white/8 bg-[#0A0E1A]/60 p-3">
              <span className="text-xs font-black text-[#FACC15]">۱. رنک خودت را بزن</span>
              <p className="mt-1 text-[11px] leading-5 text-slate-300">
                پیشنهادها در برنز-گلد روی «کری تک‌نفره»، در دایموند-میتیک روی «کانتر پیک‌های رایج» و در لجندری روی «فرست‌پیک و لست‌پیک» تنظیم می‌شود.
              </p>
            </div>
            <div className="rounded-xl border border-white/8 bg-[#0A0E1A]/60 p-3">
              <span className="text-xs font-black text-[#22D3EE]">۲. مپ مسابقه را انتخاب کن</span>
              <p className="mt-1 text-[11px] leading-5 text-slate-300">
                تمام مپ‌های فعال رنکد با عکس واقعی اینجاست؛ روی هر مپ بزن تا بن‌ها، پیک‌ها و ۳ ترکیب برنده را ببینی. روی هر براولر هم بزنی جزئیات کاملش باز می‌شود.
              </p>
            </div>
            <div className="rounded-xl border border-white/8 bg-[#0A0E1A]/60 p-3">
              <span className="text-xs font-black text-[#c084fc]">۳. حریف را کانتر کن</span>
              <p className="mt-1 text-[11px] leading-5 text-slate-300">
                وسط صفحه درفت، ۱ تا ۳ براولری که حریف انتخاب کرده را در «دستیار کانترپیک» بزن تا فوری بهترین جواب‌ها را با درصد تطابق ببینی.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SECTION A: Rank Tier Switcher */}
      <div className="space-y-2.5">
        <span className="flex items-center gap-1.5 text-xs font-extrabold text-slate-300">
          <Trophy className="h-4 w-4 text-[#FACC15]" />
          مرحله ۱ — رنک فعلی خودت را انتخاب کن:
        </span>
        <div
          role="radiogroup"
          aria-label="انتخاب رنک"
          className="grid grid-cols-1 gap-2.5 sm:grid-cols-3"
        >
          {RANK_TIERS.map((tier) => {
            const isSelected = rankTier === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setRankTier(tier.id)}
                style={
                  isSelected
                    ? {
                        borderColor: tier.color,
                        boxShadow: `0 8px 24px -12px ${tier.color}`,
                      }
                    : undefined
                }
                className={`flex flex-col items-start rounded-2xl border p-3.5 text-right transition-all active:scale-[0.98] ${
                  isSelected
                    ? 'bg-[#1A233D]'
                    : 'border-white/10 bg-[#131A2E] hover:border-white/20'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className="text-sm font-black"
                    style={{ color: isSelected ? tier.color : '#ffffff' }}
                  >
                    {tier.label}
                  </span>
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{
                      backgroundColor: isSelected ? tier.color : 'rgba(255,255,255,0.18)',
                    }}
                  />
                </div>
                <span className="mt-1 text-[11px] leading-5 font-medium text-slate-400">
                  {tier.tagline}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* SECTION B: Full Active Ranked Map Selector with Real Thumbnails */}
      <div className="space-y-3.5 rounded-3xl border border-white/10 bg-[#131A2E] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <h2 className="flex items-center gap-1.5 text-sm font-black text-white">
              <MapPin className="h-4 w-4 text-[#22D3EE]" />
              مرحله ۲ — انتخاب مپ و مود رنکد
            </h2>
            {combinedMaps.length > 0 && (
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold text-slate-300">
                {toPersianDigits(filteredMaps.length)} مپ فعال
              </span>
            )}
          </div>
          <span
            className={`inline-flex items-center rounded-lg border px-2 py-0.5 text-[11px] font-bold ${mapTypeInfo.badgeClass}`}
          >
            نوع مپ: {mapTypeInfo.label}
          </span>
        </div>

        {/* Mode Filter Pills + Quick Map Search */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="فیلتر مود در رنکد"
            className="pill-scroller -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-1"
          >
            {RANKED_MODE_FILTERS.map((mf) => {
              const selected = modeFilter === mf.id;
              return (
                <button
                  key={mf.id}
                  type="button"
                  onClick={() => setModeFilter(mf.id)}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold transition active:scale-95 ${
                    selected
                      ? 'bg-[#22D3EE] text-[#0A0E1A]'
                      : 'border border-white/10 bg-[#0A0E1A]/75 text-slate-300 hover:border-white/25'
                  }`}
                >
                  {mf.label}
                </button>
              );
            })}
          </div>

          <div className="relative sm:w-56 shrink-0">
            <Search className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={mapQuery}
              onChange={(e) => setMapQuery(e.target.value)}
              placeholder="جستجوی نام مپ..."
              aria-label="جستجوی نام مپ رنکد"
              className="w-full rounded-xl border border-white/10 bg-[#0A0E1A] py-1.5 pr-8 pl-3 text-xs text-white placeholder:text-slate-500 focus:border-[#22D3EE]/50 focus:outline-none"
            />
          </div>
        </div>

        {/* Visual Horizontal Map Cards with Real Map Thumbnails */}
        <div className="pill-scroller -mx-1 flex items-stretch gap-2.5 overflow-x-auto px-1 pb-1.5">
          {filteredMaps.slice(0, 40).map((m) => {
            const isSelected =
              normalizeKey(activeMap.name) === normalizeKey(m.name) &&
              (activeMap.mode || '').toLowerCase() === (m.mode || '').toLowerCase();
            return (
              <button
                key={`${m.mode}-${m.name}-${m.id ?? ''}`}
                type="button"
                onClick={() => setSelectedMapObj(m)}
                className={`group flex w-36 shrink-0 flex-col overflow-hidden rounded-2xl border text-right transition active:scale-[0.97] ${
                  isSelected
                    ? 'border-[#FACC15] bg-[#1A2440] shadow-md shadow-[#FACC15]/15'
                    : 'border-white/10 bg-[#0A0E1A]/80 hover:border-white/25'
                }`}
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#060912] p-1.5">
                  <SmartImage
                    src={m.imageUrl}
                    alt={m.name}
                    className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-105"
                    fallback={
                      <div className="flex h-full w-full items-center justify-center text-slate-600">
                        <MapPin className="h-5 w-5" />
                      </div>
                    }
                  />
                  {m.isLive && (
                    <span className="absolute top-1.5 right-1.5 inline-flex items-center gap-1 rounded-md bg-emerald-500/90 px-1.5 py-0.5 text-[9px] font-black text-[#0A0E1A]">
                      لایو
                    </span>
                  )}
                </div>
                <div className="p-2 leading-tight">
                  <span className="block truncate text-xs font-black text-white">
                    {m.name}
                  </span>
                  <span
                    className="mt-0.5 block truncate text-[10px] font-bold"
                    style={{ color: m.modeColor || '#22D3EE' }}
                  >
                    {getModeLabelFa(m.mode)}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Selected Map Preview Banner (with zoomable lightbox) */}
        <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0A0E1A]/80 p-3.5 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() =>
              setLightboxMap({
                map: {
                  name: activeMap.name,
                  imageUrl: activeMap.imageUrl,
                  gameMode: {
                    name: activeMap.mode,
                    color: activeMap.modeColor || '#22D3EE',
                    imageUrl: activeMap.modeImageUrl || '',
                  },
                },
              })
            }
            aria-label={`بزرگ‌نمایی نقشه ${activeMap.name}`}
            className="relative h-28 w-full shrink-0 overflow-hidden rounded-xl border border-white/15 bg-[#060912] p-1.5 transition active:scale-[0.98] sm:h-24 sm:w-32"
          >
            <SmartImage
              src={activeMap.imageUrl}
              alt={activeMap.name}
              loading="eager"
              className="h-full w-full object-contain"
              fallback={
                <div className="flex h-full w-full items-center justify-center text-slate-600">
                  <MapPin className="h-6 w-6" />
                </div>
              }
            />
            <span className="pointer-events-none absolute bottom-1.5 left-1.5 inline-flex items-center gap-1 rounded-md bg-[#0A0E1A]/85 px-1.5 py-0.5 text-[10px] font-bold text-slate-200">
              <Expand className="h-2.5 w-2.5 text-[#22D3EE]" />
              بزرگ‌نمایی
            </span>
          </button>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-black text-white">{activeMap.name}</h3>
              <span
                className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-bold"
                style={{ color: activeMap.modeColor || '#22D3EE' }}
              >
                {getModeLabelFa(activeMap.mode)}
              </span>
              {activeMap.isLive && (
                <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-[10px] font-extrabold text-emerald-300">
                  فعال در چرخش امروز
                </span>
              )}
              {mapMeta.isFallback && (
                <span className="inline-flex items-center gap-1 rounded-md border border-[#22D3EE]/30 bg-[#22D3EE]/10 px-2 py-0.5 text-[10px] font-bold text-[#22D3EE]">
                  <Sparkles className="h-3 w-3" />
                  پیشنهاد هوشمند بر اساس مود
                </span>
              )}
            </div>
            {tierData?.advice && (
              <p className="mt-1.5 text-xs leading-6 text-slate-300">
                <strong style={{ color: activeTierMeta.color }}>
                  استراتژی {activeTierMeta.shortLabel}:{' '}
                </strong>
                {tierData.advice}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Rank-Aware Dynamic Draft Recommendations */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Bans Card (Ranked Only) */}
        <div className="rounded-3xl border border-white/10 bg-[#131A2E] p-4 sm:p-5">
          <h2 className="flex items-center gap-1.5 text-sm font-black text-rose-300">
            <Ban className="h-4 w-4 text-rose-400" />
            {rankTier === 'diamond_mythic'
              ? 'بن‌های ضروری در دایموند و میتیک'
              : 'بهترین بن‌های درفت این مپ'}
          </h2>
          <p className="mt-1 text-xs leading-5 text-slate-400">
            قبل از شروع انتخاب براولرها، این گزینه‌ها را بن کن تا ریسک شکست کم شود. (روی هر براولر بزن تا جزئیاتش باز شود)
          </p>
          <div className="mt-3.5 flex flex-wrap gap-2">
            {bansToShow.map((name) => (
              <BrawlerPill
                key={name}
                name={name}
                brawlerIndex={brawlerIndex}
                tone="ban"
                onInspect={setInspectedBrawler}
              />
            ))}
          </div>
        </div>

        {/* Dynamic Tier Picks Card */}
        <div className="rounded-3xl border border-white/10 bg-[#131A2E] p-4 sm:p-5">
          {rankTier === 'bronze_gold' && (
            <>
              <h2 className="flex items-center gap-1.5 text-sm font-black text-[#FACC15]">
                <Flame className="h-4 w-4" />
                بهترین پیک‌های کری تک‌نفره (Solo Carry)
              </h2>
              <p className="mt-1 text-xs leading-5 text-slate-400">
                براولرهایی که حتی اگر هم‌تیمی‌هایت ضعیف باشند، خودت به‌تنهایی می‌توانی بازی را ببری.
              </p>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {(tierData?.carryPicks || []).map((name) => (
                  <BrawlerPill
                    key={name}
                    name={name}
                    brawlerIndex={brawlerIndex}
                    tone="gold"
                    onInspect={setInspectedBrawler}
                  />
                ))}
              </div>
            </>
          )}

          {rankTier === 'diamond_mythic' && (
            <>
              <h2 className="flex items-center gap-1.5 text-sm font-black text-[#22D3EE]">
                <Zap className="h-4 w-4" />
                پیک‌های مطمئن متا و ضدپیک‌های رنک میانی
              </h2>
              <p className="mt-1 text-xs leading-5 text-slate-400">
                پیک‌های پایدار که هم لین خودشان را می‌برند و هم جلوی پیک‌های پرتکرار مثل Edgar، Fang، Dynamike و Mortis محکم‌اند.
              </p>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {(tierData?.carryPicks || []).map((name) => (
                  <BrawlerPill
                    key={name}
                    name={name}
                    brawlerIndex={brawlerIndex}
                    tone="cyan"
                    onInspect={setInspectedBrawler}
                  />
                ))}
              </div>
            </>
          )}

          {rankTier === 'legendary_masters' && (
            <div className="space-y-4">
              <div>
                <h2 className="flex items-center gap-1.5 text-sm font-black text-[#22D3EE]">
                  <Crown className="h-4 w-4" />
                  فرست‌پیک‌های امن (First Picks)
                </h2>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  اگر نوبت اول درفت با توست، این‌ها کمترین کانتر را دارند:
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {(tierData?.firstPicks || []).map((name) => (
                    <BrawlerPill
                      key={name}
                      name={name}
                      brawlerIndex={brawlerIndex}
                      tone="cyan"
                      onInspect={setInspectedBrawler}
                    />
                  ))}
                </div>
              </div>

              <div className="border-t border-white/10 pt-3">
                <h2 className="flex items-center gap-1.5 text-sm font-black text-[#c084fc]">
                  <Target className="h-4 w-4 text-[#A855F7]" />
                  لست‌پیک‌های کشنده (Last Picks)
                </h2>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  برای پیک ۵ و ۶ نگه دار تا وقتی حریف کانتر ندارد بازی را یک‌طرفه کنی:
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {(tierData?.lastPicks || []).map((name) => (
                    <BrawlerPill
                      key={name}
                      name={name}
                      brawlerIndex={brawlerIndex}
                      tone="purple"
                      onInspect={setInspectedBrawler}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* SECTION C: Quick Counter-Picker */}
      <CounterPicker mapMeta={mapMeta} brawlerIndex={brawlerIndex} />

      {/* Winning Comps for Selected Map */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-black text-white sm:text-lg">
            ۳ ترکیب تیمی برنده برای {activeMap.name}
          </h2>
          <span className="text-xs font-semibold text-slate-400">
            روی هر براولر بزن تا گجت، استار پاور و گیر مخصوص این مپ را ببینی
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-3">
          {(mapMeta.comps || []).map((comp, idx) => (
            <CompCard
              key={`${activeMap.name}-${comp.title}-${idx}`}
              comp={comp}
              index={idx}
              brawlerIndex={brawlerIndex}
            />
          ))}
        </div>
      </div>

      {/* Zoomable Map Lightbox */}
      <MapLightbox
        event={lightboxMap}
        onClose={() => setLightboxMap(null)}
      />

      {/* Inspect any recommended brawler in detail */}
      <BrawlerModal
        brawler={inspectedBrawler}
        brawlerIndex={brawlerIndex}
        onSelectBrawler={setInspectedBrawler}
        onOpenTrio={(trio) => {
          setInspectedBrawler(null);
          onOpenTrio?.(trio);
        }}
        onClose={() => setInspectedBrawler(null)}
      />
    </section>
  );
}
