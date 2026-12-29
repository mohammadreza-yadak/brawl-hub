import { useState } from 'react';
import { HelpCircle, CheckCircle2, XCircle, RotateCcw, Award, ArrowLeft } from 'lucide-react';
import { LORE_QUIZ } from '../data/starrParkLore';
import { toPersianDigits } from '../utils/localization';

function getRankTitle(score, total) {
  if (score >= total - 1) return { title: 'مامور ارشد استار پارک', color: '#FACC15' };
  if (score >= Math.ceil(total * 0.6)) return { title: 'کارآگاه نوارهای CCTV', color: '#22D3EE' };
  if (score >= Math.ceil(total * 0.35)) return { title: 'بازدیدکننده مشکوک', color: '#c084fc' };
  return { title: 'تازه‌وارد فروشگاه هدیه', color: '#94a3b8' };
}

export default function StarrQuizCard() {
  const [step, setStep] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const total = LORE_QUIZ.length;
  const current = LORE_QUIZ[step];

  const handleSelect = (idx) => {
    if (selectedIdx !== null || !current) return;
    setSelectedIdx(idx);
    if (idx === current.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (step + 1 >= total) {
      setFinished(true);
    } else {
      setStep((s) => s + 1);
      setSelectedIdx(null);
    }
  };

  const handleRestart = () => {
    setStep(0);
    setSelectedIdx(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const rank = getRankTitle(score, total);
    return (
      <div className="rounded-3xl border border-[#FACC15]/35 bg-gradient-to-b from-[#1A2138] to-[#131A2E] p-5 text-center sm:p-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#FACC15]/40 bg-[#FACC15]/15 text-[#FACC15]">
          <Award className="h-8 w-8" />
        </div>
        <h3 className="mt-4 text-lg font-black text-white">پایان آزمون دانش استار پارک</h3>
        <p className="mt-1.5 text-sm font-extrabold" style={{ color: rank.color }}>
          رتبه شما: {rank.title}
        </p>
        <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0A0E1A]/80 px-4 py-1.5 text-sm font-black text-white">
          <span>امتیاز نهایی:</span>
          <span className="text-[#FACC15]">
            {toPersianDigits(score)} از {toPersianDigits(total)}
          </span>
        </div>
        <div className="mt-5">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex select-none items-center gap-2 rounded-xl bg-[#FACC15] px-5 py-2.5 text-xs font-black text-[#0A0E1A] shadow-md shadow-[#FACC15]/20 transition hover:bg-[#fde047] active:scale-95"
          >
            <RotateCcw className="h-4 w-4" />
            شروع مجدد
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-[#A855F7]/35 bg-[#131A2E] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#A855F7]/20 text-[#d8b4fe]">
            <HelpCircle className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-sm font-black text-white sm:text-base">
              آزمون دانش استار پارک
            </h3>
            <p className="text-[11px] font-medium text-slate-400">
              سوال {toPersianDigits(step + 1)} از {toPersianDigits(total)}
            </p>
          </div>
        </div>

        <span className="rounded-full border border-[#FACC15]/30 bg-[#FACC15]/12 px-3 py-1 text-xs font-extrabold text-[#FACC15]">
          امتیاز: {toPersianDigits(score)}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-l from-[#FACC15] to-[#A855F7] transition-all duration-300"
          style={{ width: `${((step + (selectedIdx !== null ? 1 : 0)) / total) * 100}%` }}
        />
      </div>

      {/* Question */}
      <p className="mt-4 text-sm leading-7 font-extrabold text-white">
        {current.question}
      </p>

      {/* Options */}
      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {current.options.map((opt, idx) => {
          const isPicked = selectedIdx === idx;
          const isCorrect = idx === current.correctIndex;
          const answered = selectedIdx !== null;

          let btnClass =
            'border-white/10 bg-[#0A0E1A]/75 text-slate-200 hover:border-[#22D3EE]/50 hover:text-white';
          if (answered) {
            if (isCorrect) {
              btnClass = 'border-emerald-400/60 bg-emerald-500/15 text-emerald-100';
            } else if (isPicked) {
              btnClass = 'border-rose-400/60 bg-rose-500/15 text-rose-100';
            } else {
              btnClass = 'border-white/5 bg-[#0A0E1A]/40 text-slate-500';
            }
          }

          return (
            <button
              key={opt}
              type="button"
              disabled={answered}
              onClick={() => handleSelect(idx)}
              className={`flex select-none items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 text-right text-xs font-bold transition active:scale-[0.98] disabled:cursor-default sm:text-sm ${btnClass}`}
            >
              <span>{opt}</span>
              {answered && isCorrect && (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              )}
              {answered && isPicked && !isCorrect && (
                <XCircle className="h-4 w-4 shrink-0 text-rose-400" />
              )}
            </button>
          );
        })}
      </div>

      {/* Feedback & Next */}
      {selectedIdx !== null && (
        <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0A0E1A]/80 p-3.5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-6 text-slate-200">
            <strong
              className={
                selectedIdx === current.correctIndex
                  ? 'text-emerald-300'
                  : 'text-rose-300'
              }
            >
              {selectedIdx === current.correctIndex ? 'آفرین، درست بود! ' : 'اشتباه بود! '}
            </strong>
            {current.explanation}
          </p>

          <button
            type="button"
            onClick={handleNext}
            className="inline-flex shrink-0 select-none items-center justify-center gap-1.5 rounded-xl bg-[#22D3EE] px-4 py-2 text-xs font-black text-[#0A0E1A] transition hover:brightness-110 active:scale-95"
          >
            <span>{step + 1 >= total ? 'مشاهده نتیجه' : 'سوال بعدی'}</span>
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
