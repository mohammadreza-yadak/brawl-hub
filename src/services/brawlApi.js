import { RARITY_META } from '../utils/localization';
import brawlersFa from '../data/brawlersFa.json';

const DIRECT_API_BASE = 'https://api.brawlapi.com/v1';
const PROXY_API_BASE = '/api/brawlapi';
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

const CACHE_KEYS = {
  EVENTS: 'brawlhub_cache_events_v7',
  BRAWLERS: 'brawlhub_cache_brawlers_v7',
  MAPS: 'brawlhub_cache_ranked_maps_v1',
};

export function clearBrawlCache() {
  try {
    Object.values(CACHE_KEYS).forEach((key) => localStorage.removeItem(key));
    const extraKeys = [];
    for (let i = 0; i < localStorage.length; i += 1) {
      const k = localStorage.key(i);
      if (k && k.startsWith('brawlhub_cache_')) extraKeys.push(k);
    }
    extraKeys.forEach((k) => localStorage.removeItem(k));
  } catch {
    // Ignore storage access errors
  }
}

function isLocalProxyEnvironment() {
  if (typeof window === 'undefined') return false;
  if (window.Capacitor?.isNativePlatform?.()) return false;
  const host = window.location.hostname;
  const port = window.location.port;
  return (host === 'localhost' || host === '127.0.0.1') && Boolean(port);
}

function resolveAssetUrl(url) {
  if (!url || typeof url !== 'string') return '';
  return url;
}

async function fetchBrawlJson(endpoint) {
  const urls = isLocalProxyEnvironment()
    ? [`${PROXY_API_BASE}${endpoint}`, `${DIRECT_API_BASE}${endpoint}`]
    : [`${DIRECT_API_BASE}${endpoint}`, `${PROXY_API_BASE}${endpoint}`];

  let lastErr = null;
  for (const url of urls) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error('Non-JSON response');
      }
      return await res.json();
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error('Network error');
}

