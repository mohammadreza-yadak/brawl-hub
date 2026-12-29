import { toPersianDigits } from './localization';

export function getCountdownParts(targetIso, nowMs = Date.now()) {
  if (!targetIso) {
    return {
      formatted: '--:--:--',
      isExpired: true,
      totalSeconds: 0,
      days: 0,
    };
  }

  const targetMs = new Date(targetIso).getTime();
  if (Number.isNaN(targetMs)) {
    return {
      formatted: '--:--:--',
      isExpired: true,
      totalSeconds: 0,
      days: 0,
    };
  }

  const diffMs = Math.max(0, targetMs - nowMs);
  const totalSeconds = Math.floor(diffMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const pad = (n) => String(n).padStart(2, '0');
  const formatted = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;

  return {
    formatted,
    isExpired: diffMs <= 0,
    totalSeconds,
    days: Math.floor(hours / 24),
  };
}

export function formatLastUpdatedFa(timestampMs) {
  if (!timestampMs) return '';
  const diffSec = Math.max(0, Math.floor((Date.now() - timestampMs) / 1000));
  if (diffSec < 45) return 'همین الان';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${toPersianDigits(diffMin)} دقیقه پیش`;
  const diffHours = Math.floor(diffMin / 60);
  return `${toPersianDigits(diffHours)} ساعت پیش`;
}
