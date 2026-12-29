import { useEffect, useRef, useState } from 'react';
import {
  X,
  Info,
  Trash2,
  Download,
  CheckCircle2,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { attachDialogLightDismissFallback } from '../utils/dialogFallback';

export default function SettingsModal({
  open,
  onClose,
  onClearCacheAndRefresh,
  isInstalled,
  canInstall,
  onInstallClick,
}) {
  const dialogRef = useRef(null);
  const [clearing, setClearing] = useState(false);
  const [cleared, setCleared] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      setCleared(false);
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    return attachDialogLightDismissFallback(dialog);
  }, []);

  if (!open) {
    return <dialog ref={dialogRef} closedby="any" aria-label="تنظیمات و درباره برنامه" />;
  }

  const handleClear = async () => {
    if (clearing) return;
    setClearing(true);
    try {
      await onClearCacheAndRefresh?.();
      setCleared(true);
    } finally {
      setClearing(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      onClose={onClose}
      aria-labelledby="settings-modal-title"
      className="w-[min(93vw,28rem)] overflow-visible rounded-3xl"
    >
      <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#131A2E] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#0D1324] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FACC15]/15 text-[#FACC15]">
              <Info className="h-5 w-5" />
            </div>
            <div>
              <h1 id="settings-modal-title" className="text-base font-black text-white">
                تنظیمات و درباره براول هاب
              </h1>
              <span className="text-[11px] font-bold text-[#22D3EE]">
                براول هاب v1.0 • نسخه کامل فارسی
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="بستن تنظیمات"
            autoFocus
            className="flex h-8 w-8 select-none items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:bg-white/15"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-4 p-5 text-xs leading-6 text-slate-300">
          {/* Summary */}
          <div className="rounded-2xl border border-white/10 bg-[#0A0E1A]/75 p-3.5">
            <h2 className="flex items-center gap-1.5 text-xs font-black text-white">
              <Sparkles className="h-3.5 w-3.5 text-[#FACC15]" />
              امکانات فعال در نسخه ۱.۰
            </h2>
            <ul className="mt-2 space-y-1 text-[11px] text-slate-300">
              <li>• مپ‌های لایو با تایمر زنده، پیش‌نمایش تمام‌صفحه و ترکیب‌های برنده</li>
              <li>• دستیار رنکد (۳ سطح رنک)، بن‌ها و دستیار سریع کانترپیک</li>
              <li>• پروفایل حرفه‌ای براولرها با بیلد برتر، هایپرشارژ، نکات و مچ‌آپ</li>
              <li>• آرشیو امنیتی استار پارک، خط زمانی، پرونده‌های محرمانه و کوییز</li>
            </ul>
          </div>

          {/* Actions */}
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={handleClear}
              disabled={clearing}
              className="flex w-full select-none items-center justify-center gap-2 rounded-2xl border border-[#22D3EE]/35 bg-[#22D3EE]/12 px-4 py-2.5 text-xs font-extrabold text-[#22D3EE] transition hover:bg-[#22D3EE]/20 active:scale-[0.98] disabled:opacity-60"
            >
              {cleared ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span className="text-emerald-300">کش پاک شد و اطلاعات تازه دریافت شد</span>
                </>
              ) : (
                <>
                  <Trash2 className="h-4 w-4" />
                  <span>
                    {clearing
                      ? 'در حال پاک‌سازی و دریافت مجدد...'
                      : 'پاک‌سازی کش و دریافت اطلاعات تازه'}
                  </span>
                </>
              )}
            </button>

            {!isInstalled && (
              <button
                type="button"
                onClick={() => {
                  dialogRef.current?.close();
                  onInstallClick?.();
                }}
                className={`flex w-full select-none items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-black transition active:scale-[0.98] ${
                  canInstall
                    ? 'bg-[#FACC15] text-[#0A0E1A] hover:bg-[#fde047]'
                    : 'border border-[#FACC15]/35 bg-[#FACC15]/10 text-[#FACC15] hover:bg-[#FACC15]/20'
                }`}
              >
                <Download className="h-4 w-4" />
                <span>نصب براول هاب روی گوشی (PWA)</span>
              </button>
            )}
          </div>

          {/* Fan Content Disclaimer */}
          <div className="rounded-2xl border border-white/8 bg-[#0A0E1A]/50 p-3 text-[11px] leading-5 text-slate-400">
            <p className="flex items-center gap-1.5 font-extrabold text-slate-300">
              <ShieldAlert className="h-3.5 w-3.5 text-amber-400" />
              سلب مسئولیت (Fan Content)
            </p>
            <p className="mt-1">
              این برنامه یک پروژه غیررسمی و ساخته‌شده توسط طرفداران است و هیچ وابستگی، تایید یا حمایت رسمی از سوی شرکت Supercell ندارد. تمام نام‌ها، تصاویر و دارایی‌های بازی متعلق به Supercell هستند.
            </p>
          </div>
        </div>
      </div>
    </dialog>
  );
}