function readCache(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !parsed.timestamp) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(key, payload) {
  try {
    localStorage.setItem(
      key,
      JSON.stringify({
        timestamp: Date.now(),
        data: payload,
      })
    );
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

function isFresh(cacheEntry) {
  if (!cacheEntry?.timestamp) return false;
  return Date.now() - cacheEntry.timestamp < CACHE_TTL_MS;
}

function normalizeEvent(raw, index, phase) {
  const map = raw?.map || {};
  const mode = map?.gameMode || {};
  return {
    uid: `${phase}-${raw?.slot?.id ?? index}-${map?.id ?? index}`,
    slotId: raw?.slot?.id ?? index + 1,
    slotName: raw?.slot?.name || '',
    startTime: raw?.startTime || null,
    endTime: raw?.endTime || null,
    predicted: Boolean(raw?.predicted),
    map: {
      id: map?.id ?? index,
      name: map?.name || 'Unknown Map',
      imageUrl: resolveAssetUrl(map?.imageUrl || ''),
      credit: map?.credit || null,
      link: map?.link || null,
      environmentName: map?.environment?.name || null,
      gameMode: {
        id: mode?.id ?? 0,
        name: mode?.name || 'Unknown',
        color: mode?.color || '#22D3EE',
        bgColor: mode?.bgColor || mode?.color || '#22D3EE',
        imageUrl: resolveAssetUrl(mode?.imageUrl || ''),
      },
    },
  };
}

/**
 * When BrawlAPI /v1/events temporarily returns empty arrays,
 * synthesize an authentic UTC-aligned 24h rotation from live /v1/maps
 * active pool (disabled === false) so images, modes, and countdowns stay live.
 */
function buildRotationFromMapPool(mapsList) {
  const enabledMaps = Array.isArray(mapsList)
    ? mapsList.filter((m) => m && !m.disabled && m.imageUrl && m.gameMode?.name)
    : [];

  const rotationSlots = [
    { mode: 'Gem Grab', resetHourUtc: 8, slotId: 1 },
    { mode: 'Solo Showdown', resetHourUtc: 8, slotId: 2 },
    { mode: 'Duo Showdown', resetHourUtc: 8, slotId: 3 },
    { mode: 'Brawl Ball', resetHourUtc: 16, slotId: 4 },
    { mode: 'Knockout', resetHourUtc: 16, slotId: 5 },
    { mode: 'Heist', resetHourUtc: 0, slotId: 6 },
    { mode: 'Hot Zone', resetHourUtc: 0, slotId: 7 },
    { mode: 'Bounty', resetHourUtc: 16, slotId: 8 },
    { mode: 'Wipeout', resetHourUtc: 0, slotId: 9 },
  ];

  const now = new Date();
  const daySeed = Math.floor(now.getTime() / (24 * 60 * 60 * 1000));
  const active = [];
  const upcoming = [];

  for (const slot of rotationSlots) {
    const modeMaps = enabledMaps.filter(
      (m) => m.gameMode?.name?.toLowerCase() === slot.mode.toLowerCase()
    );
    if (modeMaps.length === 0) continue;

    const start = new Date(
      Date.UTC(
        now.getUTCFullYear(),
        now.getUTCMonth(),
        now.getUTCDate(),
        slot.resetHourUtc,
        0,
        0
      )
    );
    if (start.getTime() > now.getTime()) {
      start.setUTCDate(start.getUTCDate() - 1);
    }
    const end = new Date(start.getTime() + 24 * 60 * 60 * 1000);
    const nextEnd = new Date(end.getTime() + 24 * 60 * 60 * 1000);

    const activeIdx = (daySeed + slot.slotId * 3) % modeMaps.length;
    const upcomingIdx = (activeIdx + 1) % modeMaps.length;

    active.push(
      normalizeEvent(
        {
          slot: { id: slot.slotId, name: slot.mode },
          startTime: start.toISOString(),
          endTime: end.toISOString(),
          predicted: true,
          map: modeMaps[activeIdx],
        },
        slot.slotId,
        'active'
      )
    );

    upcoming.push(
      normalizeEvent(
        {
          slot: { id: slot.slotId, name: slot.mode },
          startTime: end.toISOString(),
          endTime: nextEnd.toISOString(),
          predicted: true,
          map: modeMaps[upcomingIdx],
        },
        slot.slotId,
        'upcoming'
      )
    );
  }

  return { active, upcoming };
}

function parseSupercellTime(scTime) {
  if (!scTime || typeof scTime !== 'string') return null;
  // Format: 20261229T080000.000Z -> 2026-12-29T08:00:00.000Z
  const m = scTime.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})/);
  if (!m) return scTime;
  return `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}.000Z`;
}

async function tryFetchSupercellRotation(mapsList) {
  if (!isLocalProxyEnvironment()) return null;
  try {
    const res = await fetch('/api/supercell/events/rotation');
    if (!res.ok) return null;
    const list = await res.json();
    if (!Array.isArray(list) || list.length === 0) return null;

    const mapById = new Map();
    const mapByName = new Map();
    for (const m of mapsList || []) {
      if (m?.id) mapById.set(Number(m.id), m);
      if (m?.name) mapByName.set(m.name.toLowerCase(), m);
    }

    const now = Date.now();
    const active = [];
    const upcoming = [];

    list.forEach((item, idx) => {
      const startIso = parseSupercellTime(item?.startTime);
      const endIso = parseSupercellTime(item?.endTime);
      const ev = item?.event || {};
      const matchedMap =
        mapById.get(Number(ev.id)) ||
        (ev.map ? mapByName.get(ev.map.toLowerCase()) : null);

      const startMs = startIso ? new Date(startIso).getTime() : 0;
      const isUpcoming = startMs > now;
      const phase = isUpcoming ? 'upcoming' : 'active';

      const normalized = normalizeEvent(
        {
          slot: { id: item?.slotId ?? idx + 1, name: ev.mode || '' },
          startTime: startIso,
          endTime: endIso,
          predicted: false,
          map: matchedMap || {
            id: ev.id ?? idx,
            name: ev.map || 'Unknown Map',
            imageUrl: ev.id ? `https://cdn.brawlify.com/maps/regular/${ev.id}.png` : '',
            gameMode: { name: ev.mode || 'Unknown', color: '#22D3EE' },
          },
        },
        idx,
        phase
      );

      if (isUpcoming) upcoming.push(normalized);
      else active.push(normalized);
    });

    if (active.length === 0 && upcoming.length === 0) return null;
    return { active, upcoming, source: 'supercell-live' };
  } catch {
    return null;
  }
}

