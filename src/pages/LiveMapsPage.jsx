import { useEffect, useMemo, useState } from 'react';
import { Flame, CalendarClock, WifiOff, RefreshCw, Info } from 'lucide-react';
import MapCard from '../components/MapCard';
import MapLightbox from '../components/MapLightbox';
import MapCompsModal from '../components/MapCompsModal';
import {
  MODE_FILTER_PILLS,
  matchesModeFilter,
  toPersianDigits,
} from '../utils/localization';
import { formatLastUpdatedFa } from '../utils/time';

function MapCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#131A2E]">
      <div className="h-1.5 w-full skeleton-shimmer" />
      <div className="flex items-center justify-between gap-2 px-4 pt-3.5 pb-2.5">
        <div className="flex items-center gap-2.5">
          <div className="h-10 w-10 rounded-xl skeleton-shimmer" />
          <div className="space-y-1.5">
            <div className="h-3 w-20 rounded skeleton-shimmer" />
            <div className="h-4 w-32 rounded skeleton-shimmer" />
          </div>
        </div>
        <div className="h-10 w-20 rounded-xl skeleton-shimmer" />
      </div>
      <div className="px-4 py-1">
        <div className="aspect-[16/10] w-full rounded-xl skeleton-shimmer" />
      </div>
      <div className="px-4 pt-3 pb-4">
        <div className="h-10 w-full rounded-xl skeleton-shimmer" />
      </div>
    </div>
  );
}

