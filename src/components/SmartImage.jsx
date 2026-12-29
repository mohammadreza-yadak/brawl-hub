import { useEffect, useState } from 'react';

function getProxyFallbackUrl(src) {
  if (!src || typeof src !== 'string') return null;
  if (typeof window === 'undefined') return null;
  const host = window.location.hostname;
  const isLocal = host === 'localhost' || host === '127.0.0.1';
  if (isLocal && src.startsWith('https://cdn.brawlify.com/')) {
    return src.replace('https://cdn.brawlify.com', '/cdn/brawlify');
  }
  return null;
}

/**
 * Loads Brawlify CDN images directly first for best speed & zero proxy limits,
 * and automatically falls back to the local /cdn/brawlify proxy if direct CDN
 * access is blocked on the user's network.
 */
export default function SmartImage({
  src,
  alt = '',
  className = '',
  fallback = null,
  onClick,
  style,
  loading = 'lazy',
}) {
  const [currentSrc, setCurrentSrc] = useState(src || '');
  const [usedFallback, setUsedFallback] = useState(false);
  const [failed, setFailed] = useState(!src);

  useEffect(() => {
    setCurrentSrc(src || '');
    setUsedFallback(false);
    setFailed(!src);
  }, [src]);

  if (failed || !currentSrc) {
    return fallback;
  }

  const handleError = () => {
    if (!usedFallback) {
      const proxyUrl = getProxyFallbackUrl(src);
      if (proxyUrl && proxyUrl !== currentSrc) {
        setUsedFallback(true);
        setCurrentSrc(proxyUrl);
        return;
      }
    }
    setFailed(true);
  };

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      onError={handleError}
      onClick={onClick}
      style={style}
      className={className}
    />
  );
}