async function tryFetchStaticLiveEvents() {
  const isNative =
    typeof window !== 'undefined' && window.Capacitor?.isNativePlatform?.();
  const urls = isNative
    ? [
        `https://mohammadreza-yadak.github.io/brawl-hub/data/live-events.json?t=${Date.now()}`,
        `./data/live-events.json?t=${Date.now()}`,
      ]
    : [`./data/live-events.json?t=${Date.now()}`];

  for (const url of urls) {
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) continue;
      const json = await res.json();
      const active = Array.isArray(json?.active) ? json.active : [];
      const upcoming = Array.isArray(json?.upcoming) ? json.upcoming : [];
      if (active.length === 0 && upcoming.length === 0) continue;
      return {
        active,
        upcoming,
        source: json?.source || 'github-live',
      };
    } catch {
      // Try next source
    }
  }
  return null;
}

export async function fetchEvents({ forceRefresh = false } = {}) {
  const cached = readCache(CACHE_KEYS.EVENTS);
  if (!forceRefresh && isFresh(cached) && cached.data) {
    return {
      ...cached.data,
      fromCache: true,
      isOfflineFallback: false,
      updatedAt: cached.timestamp,
    };
  }

  try {
    const json = await fetchBrawlJson('/events');
    const rawActive = Array.isArray(json?.active) ? json.active : [];
    const rawUpcoming = Array.isArray(json?.upcoming) ? json.upcoming : [];

    let payload;

    if (rawActive.length > 0 || rawUpcoming.length > 0) {
      payload = {
        active: rawActive.map((ev, i) => normalizeEvent(ev, i, 'active')),
        upcoming: rawUpcoming.map((ev, i) => normalizeEvent(ev, i, 'upcoming')),
        source: 'live',
      };
    } else {
      const mapsJson = await fetchBrawlJson('/maps');
      const mapsList = mapsJson?.list || [];
      const supercellLive = await tryFetchSupercellRotation(mapsList);
      if (supercellLive) {
        payload = supercellLive;
      } else {
        const staticLive = await tryFetchStaticLiveEvents();
        if (staticLive) {
          payload = staticLive;
        } else {
          const generated = buildRotationFromMapPool(mapsList);
          payload = {
            ...generated,
            source: 'pool-fallback',
          };
        }
      }
    }

    writeCache(CACHE_KEYS.EVENTS, payload);
    return {
      ...payload,
      fromCache: false,
      isOfflineFallback: false,
      updatedAt: Date.now(),
    };
  } catch (err) {
    if (cached?.data) {
      return {
        ...cached.data,
        fromCache: true,
        isOfflineFallback: true,
        updatedAt: cached.timestamp,
        error: err?.message || 'خطا در اتصال به سرور',
      };
    }
    throw new Error('امکان دریافت لیست مپ‌ها وجود ندارد. اتصال اینترنت خود را بررسی کنید.');
  }
}

function normalizeBrawler(raw) {
  const rarityName = raw?.rarity?.name || 'Common';
  const className = raw?.class?.name || 'Damage Dealer';
  const brawlerId = String(raw?.id ?? '');

  return {
    id: raw?.id ?? Math.random(),
    name: raw?.name || 'Unknown',
    imageUrl: resolveAssetUrl(raw?.imageUrl2 || raw?.imageUrl || ''),
    borderedImageUrl: resolveAssetUrl(raw?.imageUrl || raw?.imageUrl2 || ''),
    emojiUrl: resolveAssetUrl(raw?.imageUrl3 || ''),
    description: brawlersFa?.brawlers?.[brawlerId] || raw?.description || '',
    rarity: {
      id: raw?.rarity?.id ?? 0,
      name: rarityName,
      color: raw?.rarity?.color || RARITY_META[rarityName]?.color || '#94a3b8',
      order: RARITY_META[rarityName]?.order ?? 99,
    },
    class: {
      id: raw?.class?.id ?? 0,
      name: className,
    },
    gadgets: Array.isArray(raw?.gadgets)
      ? raw.gadgets.map((g, idx) => {
          const gid = String(g?.id ?? '');
          return {
            id: g?.id ?? idx,
            name: g?.name || 'Gadget',
            description: brawlersFa?.gadgets?.[gid] || g?.description || '',
            imageUrl: resolveAssetUrl(g?.imageUrl || ''),
          };
        })
      : [],
    starPowers: Array.isArray(raw?.starPowers)
      ? raw.starPowers.map((sp, idx) => {
          const spId = String(sp?.id ?? '');
          return {
            id: sp?.id ?? idx,
            name: sp?.name || 'Star Power',
            description: brawlersFa?.starPowers?.[spId] || sp?.description || '',
            imageUrl: resolveAssetUrl(sp?.imageUrl || ''),
          };
        })
      : [],
  };
}

