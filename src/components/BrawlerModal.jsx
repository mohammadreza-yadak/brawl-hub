import { useEffect, useMemo, useRef, useState } from 'react';
import {
  X,
  Zap,
  Star,
  Shield,
  Flame,
  Settings2,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Swords,
  ArrowUpLeft,
  Award,
} from 'lucide-react';
import SmartImage from './SmartImage';
import { getBrawlerGuide, TIER_STYLES } from '../data/brawlerGuides';
import { getBrawlerMatchups } from '../data/countersData';
import { getGearLabelFa } from '../data/metaData';
import { findTrioByBrawler } from '../data/starrParkLore';
import { normalizeKey } from '../utils/brawlerMatcher';
import {
  getClassLabelFa,
  getRarityColor,
  getRarityLabelFa,
  toPersianDigits,
} from '../utils/localization';
import { attachDialogLightDismissFallback } from '../utils/dialogFallback';

const MODAL_TABS = [
  { id: 'build', label: 'بیلد و هایپرشارژ', icon: Zap },
  { id: 'tips', label: 'نکات و سبک بازی', icon: Lightbulb },
  { id: 'matchups', label: 'مچ‌آپ و کانترها', icon: Swords },
];

const DIFFICULTY_STYLES = {
  آسان: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200',
  متوسط: 'border-amber-400/35 bg-amber-500/15 text-amber-200',
  سخت: 'border-rose-400/35 bg-rose-500/15 text-rose-200',
};

function isRecommendedAbility(abilityName, recommendedName) {
  if (!abilityName || !recommendedName) return false;
  const a = normalizeKey(abilityName);
  const r = normalizeKey(recommendedName);
  return a === r || a.includes(r) || r.includes(a);
}

function AbilityRow({ item, accentColor, fallbackIcon: FallbackIcon, isBest }) {
  return (
    <div
      className={`flex items-start gap-3 rounded-2xl border p-3 transition-colors ${
        isBest
          ? 'border-[#FACC15]/50 bg-[#FACC15]/8 shadow-sm shadow-[#FACC15]/10'
          : 'border-white/10 bg-[#0A0E1A]/70'
      }`}
    >
      <div
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#131A2E] p-1.5"
        style={{ boxShadow: `0 0 18px -8px ${accentColor}` }}
      >
        <SmartImage
          src={item?.imageUrl}
          alt={item?.name || ''}
          loading="eager"
          className="h-full w-full object-contain"
          fallback={<FallbackIcon className="h-5 w-5" style={{ color: accentColor }} />}
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <h3 className="text-sm font-extrabold text-white">{item?.name}</h3>
          {isBest && (
            <span className="inline-flex items-center gap-1 rounded-md bg-[#FACC15] px-2 py-0.5 text-[10px] font-black text-[#0A0E1A]">
              <Award className="h-3 w-3" />
              پیشنهاد برتر
            </span>
          )}
        </div>
        {item?.description && (
          <p dir="auto" className="mt-1 text-xs leading-relaxed text-slate-300">
            {item.description}
          </p>
        )}
      </div>
    </div>
  );
}

