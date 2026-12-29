/**
 * Light-dismiss fallback for native <dialog closedby="any"> on browsers
 * that do not yet implement HTMLDialogElement.prototype.closedBy (e.g. Safari).
 */
export function attachDialogLightDismissFallback(dialogEl) {
  if (!dialogEl || typeof window === 'undefined') return () => {};
  if ('closedBy' in HTMLDialogElement.prototype) return () => {};

  const isOutside = (e) => {
    const rect = dialogEl.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  let pressedOutside = false;

  const onPointerDown = (e) => {
    pressedOutside = isOutside(e);
  };

  const onPointerUp = (e) => {
    if (pressedOutside && isOutside(e)) {
      dialogEl.close();
    }
    pressedOutside = false;
  };

  dialogEl.addEventListener('pointerdown', onPointerDown);
  dialogEl.addEventListener('pointerup', onPointerUp);

  return () => {
    dialogEl.removeEventListener('pointerdown', onPointerDown);
    dialogEl.removeEventListener('pointerup', onPointerUp);
  };
}
