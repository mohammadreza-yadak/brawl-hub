import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  X,
  Shield,
  Clock,
  FileLock2,
  Unlock,
  Lock,
  ChevronDown,
  Map as MapIcon,
  Radio,
  Sparkles,
  ArrowUpLeft,
  CalendarDays,
} from 'lucide-react';
import SmartImage from '../components/SmartImage';
import TrioDetailModal from '../components/TrioDetailModal';
import BrawlerModal from '../components/BrawlerModal';
import StarrQuizCard from '../components/StarrQuizCard';
import {
  CLASSIFIED_FILES,
  STARR_TIMELINE,
  STARR_TRIOS,
} from '../data/starrParkLore';
import { findBrawler } from '../utils/brawlerMatcher';
import { toPersianDigits } from '../utils/localization';

const SUB_TABS = [
  { id: 'trios', label: 'مناطق و سه‌گانه‌ها', icon: MapIcon },
  { id: 'timeline', label: 'خط زمانی', icon: Clock },
  { id: 'classified', label: 'پرونده‌های محرمانه و کوییز', icon: FileLock2 },
];

export default function StarrParkPage({ brawlerIndex }) {
  const [subTab, setSubTab] = useState('trios');
  const [query, setQuery] = useState('');
  const [selectedTrio, setSelectedTrio] = useState(null);
  const [inspectedBrawler, setInspectedBrawler] = useState(null);
  const [expandedTimelineId, setExpandedTimelineId] = useState(STARR_TIMELINE[0].id);
  const [declassifiedIds, setDeclassifiedIds] = useState(() => new Set());
  const [dailyData, setDailyData] = useState(null);
  const [showArchiveHistory, setShowArchiveHistory] = useState(false);

  useEffect(() => {
    let active = true;
    const isNative =
      typeof window !== 'undefined' && window.Capacitor?.isNativePlatform?.();
    const urls = isNative
      ? [
          `https://mohammadreza-yadak.github.io/brawl-hub/data/starr-daily.json?t=${Date.now()}`,
          `./data/starr-daily.json?t=${Date.now()}`,
        ]
      : [`./data/starr-daily.json?t=${Date.now()}`];

    (async () => {
      for (const url of urls) {
        try {
          const res = await fetch(url, { cache: 'no-store' });
          if (!res.ok) continue;
          const json = await res.json();
          if (active && json?.dailyDispatch) {
            setDailyData(json);
            return;
          }
        } catch {
          // Try next URL
        }
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const featuredTrio = useMemo(() => {
    if (!dailyData?.featuredTrioId) return null;
    return STARR_TRIOS.find((t) => t.id === dailyData.featuredTrioId) || null;
  }, [dailyData]);

  const filteredTrios = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return STARR_TRIOS;
    return STARR_TRIOS.filter((trio) => {
      const areaMatch =
        trio.areaFa.includes(q) || trio.areaEn.toLowerCase().includes(q);
      const memberMatch = (trio.members || []).some((m) =>
        m.toLowerCase().includes(q)
      );
      return areaMatch || memberMatch;
    });
  }, [query]);

  const toggleDeclassify = (id) => {
    setDeclassifiedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section aria-labelledby="starrpark-heading" className="space-y-5">
      {/* CCTV Security Archive Header */}
      <div className="relative overflow-hidden rounded-3xl border border-[#FACC15]/25 bg-gradient-to-l from-[#1A1526] via-[#131A2E] to-[#0D1426] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/40 bg-rose-500/12 px-3 py-1 text-[10px] font-black tracking-widest text-rose-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-rose-500" />
              <span dir="ltr">REC ● STARR ARCHIVE</span>
            </div>
            <h1
              id="starrpark-heading"
              className="mt-2.5 text-xl font-black text-white sm:text-2xl"
            >
              آرشیو امنیتی استار پارک
            </h1>
            <p className="mt-0.5 text-xs font-medium text-slate-300 sm:text-sm">
              به‌روزرسانی روزانه گزارش‌ها، داستان مناطق، خط زمانی حوادث و آزمون دانش
            </p>
          </div>

          <div className="hidden h-14 w-14 items-center justify-center rounded-2xl border border-[#FACC15]/30 bg-[#0A0E1A]/80 text-[#FACC15] sm:flex">
            <Radio className="h-7 w-7" />
          </div>
        </div>
      </div>

      {/* Daily Rotating Starr Park Dispatch */}
      {dailyData?.dailyDispatch && (
        <div className="rounded-3xl border border-[#22D3EE]/30 bg-gradient-to-l from-[#101D33] via-[#131A2E] to-[#1A1529] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-lg bg-[#22D3EE]/15 px-2.5 py-0.5 text-[11px] font-black text-[#22D3EE]">
                <Sparkles className="h-3 w-3" />
                گزارش روزانه شماره {toPersianDigits(dailyData.edition)}
              </span>
              <span
                dir="ltr"
                className="rounded-md bg-[#0A0E1A]/80 px-2 py-0.5 text-[10px] font-bold text-slate-400"
              >
                {dailyData.date}
              </span>
            </div>

            {featuredTrio && (
              <button
                type="button"
                onClick={() => setSelectedTrio(featuredTrio)}
                className="inline-flex select-none items-center gap-1 rounded-xl border border-[#FACC15]/35 bg-[#FACC15]/12 px-2.5 py-1 text-[11px] font-extrabold text-[#FACC15] transition hover:bg-[#FACC15]/20 active:scale-95"
              >
                <span>منطقه منتخب امروز: {featuredTrio.areaFa}</span>
                <ArrowUpLeft className="h-3 w-3" />
              </button>
            )}
          </div>

          <h2 className="mt-2.5 text-sm font-black text-white sm:text-base">
            {dailyData.dailyDispatch.title}
          </h2>
          <p className="mt-1.5 text-xs leading-6 text-slate-200 sm:text-sm">
            {dailyData.dailyDispatch.text}
          </p>

          {dailyData.dailyRumor && (
            <div className="mt-3 rounded-2xl border border-[#A855F7]/25 bg-[#0A0E1A]/65 p-3 text-xs leading-5 text-purple-100">
              <strong className="text-[#c084fc]">شایعه روز: </strong>
              {dailyData.dailyRumor}
            </div>
          )}

          {Array.isArray(dailyData.history) && dailyData.history.length > 1 && (
            <div className="mt-3">
              <button
                type="button"
                onClick={() => setShowArchiveHistory((v) => !v)}
                className="inline-flex select-none items-center gap-1.5 text-xs font-bold text-[#22D3EE] hover:underline"
              >
                <CalendarDays className="h-3.5 w-3.5" />
                <span>
                  {showArchiveHistory
                    ? 'بستن گزارش‌های روزهای قبل'
                    : `مشاهده گزارش‌های روزهای قبل (${toPersianDigits(dailyData.history.length - 1)} گزارش)`}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    showArchiveHistory ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {showArchiveHistory && (
                <div className="mt-2.5 space-y-2 border-t border-white/10 pt-2.5">
                  {dailyData.history.slice(1).map((entry) => (
                    <div
                      key={`${entry.date}-${entry.code}`}
                      className="rounded-xl border border-white/8 bg-[#0A0E1A]/60 p-3"
                    >
                      <div className="flex items-center justify-between gap-2 text-[10px]">
                        <span className="font-bold text-[#FACC15]">{entry.category}</span>
                        <span dir="ltr" className="text-slate-400">{entry.date}</span>
                      </div>
                      <h3 className="mt-1 text-xs font-extrabold text-white">{entry.title}</h3>
                      <p className="mt-1 text-[11px] leading-5 text-slate-300">{entry.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* 3 Sub-Tabs */}
      <div
        role="tablist"
        aria-label="بخش‌های آرشیو استار پارک"
        className="grid grid-cols-3 gap-1.5 rounded-2xl border border-white/10 bg-[#131A2E] p-1.5"
      >
        {SUB_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSubTab(tab.id)}
              className={`flex select-none items-center justify-center gap-1.5 rounded-xl px-2 py-2.5 text-[11px] font-extrabold transition-all active:scale-[0.98] sm:text-xs ${
                isActive
                  ? 'bg-[#FACC15] text-[#0A0E1A] shadow-md shadow-[#FACC15]/20'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* SUB-TAB 1: Trios & Areas */}
      {subTab === 'trios' && (
        <div className="space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 sm:max-w-md">
              <Search className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="جستجوی نام منطقه یا براولر (مثلاً Gift Shop, Spike, Colette)..."
                aria-label="جستجوی منطقه یا براولر در استار پارک"
                className="w-full rounded-2xl border border-white/10 bg-[#131A2E] py-2.5 pr-10 pl-10 text-xs font-medium text-white placeholder:text-slate-500 focus:border-[#FACC15]/50 focus:outline-none sm:text-sm"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="پاک کردن جستجو"
                  className="absolute top-1/2 left-3 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-slate-300"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <span className="text-xs font-bold text-slate-400">
              {toPersianDigits(filteredTrios.length)} منطقه ثبت‌شده
            </span>
          </div>

          {filteredTrios.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-[#131A2E] px-6 py-12 text-center text-sm font-bold text-slate-300">
              منطقه یا براولری با این جستجو پیدا نشد.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredTrios.map((trio) => (
                <button
                  key={trio.id}
                  type="button"
                  onClick={() => setSelectedTrio(trio)}
                  className="group flex select-none flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#131A2E] p-4 text-right transition-all hover:-translate-y-0.5 hover:border-white/25 hover:shadow-xl active:scale-[0.98]"
                  style={{ borderTop: `3px solid ${trio.color}` }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0A0E1A] text-xl"
                        aria-hidden="true"
                      >
                        {trio.icon}
                      </span>
                      <div className="min-w-0">
                        <h2 className="truncate text-sm font-black text-white">
                          {trio.areaFa}
                        </h2>
                        <span
                          className="block truncate text-[11px] font-bold"
                          style={{ color: trio.color }}
                        >
                          {trio.areaEn}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Member Avatars */}
                  <div className="mt-3.5 flex flex-wrap items-center gap-2">
                    {(trio.members || []).map((memberName) => {
                      const b = findBrawler(brawlerIndex, memberName);
                      return (
                        <div
                          key={memberName}
                          className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#0A0E1A]/80 py-1 pr-1.5 pl-2.5"
                        >
                          <div
                            className="h-7 w-7 shrink-0 overflow-hidden rounded-lg border bg-[#131A2E]"
                            style={{ borderColor: b?.rarity?.color || trio.color }}
                          >
                            <SmartImage
                              src={b?.imageUrl}
                              alt={memberName}
                              className="h-full w-full object-cover"
                              fallback={
                                <div className="flex h-full w-full items-center justify-center text-slate-500">
                                  <Shield className="h-3.5 w-3.5" />
                                </div>
                              }
                            />
                          </div>
                          <span className="text-[11px] font-extrabold text-slate-200">
                            {b?.name || memberName}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <p className="mt-3 line-clamp-2 text-xs leading-5 text-slate-400">
                    {trio.lore}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 2: Vertical RTL Timeline */}
      {subTab === 'timeline' && (
        <div className="relative space-y-3 pr-5 before:absolute before:top-3 before:bottom-3 before:right-2 before:w-0.5 before:bg-gradient-to-b before:from-[#FACC15] before:via-[#A855F7] before:to-[#22D3EE]">
          {STARR_TIMELINE.map((item) => {
            const isExpanded = expandedTimelineId === item.id;
            return (
              <div key={item.id} className="relative">
                {/* Glowing node */}
                <span className="absolute top-5 -right-[1.15rem] h-3.5 w-3.5 rounded-full border-2 border-[#0A0E1A] bg-[#FACC15] shadow-md shadow-[#FACC15]/50" />

                <button
                  type="button"
                  onClick={() =>
                    setExpandedTimelineId((prev) => (prev === item.id ? null : item.id))
                  }
                  className="w-full select-none rounded-2xl border border-white/10 bg-[#131A2E] p-4 text-right transition hover:border-[#FACC15]/40 active:scale-[0.99]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-[#FACC15]/15 px-2 py-0.5 text-[11px] font-black text-[#FACC15]">
                        {item.year}
                      </span>
                      <span className="rounded-lg border border-[#A855F7]/35 bg-[#A855F7]/15 px-2 py-0.5 text-[10px] font-bold text-purple-200">
                        {item.badge}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 text-slate-400 transition-transform ${
                        isExpanded ? 'rotate-180 text-[#FACC15]' : ''
                      }`}
                    />
                  </div>

                  <h2 className="mt-2 text-sm font-black text-white sm:text-base">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs leading-5 text-slate-400">{item.summary}</p>

                  {isExpanded && (
                    <div className="mt-3 rounded-xl border border-white/10 bg-[#0A0E1A]/75 p-3 text-xs leading-6 text-slate-200">
                      {item.details}
                    </div>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* SUB-TAB 3: Classified Dossiers & Quiz */}
      {subTab === 'classified' && (
        <div className="space-y-6">
          {/* Classified Files */}
          <div className="space-y-3">
            <h2 className="flex items-center gap-1.5 text-sm font-black text-white sm:text-base">
              <FileLock2 className="h-4 w-4 text-[#FACC15]" />
              پرونده‌های محرمانه استار پارک
            </h2>

            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {CLASSIFIED_FILES.map((file) => {
                const isOpen = declassifiedIds.has(file.id);
                return (
                  <article
                    key={file.id}
                    className={`flex flex-col rounded-2xl border p-4 transition-all ${
                      isOpen
                        ? 'border-[#22D3EE]/45 bg-[#111A2E]'
                        : 'border-white/10 bg-[#131A2E]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        dir="ltr"
                        className="rounded-md bg-[#0A0E1A] px-2 py-0.5 text-[10px] font-black tracking-wider text-slate-300"
                      >
                        {file.code}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-black ${
                          isOpen
                            ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                            : 'border-rose-500/40 bg-rose-500/15 text-rose-300'
                        }`}
                      >
                        {isOpen ? (
                          <>
                            <Unlock className="h-3 w-3" />
                            رمزگشایی شد
                          </>
                        ) : (
                          <>
                            <Lock className="h-3 w-3" />
                            محرمانه
                          </>
                        )}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-sm font-black text-white">
                      {file.title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-slate-400">
                      {file.summary}
                    </p>

                    {isOpen && (
                      <div className="mt-3 rounded-xl border border-[#22D3EE]/25 bg-[#0A0E1A]/80 p-3 text-xs leading-6 text-slate-200">
                        {file.declassifiedContent}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleDeclassify(file.id)}
                      className={`mt-3 flex select-none items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold transition active:scale-[0.98] ${
                        isOpen
                          ? 'border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'
                          : 'bg-[#FACC15]/15 text-[#FACC15] border border-[#FACC15]/35 hover:bg-[#FACC15]/25'
                      }`}
                    >
                      {isOpen ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
                      <span>{isOpen ? 'بستن پرونده' : 'رمزگشایی پرونده'}</span>
                    </button>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Interactive Lore Quiz */}
          <StarrQuizCard />
        </div>
      )}

      {/* Trio Detail Modal */}
      <TrioDetailModal
        trio={selectedTrio}
        brawlerIndex={brawlerIndex}
        onSelectBrawler={setInspectedBrawler}
        onClose={() => setSelectedTrio(null)}
      />

      {/* Brawler Pro Profile Modal (cross-linked from Trio members) */}
      <BrawlerModal
        brawler={inspectedBrawler}
        brawlerIndex={brawlerIndex}
        onSelectBrawler={setInspectedBrawler}
        onOpenTrio={(trio) => {
          setInspectedBrawler(null);
          setSelectedTrio(trio);
        }}
        onClose={() => setInspectedBrawler(null)}
      />
    </section>
  );
}