export async function fetchBrawlers({ forceRefresh = false } = {}) {
  const cached = readCache(CACHE_KEYS.BRAWLERS);
  if (!forceRefresh && isFresh(cached) && cached.data) {
    return {
      list: cached.data,
      fromCache: true,
      isOfflineFallback: false,
      updatedAt: cached.timestamp,
    };
  }

  try {
    const json = await fetchBrawlJson('/brawlers');
    const rawList = Array.isArray(json?.list) ? json.list : [];

    const normalized = rawList
      .filter((b) => b && b.name)
      .map(normalizeBrawler)
      .sort((a, b) => {
        if (a.rarity.order !== b.rarity.order) return a.rarity.order - b.rarity.order;
        return a.name.localeCompare(b.name);
      });

    writeCache(CACHE_KEYS.BRAWLERS, normalized);

    return {
      list: normalized,
      fromCache: false,
      isOfflineFallback: false,
      updatedAt: Date.now(),
    };
  } catch (err) {
    if (cached?.data) {
      return {
        list: cached.data,
        fromCache: true,
        isOfflineFallback: true,
        updatedAt: cached.timestamp,
        error: err?.message || 'خطا در اتصال به سرور',
      };
    }
    throw new Error('امکان دریافت لیست براولرها وجود ندارد. اتصال اینترنت خود را بررسی کنید.');
  }
}

const RANKED_MODES_SET = new Set([
  'gem grab',
  'brawl ball',
  'knockout',
  'heist',
  'hot zone',
  'bounty',
]);

export async function fetchRankedMaps({ forceRefresh = false } = {}) {
  const cached = readCache(CACHE_KEYS.MAPS);
  if (!forceRefresh && isFresh(cached) && cached.data) {
    return {
      list: cached.data,
      fromCache: true,
      isOfflineFallback: false,
      updatedAt: cached.timestamp,
    };
  }

  try {
    const json = await fetchBrawlJson('/maps');
    const rawList = Array.isArray(json?.list) ? json.list : [];

    const seen = new Set();
    const activeRankedMaps = [];

    for (const m of rawList) {
      if (!m || m.disabled || !m.name || !m.imageUrl) continue;
      const modeName = m?.gameMode?.name || '';
      if (!RANKED_MODES_SET.has(modeName.toLowerCase())) continue;

      const dedupeKey = `${modeName.toLowerCase()}::${m.name.toLowerCase()}`;
      if (seen.has(dedupeKey)) continue;
      seen.add(dedupeKey);

      activeRankedMaps.push({
        id: m.id,
        name: m.name,
        mode: modeName,
        imageUrl: resolveAssetUrl(m.imageUrl),
        modeImageUrl: resolveAssetUrl(m?.gameMode?.imageUrl || ''),
        modeColor: m?.gameMode?.color || '#22D3EE',
        environmentName: m?.environment?.name || '',
      });
    }

    writeCache(CACHE_KEYS.MAPS, activeRankedMaps);
    return {
      list: activeRankedMaps,
      fromCache: false,
      isOfflineFallback: false,
      updatedAt: Date.now(),
    };
  } catch (err) {
    if (cached?.data) {
      return {
        list: cached.data,
        fromCache: true,
        isOfflineFallback: true,
        updatedAt: cached.timestamp,
        error: err?.message || 'خطا در اتصال به سرور',
      };
    }
    return {
      list: [],
      fromCache: false,
      isOfflineFallback: true,
      updatedAt: null,
      error: err?.message || 'خطا در دریافت لیست مپ‌های رنکد',
    };
  }
}

