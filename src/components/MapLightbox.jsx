import { useEffect, useRef, useState } from 'react';
import { X, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import SmartImage from './SmartImage';
import { getModeLabelFa } from '../utils/localization';
import { attachDialogLightDismissFallback } from '../utils/dialogFallback';

export default function MapLightbox({ event, onClose }) {
  const dialogRef = useRef(null);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (event) {
      setZoom(1);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [event]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    return attachDialogLightDismissFallback(dialog);
  }, []);

  if (!event) {
    return <dialog ref={dialogRef} closedby="any" aria-label="پیش‌نمایش نقشه" />;
  }

  const mode = event?.map?.gameMode;
  const modeColor = mode?.color || '#22D3EE';
  const mapName = event?.map?.name || 'نقشه';

  const handleZoomIn = () => setZoom((z) => Math.min(2.5, Number((z + 0.35).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(1, Number((z - 0.35).toFixed(2))));
  const handleReset = () => setZoom(1);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      onClose={onClose}
      aria-labelledby="lightbox-map-title"
      className="w-[min(94vw,42rem)] overflow-visible rounded-3xl"
    >
      <div className="flex max-h-[90dvh] flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#10172A] shadow-2xl">
        {/* Top bar */}
        <div
          className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3"
          style={{ borderTop: `3px solid ${modeColor}` }}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            {mode?.imageUrl && (
              <SmartImage
                src={mode.imageUrl}
                alt={mode?.name || ''}
                loading="eager"
                className="h-8 w-8 shrink-0 object-contain"
              />
            )}
            <div className="min-w-0">
              <h1
                id="lightbox-map-title"
                className="truncate text-base font-black text-white"
              >
                {mapName}
              </h1>
              <p className="text-xs font-semibold" style={{ color: modeColor }}>
                {getModeLabelFa(mode?.name)} • {mode?.name}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="بستن پیش‌نمایش نقشه"
            autoFocus
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition hover:bg-white/15 active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Zoomable map viewport */}
        <div className="custom-scroll relative flex-1 overflow-auto bg-[#070B14] p-4">
          <div className="flex min-h-[300px] items-center justify-center">
            <SmartImage
              src={event?.map?.imageUrl}
              alt={`نقشه کامل ${mapName}`}
              loading="eager"
              onClick={() => setZoom((z) => (z > 1 ? 1 : 1.75))}
              style={{
                transform: `scale(${zoom})`,
                transformOrigin: 'center center',
              }}
              className="max-h-[62dvh] w-auto cursor-zoom-in rounded-2xl object-contain transition-transform duration-200 select-none"
              fallback={
                <div className="py-16 text-sm text-slate-400">تصویر نقشه در دسترس نیست</div>
              }
            />
          </div>
        </div>

        {/* Zoom controls */}
        <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-[#131A2E] px-4 py-3">
          <span className="text-xs text-slate-400">
            برای بزرگ‌نمایی روی نقشه کلیک کنید
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={zoom <= 1}
              aria-label="کوچک‌نمایی"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-200 transition hover:bg-white/15 disabled:opacity-40"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="tabular-nums-ltr min-w-[3rem] text-center text-xs font-bold text-[#22D3EE]">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={handleZoomIn}
              disabled={zoom >= 2.5}
              aria-label="بزرگ‌نمایی"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-200 transition hover:bg-white/15 disabled:opacity-40"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              disabled={zoom === 1}
              aria-label="بازنشانی بزرگ‌نمایی"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-200 transition hover:bg-white/15 disabled:opacity-40"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
