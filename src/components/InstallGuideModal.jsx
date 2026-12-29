import { useEffect, useRef } from 'react';
import { X, Download, Smartphone, Share, PlusSquare } from 'lucide-react';
import { attachDialogLightDismissFallback } from '../utils/dialogFallback';

function detectIsIOS() {
  if (typeof navigator === 'undefined') return false;
  return (
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );
}

export default function InstallGuideModal({ open, onClose }) {
  const dialogRef = useRef(null);
  const isIOS = detectIsIOS();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    return attachDialogLightDismissFallback(dialog);
  }, []);

  if (!open) {
    return <dialog ref={dialogRef} closedby="any" aria-label="راهنمای نصب اپلیکیشن" />;
  }

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      onClose={onClose}
      aria-labelledby="install-guide-title"
      className="w-[min(92vw,26rem)] overflow-visible rounded-3xl"
    >
      <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#131A2E] p-5 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FACC15]/15 text-[#FACC15]">
              <Download className="h-5 w-5" />
            </div>
            <div>
              <h1 id="install-guide-title" className="text-base font-black text-white">
                نصب براول هاب روی گوشی
              </h1>
              <p className="text-xs text-slate-400">
                اجرا مانند اپلیکیشن بومی (تمام‌صفحه و آفلاین)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="بستن"
            autoFocus
            className="flex h-8 w-8 select-none items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:bg-white/15"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-xs leading-6 text-slate-200">
          {/* iOS Safari card (prioritized when on iOS) */}
          <div
            className={`rounded-2xl border p-3.5 ${
              isIOS
                ? 'border-[#FACC15]/45 bg-[#FACC15]/10'
                : 'border-white/10 bg-[#0A0E1A]/70'
            }`}
          >
            <p className="flex items-center gap-1.5 font-extrabold text-[#FACC15]">
              <Share className="h-3.5 w-3.5" />
              آیفون و آیپد (Safari)
            </p>
            <ol className="mt-1.5 space-y-1 text-slate-300">
              <li>
                ۱. دکمه <strong>Share</strong> (اشتراک‌گذاری) در پایین صفحه را لمس کن.
              </li>
              <li className="flex items-center gap-1">
                <span>۲. گزینه</span>
                <PlusSquare className="inline h-3.5 w-3.5 text-[#FACC15]" />
                <strong>Add to Home Screen</strong>
                <span>را انتخاب و تایید کن.</span>
              </li>
            </ol>
          </div>

          {/* Android Chrome card */}
          <div
            className={`rounded-2xl border p-3.5 ${
              !isIOS
                ? 'border-[#22D3EE]/35 bg-[#22D3EE]/8'
                : 'border-white/10 bg-[#0A0E1A]/70'
            }`}
          >
            <p className="flex items-center gap-1.5 font-extrabold text-[#22D3EE]">
              <Smartphone className="h-3.5 w-3.5" />
              اندروید (Chrome)
            </p>
            <p className="mt-1 text-slate-300">
              از منوی سه‌نقطه بالای مرورگر گزینه <strong>Install app</strong> یا{' '}
              <strong>Add to Home screen</strong> را بزنید.
            </p>
          </div>
        </div>
      </div>
    </dialog>
  );
}