export default function LiveMapsPage({
  eventsState,
  brawlerIndex,
  onRetry,
  onOpenDraftAssistant,
}) {
  const [phase, setPhase] = useState('active'); // 'active' | 'upcoming'
  const [selectedMode, setSelectedMode] = useState('all');
  const [lightboxEvent, setLightboxEvent] = useState(null);
  const [compsEvent, setCompsEvent] = useState(null);
  const [nowMs, setNowMs] = useState(() => Date.now());

  // 1-second live tick for all map countdown timers
  useEffect(() => {
    const id = setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const { data, loading, error } = eventsState;
  const activeList = data?.active || [];
  const upcomingList = data?.upcoming || [];
  const currentList = phase === 'active' ? activeList : upcomingList;

  const filteredEvents = useMemo(() => {
    return currentList.filter((ev) =>
      matchesModeFilter(ev?.map?.gameMode?.name, selectedMode)
    );
  }, [currentList, selectedMode]);

  return (
    <section aria-labelledby="live-maps-heading" className="space-y-5">
      {/* Page Title & Status */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 id="live-maps-heading" className="text-xl font-black text-white sm:text-2xl">
            مپ‌های لایو
          </h1>
          <p className="mt-0.5 text-xs font-medium text-slate-400 sm:text-sm">
            چرخش لحظه‌ای مپ‌ها با تایمر زنده و پیش‌نمایش تمام‌صفحه
          </p>
        </div>

        {data?.updatedAt && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#131A2E] px-3 py-1 text-[11px] font-semibold text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            بروزرسانی: {formatLastUpdatedFa(data.updatedAt)}
          </span>
        )}
      </div>

      {/* Offline or fallback notice */}
      {data?.isOfflineFallback && (
        <div className="flex items-center gap-2.5 rounded-2xl border border-amber-400/25 bg-amber-500/10 px-4 py-3 text-xs font-semibold text-amber-200">
          <WifiOff className="h-4 w-4 shrink-0 text-amber-400" />
          <span>حالت آفلاین: نمایش آخرین مپ‌های ذخیره‌شده در حافظه دستگاه.</span>
        </div>
      )}

      {data?.source === 'pool-fallback' && !data?.isOfflineFallback && (
        <div className="flex items-center gap-2.5 rounded-2xl border border-[#22D3EE]/25 bg-[#22D3EE]/10 px-4 py-2.5 text-xs leading-5 font-medium text-cyan-100">
          <Info className="h-4 w-4 shrink-0 text-[#22D3EE]" />
          <span>
            سرویس عمومی BrawlAPI لیست رویدادهای زنده را خالی برمی‌گرداند؛ فعلاً چرخش پیشنهادی از استخر مپ‌های فعال نمایش داده می‌شود. با افزودن کلید رایگان API رسمی سوپرسل، مپ‌های دقیقِ همین لحظه داخل بازی نمایش داده خواهند شد.
          </span>
        </div>
      )}

      {/* Segmented switch: Active vs Upcoming */}
      <div
        role="tablist"
        aria-label="وضعیت چرخش مپ‌ها"
        className="grid grid-cols-2 gap-1.5 rounded-2xl border border-white/10 bg-[#131A2E] p-1.5 sm:max-w-md"
      >
        <button
          type="button"
          role="tab"
          aria-selected={phase === 'active'}
          onClick={() => setPhase('active')}
          className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-extrabold transition-all active:scale-[0.98] sm:text-sm ${
            phase === 'active'
              ? 'bg-[#FACC15] text-[#0A0E1A] shadow-md shadow-[#FACC15]/20'
              : 'text-slate-300 hover:bg-white/5 hover:text-white'
          }`}
        >
          <Flame className="h-4 w-4" />
          <span>مپ‌های فعال الان</span>
          {activeList.length > 0 && (
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] font-black ${
                phase === 'active'
                  ? 'bg-[#0A0E1A]/15 text-[#0A0E1A]'
                  : 'bg-white/10 text-slate-300'
              }`}
            >
              {toPersianDigits(activeList.length)}
            </span>
          )}
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={phase === 'upcoming'}
          onClick={() => setPhase('upcoming')}
          className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-extrabold transition-all active:scale-[0.98] sm:text-sm ${
            phase === 'upcoming'
              ? 'bg-[#22D3EE] text-[#0A0E1A] shadow-md shadow-[#22D3EE]/20'
              : 'text-slate-300 hover:bg-white/5 hover:text-white'
          }`}
        >
          <CalendarClock className="h-4 w-4" />
          <span>مپ‌های بعدی</span>
          {upcomingList.length > 0 && (
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] font-black ${
                phase === 'upcoming'
                  ? 'bg-[#0A0E1A]/15 text-[#0A0E1A]'
                  : 'bg-white/10 text-slate-300'
              }`}
            >
              {toPersianDigits(upcomingList.length)}
            </span>
          )}
        </button>
      </div>

      {/* Horizontally scrollable mode filter pills */}
      <div
        role="group"
        aria-label="فیلتر حالت بازی"
        className="pill-scroller -mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1"
      >
        {MODE_FILTER_PILLS.map((pill) => {
          const isSelected = selectedMode === pill.id;
          return (
            <button
              key={pill.id}
              type="button"
              onClick={() => setSelectedMode(pill.id)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all active:scale-95 ${
                isSelected
                  ? 'bg-white text-[#0A0E1A] shadow-sm'
                  : 'border border-white/10 bg-[#131A2E] text-slate-300 hover:border-white/25 hover:text-white'
              }`}
            >
              {pill.label}
            </button>
          );
        })}
      </div>

      {/* Content states */}
      {loading && currentList.length === 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <MapCardSkeleton key={idx} />
          ))}
        </div>
      ) : error && currentList.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-rose-500/25 bg-[#131A2E] px-6 py-14 text-center">
          <p className="text-sm font-bold text-rose-300">{error}</p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#FACC15] px-4 py-2 text-xs font-extrabold text-[#0A0E1A] transition hover:bg-[#fde047] active:scale-95"
          >
            <RefreshCw className="h-4 w-4" />
            تلاش مجدد
          </button>
        </div>
      ) : filteredEvents.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-[#131A2E] px-6 py-14 text-center">
          <p className="text-sm font-bold text-slate-200">
            مپی برای این فیلتر پیدا نشد.
          </p>
          <button
            type="button"
            onClick={() => setSelectedMode('all')}
            className="mt-3 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-[#22D3EE] transition hover:bg-white/10"
          >
            نمایش همه حالت‌ها
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map((ev) => (
            <MapCard
              key={ev.uid}
              event={ev}
              phase={phase}
              nowMs={nowMs}
              onOpenLightbox={setLightboxEvent}
              onOpenComps={setCompsEvent}
            />
          ))}
        </div>
      )}

      {/* Full-screen zoomable lightbox */}
      <MapLightbox
        event={lightboxEvent}
        onClose={() => setLightboxEvent(null)}
      />

      {/* Winning Comps Drawer/Modal */}
      <MapCompsModal
        event={compsEvent}
        brawlerIndex={brawlerIndex}
        onClose={() => setCompsEvent(null)}
        onOpenDraftAssistant={onOpenDraftAssistant}
      />
    </section>
  );
}
