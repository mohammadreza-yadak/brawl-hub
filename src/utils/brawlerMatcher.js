/**
 * Normalizes brawler, gadget, star power, and map names for reliable matching
 * across BrawlAPI, Supercell API, and local Phase 2 datasets.
 * Examples:
 * - "Mr. P" -> "mrp"
 * - "8-Bit" -> "8bit"
 * - "R-T" -> "rt"
 * - "Larry & Lawrie" -> "larrylawrie"
 * - "Belle's Rock" -> "bellesrock"
 */
export function normalizeKey(str) {
  if (!str || typeof str !== 'string') return '';
  return str
    .toLowerCase()
    .normalize('NFKD')
    .replace(/['’`.\-&_:,!?\s]+/g, '')
    .trim();
}

export function buildBrawlerIndex(brawlersList) {
  const byKey = new Map();
  if (!Array.isArray(brawlersList)) return byKey;

  for (const brawler of brawlersList) {
    if (!brawler?.name) continue;
    const key = normalizeKey(brawler.name);
    if (key) byKey.set(key, brawler);
  }
  return byKey;
}

export function findBrawler(brawlerIndex, name) {
  if (!brawlerIndex || !name) return null;
  const key = normalizeKey(name);
  if (brawlerIndex.has(key)) return brawlerIndex.get(key);

  // Fallback substring match for slight naming variations
  for (const [k, b] of brawlerIndex.entries()) {
    if (k.includes(key) || key.includes(k)) {
      return b;
    }
  }
  return null;
}

export function findGadget(brawler, gadgetName) {
  const list = brawler?.gadgets || [];
  if (list.length === 0) return null;
  if (!gadgetName) return list[0];

  const target = normalizeKey(gadgetName);
  const exact = list.find((g) => normalizeKey(g?.name) === target);
  if (exact) return exact;

  const partial = list.find((g) => {
    const gk = normalizeKey(g?.name);
    return gk && (gk.includes(target) || target.includes(gk));
  });
  return partial || list[0];
}

export function findStarPower(brawler, spName) {
  const list = brawler?.starPowers || [];
  if (list.length === 0) return null;
  if (!spName) return list[0];

  const target = normalizeKey(spName);
  const exact = list.find((sp) => normalizeKey(sp?.name) === target);
  if (exact) return exact;

  const partial = list.find((sp) => {
    const sk = normalizeKey(sp?.name);
    return sk && (sk.includes(target) || target.includes(sk));
  });
  return partial || list[0];
}

export function resolveCompMember(brawlerIndex, member) {
  const brawler = findBrawler(brawlerIndex, member?.brawler);
  const gadgetObj = findGadget(brawler, member?.gadget);
  const starPowerObj = findStarPower(brawler, member?.starPower);

  return {
    ...member,
    brawlerObj: brawler,
    imageUrl: brawler?.imageUrl || '',
    rarityColor: brawler?.rarity?.color || '#22D3EE',
    gadgetObj,
    starPowerObj,
  };
}