export default function BrawlerModal({
  brawler,
  brawlerIndex,
  onSelectBrawler,
  onOpenTrio,
  onClose,
}) {
  const dialogRef = useRef(null);
  const bodyRef = useRef(null);
  const [activeTab, setActiveTab] = useState('build');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (brawler) {
      setActiveTab('build');
      if (bodyRef.current) bodyRef.current.scrollTop = 0;
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [brawler]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    return attachDialogLightDismissFallback(dialog);
  }, []);

  const guide = useMemo(() => getBrawlerGuide(brawler), [brawler]);
  const matchups = useMemo(
    () => getBrawlerMatchups(brawler, brawlerIndex),
    [brawler, brawlerIndex]
  );
  const memberTrio = useMemo(
    () => findTrioByBrawler(brawler?.name),
    [brawler?.name]
  );

  if (!brawler || !guide) {
    return <dialog ref={dialogRef} closedby="any" aria-label="جزئیات براولر" />;
  }

  const rarityColor = getRarityColor(brawler?.rarity?.name, brawler?.rarity?.color);
  const rarityFa = getRarityLabelFa(brawler?.rarity?.name);
  const classFa = getClassLabelFa(brawler?.class?.name);
  const tierStyle = TIER_STYLES[guide.tier] || TIER_STYLES.B;
  const diffStyle = DIFFICULTY_STYLES[guide.difficulty] || DIFFICULTY_STYLES.متوسط;

  const gadgets = brawler?.gadgets || [];
  const starPowers = brawler?.starPowers || [];

  const handleJumpToBrawler = (targetObj) => {
    if (!targetObj || !onSelectBrawler) return;
    onSelectBrawler(targetObj);
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      onClose={onClose}
      aria-labelledby="brawler-modal-title"
      className="w-[min(95vw,42rem)] overflow-visible rounded-3xl"
    >
      <div className="flex max-h-[90dvh] flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#131A2E] shadow-2xl">
        {/* Crisp Hero Header */}
        <div
          className="relative flex items-center gap-3.5 border-b border-white/10 px-4 pt-4 pb-3.5 sm:gap-4 sm:px-5 sm:pt-5 sm:pb-4"
          style={{
            background: `linear-gradient(135deg, ${rarityColor}22 0%, rgba(19,26,46,0.97) 65%)`,
          }}
        >
          <div
            className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 bg-[#0A0E1A] p-1 shadow-lg sm:h-22 sm:w-22"
            style={{
              borderColor: rarityColor,
              boxShadow: `0 0 28px -8px ${rarityColor}`,
            }}
          >
            <SmartImage
              src={brawler?.imageUrl}
              alt={brawler.name}
              loading="eager"
              className="h-full w-full rounded-xl object-cover"
              fallback={
                <div className="flex h-full w-full items-center justify-center text-slate-500">
                  <Shield className="h-8 w-8" />
                </div>
              }
            />
          </div>

          <div className="min-w-0 flex-1 pl-9">
            <div className="flex flex-wrap items-center gap-2">
              <h1
                id="brawler-modal-title"
                className="truncate text-xl font-black text-white sm:text-2xl"
              >
                {brawler.name}
              </h1>
              <span
                className={`inline-flex items-center rounded-lg px-2 py-0.5 text-[11px] font-black ${tierStyle.bg} ${tierStyle.glow}`}
              >
                {tierStyle.label}
              </span>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <span
                className="inline-flex items-center rounded-lg px-2 py-0.5 text-[11px] font-extrabold text-[#0A0E1A]"
                style={{ backgroundColor: rarityColor }}
              >
                {rarityFa}
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#0A0E1A]/75 px-2 py-0.5 text-[11px] font-bold text-slate-200">
                <Shield className="h-3 w-3 text-[#22D3EE]" />
                {classFa}
              </span>
              <span
                className={`inline-flex items-center rounded-lg border px-2 py-0.5 text-[11px] font-bold ${diffStyle}`}
              >
                سختی: {guide.difficulty}
              </span>
              {memberTrio && onOpenTrio && (
                <button
                  type="button"
                  onClick={() => {
                    dialogRef.current?.close();
                    onOpenTrio(memberTrio);
                  }}
                  className="inline-flex select-none items-center gap-1 rounded-lg border px-2 py-0.5 text-[11px] font-extrabold transition hover:brightness-110 active:scale-95"
                  style={{
                    borderColor: `${memberTrio.color}66`,
                    backgroundColor: `${memberTrio.color}1F`,
                    color: memberTrio.color,
                  }}
                >
                  <span aria-hidden="true">{memberTrio.icon}</span>
                  <span>عضو سه‌گانه {memberTrio.areaEn}</span>
                </button>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="بستن جزئیات براولر"
            autoFocus
            className="absolute top-3.5 left-3.5 flex h-9 w-9 select-none items-center justify-center rounded-xl border border-white/10 bg-[#0A0E1A]/75 text-slate-200 transition hover:bg-white/15 active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* 3 Clean Internal Tabs */}
        <div
          role="tablist"
          aria-label="بخش‌های پروفایل براولر"
          className="grid grid-cols-3 gap-1 border-b border-white/10 bg-[#0D1324] p-1.5"
        >
          {MODAL_TABS.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (bodyRef.current) bodyRef.current.scrollTop = 0;
                }}
                className={`flex select-none items-center justify-center gap-1.5 rounded-xl px-2 py-2 text-[11px] font-extrabold transition-all active:scale-[0.98] sm:text-xs ${
                  isSelected
                    ? 'bg-[#1A2440] text-[#FACC15] ring-1 ring-[#FACC15]/35 shadow-sm'
                    : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Tab Body */}
        <div ref={bodyRef} className="custom-scroll flex-1 space-y-5 overflow-y-auto p-4 sm:p-5">
          {/* TAB 1: Build & Hypercharge */}
          {activeTab === 'build' && (
            <>
              {/* Recommended Gears + Build Reason */}
              <div className="rounded-2xl border border-[#22D3EE]/25 bg-[#0A0E1A]/70 p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="flex items-center gap-1.5 text-xs font-black text-[#22D3EE] sm:text-sm">
                    <Settings2 className="h-4 w-4" />
                    گیرهای پیشنهادی (Best Gears)
                  </h2>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(guide.bestBuild?.gears || []).map((gear) => (
                      <span
                        key={gear}
                        className="rounded-lg border border-[#A855F7]/40 bg-[#A855F7]/15 px-2.5 py-0.5 text-xs font-extrabold text-purple-200"
                      >
                        {getGearLabelFa(gear)}
                      </span>
                    ))}
                  </div>
                </div>
                {guide.bestBuild?.reason && (
                  <p className="mt-2 text-xs leading-6 text-slate-300">
                    {guide.bestBuild.reason}
                  </p>
                )}
              </div>

              {/* Hypercharge Card */}
              {guide.hypercharge?.hasHypercharge && (
                <div className="relative overflow-hidden rounded-2xl border border-[#A855F7]/50 bg-gradient-to-l from-[#A855F7]/20 via-[#1A1333] to-[#0D1324] p-4 shadow-lg shadow-[#A855F7]/15">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#A855F7]/25 text-[#d8b4fe]">
                        <Flame className="h-4 w-4" />
                      </span>
                      <div>
                        <span className="block text-[10px] font-extrabold text-purple-300">
                          هایپرشارژ (Hypercharge)
                        </span>
                        <h2 className="text-sm font-black text-white">
                          {guide.hypercharge.name}
                        </h2>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#A855F7]/40 bg-[#A855F7]/20 px-2.5 py-0.5 text-[10px] font-black text-purple-200">
                      <Sparkles className="h-3 w-3" />
                      فعال
                    </span>
                  </div>

                  {guide.hypercharge.effect && (
                    <p className="mt-2.5 text-xs leading-5 text-purple-100/90">
                      <strong className="text-white">اثر: </strong>
                      {guide.hypercharge.effect}
                    </p>
                  )}
                  {guide.hypercharge.bestUsage && (
                    <p className="mt-1.5 rounded-xl border border-white/10 bg-[#0A0E1A]/60 p-2.5 text-xs leading-5 text-slate-200">
                      <strong className="text-[#FACC15]">بهترین زمان فعال‌سازی: </strong>
                      {guide.hypercharge.bestUsage}
                    </p>
                  )}
                </div>
              )}

              {/* Gadgets */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h2 className="flex items-center gap-1.5 text-sm font-black text-white">
                    <Zap className="h-4 w-4 text-emerald-400" />
                    گجت‌ها (Gadgets)
                  </h2>
                  <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-bold text-emerald-300">
                    {toPersianDigits(gadgets.length)}
                  </span>
                </div>

                {gadgets.length > 0 ? (
                  <div className="grid grid-cols-1 gap-2.5">
                    {gadgets.map((g) => (
                      <AbilityRow
                        key={g.id}
                        item={g}
                        accentColor="#34d399"
                        fallbackIcon={Zap}
                        isBest={isRecommendedAbility(g?.name, guide.bestBuild?.gadget)}
                      />
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400">گجتی ثبت نشده است.</p>
                )}
              </div>

              {/* Star Powers */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h2 className="flex items-center gap-1.5 text-sm font-black text-white">
                    <Star className="h-4 w-4 text-[#FACC15]" />
                    استار پاورها (Star Powers)
                  </h2>
                  <span className="rounded-full bg-[#FACC15]/15 px-2 py-0.5 text-[11px] font-bold text-[#FACC15]">
                    {toPersianDigits(starPowers.length)}
                  </span>
                </div>

                {starPowers.length > 0 ? (
                  <div className="grid grid-cols-1 gap-2.5">
                    {starPowers.map((sp) => (
                      <AbilityRow
                        key={sp.id}
                        item={sp}
                        accentColor="#FACC15"
                        fallbackIcon={Star}
                        isBest={isRecommendedAbility(
                          sp?.name,
                          guide.bestBuild?.starPower
                        )}
                      />
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400">استار پاوری ثبت نشده است.</p>
                )}
              </div>
            </>
          )}

          {/* TAB 2: Tips & Playstyle */}
          {activeTab === 'tips' && (
            <>
              {/* Bio Description */}
              {brawler?.description && (
                <div className="rounded-2xl border border-white/10 bg-[#0A0E1A]/60 p-3.5">
                  <h2 className="mb-1.5 text-xs font-extrabold text-slate-400">
                    معرفی براولر
                  </h2>
                  <p dir="auto" className="text-xs leading-6 text-slate-200 sm:text-sm">
                    {brawler.description}
                  </p>
                </div>
              )}

              {/* Best Modes */}
              <div className="space-y-2">
                <h2 className="text-xs font-black text-white sm:text-sm">
                  بهترین مودها و مپ‌ها
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {(guide.bestModes || []).map((mode) => (
                    <span
                      key={mode}
                      className="rounded-xl border border-[#22D3EE]/30 bg-[#22D3EE]/12 px-3 py-1 text-xs font-bold text-cyan-100"
                    >
                      {mode}
                    </span>
                  ))}
                </div>
              </div>

              {/* Pros & Cons */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/8 p-3.5">
                  <h2 className="flex items-center gap-1.5 text-xs font-black text-emerald-300">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    نقاط قوت
                  </h2>
                  <ul className="mt-2.5 space-y-2 text-xs leading-5 text-slate-200">
                    {(guide.pros || []).map((pro, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-rose-400/25 bg-rose-500/8 p-3.5">
                  <h2 className="flex items-center gap-1.5 text-xs font-black text-rose-300">
                    <AlertTriangle className="h-4 w-4 text-rose-400" />
                    نقاط ضعف
                  </h2>
                  <ul className="mt-2.5 space-y-2 text-xs leading-5 text-slate-200">
                    {(guide.cons || []).map((con, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 3 Golden Pro Tips */}
              <div className="rounded-2xl border border-[#FACC15]/25 bg-[#0A0E1A]/75 p-4">
                <h2 className="flex items-center gap-1.5 text-sm font-black text-[#FACC15]">
                  <Lightbulb className="h-4 w-4" />
                  ۳ نکته طلایی برای حرفه‌ای بازی کردن
                </h2>
                <ol className="mt-3 space-y-2.5">
                  {(guide.proTips || []).map((tip, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 rounded-xl border border-white/8 bg-[#131A2E] p-2.5 text-xs leading-6 text-slate-200"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#FACC15]/20 text-xs font-black text-[#FACC15]">
                        {toPersianDigits(idx + 1)}
                      </span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </>
          )}

          {/* TAB 3: Matchups & Counters */}
          {activeTab === 'matchups' && (
            <>
              <p className="text-[11px] font-semibold text-slate-400">
                روی هر براولر بزن تا مستقیم وارد پروفایل کامل و بیلدش شوی.
              </p>

              {/* Strong Against */}
              <div className="space-y-2.5">
                <h2 className="flex items-center gap-1.5 text-sm font-black text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  قوی در برابر (Strong Against)
                </h2>
                <div className="grid grid-cols-1 gap-2">
                  {matchups.strongAgainst.map((item) => (
                    <button
                      key={`strong-${item.name}`}
                      type="button"
                      disabled={!item.brawlerObj || !onSelectBrawler}
                      onClick={() => handleJumpToBrawler(item.brawlerObj)}
                      className="group flex select-none items-center gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-500/6 p-2.5 text-right transition hover:border-emerald-400/50 hover:bg-emerald-500/12 active:scale-[0.98] disabled:cursor-default"
                    >
                      <div
                        className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border-2 bg-[#0A0E1A]"
                        style={{ borderColor: item.rarityColor }}
                      >
                        <SmartImage
                          src={item.imageUrl}
                          alt={item.name}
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
                        <span className="block text-sm font-black text-white">
                          {item.name}
                        </span>
                        <p className="mt-0.5 text-xs leading-5 text-slate-300">
                          {item.reason}
                        </p>
                      </div>
                      {item.brawlerObj && onSelectBrawler && (
                        <ArrowUpLeft className="h-4 w-4 shrink-0 text-emerald-300 opacity-70 transition group-hover:opacity-100" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Countered By */}
              <div className="space-y-2.5">
                <h2 className="flex items-center gap-1.5 text-sm font-black text-rose-300">
                  <AlertTriangle className="h-4 w-4 text-rose-400" />
                  کانترهای مستقیم (Countered By)
                </h2>
                <div className="grid grid-cols-1 gap-2">
                  {matchups.counteredBy.map((item) => (
                    <button
                      key={`counter-${item.name}`}
                      type="button"
                      disabled={!item.brawlerObj || !onSelectBrawler}
                      onClick={() => handleJumpToBrawler(item.brawlerObj)}
                      className="group flex select-none items-center gap-3 rounded-2xl border border-rose-400/20 bg-rose-500/6 p-2.5 text-right transition hover:border-rose-400/50 hover:bg-rose-500/12 active:scale-[0.98] disabled:cursor-default"
                    >
                      <div
                        className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border-2 bg-[#0A0E1A]"
                        style={{ borderColor: item.rarityColor }}
                      >
                        <SmartImage
                          src={item.imageUrl}
                          alt={item.name}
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
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-black text-white">
                            {item.name}
                          </span>
                          {item.score && (
                            <span className="rounded-md bg-rose-500/20 px-1.5 py-0.5 text-[10px] font-black text-rose-200">
                              قدرت کانتر {toPersianDigits(item.score)}٪
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs leading-5 text-slate-300">
                          {item.reason}
                        </p>
                      </div>
                      {item.brawlerObj && onSelectBrawler && (
                        <ArrowUpLeft className="h-4 w-4 shrink-0 text-rose-300 opacity-70 transition group-hover:opacity-100" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}
