export const GAME_MODE_LABELS = {
  'Gem Grab': 'جم‌گرب',
  'Brawl Ball': 'براول بال',
  Knockout: 'ناک‌اوت',
  Heist: 'هایست',
  'Hot Zone': 'هات‌زون',
  Bounty: 'بانتی',
  'Solo Showdown': 'سولو شوداون',
  'Duo Showdown': 'دوئو شوداون',
  'Trio Showdown': 'تریو شوداون',
  Showdown: 'شوداون',
  Wipeout: 'وایپ‌اوت',
  Duels: 'دوئل',
  'Brawl Ball 5v5': 'براول بال ۵v۵',
  'Knockout 5v5': 'ناک‌اوت ۵v۵',
  'Wipeout 5v5': 'وایپ‌اوت ۵v۵',
  'Gem Grab 5v5': 'جم‌گرب ۵v۵',
  'Basket Brawl': 'بسکت براول',
  'Volley Brawl': 'والی براول',
  'Brawl Hockey': 'براول هاکی',
  'Paint Brawl': 'پینت براول',
  'Present Plunder': 'دزدی هدیه',
  'Soul Collector': 'جمع‌آور روح',
  'Brawl Arena': 'براول آرنا',
  'Boss Fight': 'باس فایت',
  'Hide & Seek': 'قایم‌موشک',
  'Treasure Hunt': 'شکار گنج',
  'Super Ball': 'سوپر بال',
  gemGrab: 'جم‌گرب',
  brawlBall: 'براول بال',
  knockout: 'ناک‌اوت',
  heist: 'هایست',
  hotZone: 'هات‌زون',
  bounty: 'بانتی',
  soloShowdown: 'سولو شوداون',
  duoShowdown: 'دوئو شوداون',
  trioShowdown: 'تریو شوداون',
  wipeout: 'وایپ‌اوت',
  duels: 'دوئل',
  brawlBall5V5: 'براول بال ۵v۵',
  knockout5V5: 'ناک‌اوت ۵v۵',
  wipeout5V5: 'وایپ‌اوت ۵v۵',
  gemGrab5V5: 'جم‌گرب ۵v۵',
  brawlArena: 'براول آرنا',
  basketBrawl: 'بسکت براول',
  volleyBrawl: 'والی براول',
};

export const MODE_FILTER_PILLS = [
  { id: 'all', label: 'همه' },
  { id: 'Gem Grab', label: 'جم‌گرب' },
  { id: 'Brawl Ball', label: 'براول بال' },
  { id: 'Knockout', label: 'ناک‌اوت' },
  { id: 'Heist', label: 'هایست' },
  { id: 'Hot Zone', label: 'هات‌زون' },
  { id: 'Bounty', label: 'بانتی' },
  { id: 'Showdown', label: 'شوداون' },
  { id: 'Wipeout', label: 'وایپ‌اوت' },
  { id: 'Duels', label: 'دوئل' },
];

export const RARITY_META = {
  Common: { label: 'معمولی', color: '#b9eaff', order: 1 },
  Rare: { label: 'کمیاب', color: '#68fd58', order: 2 },
  'Super Rare': { label: 'سوپر کمیاب', color: '#5ab3ff', order: 3 },
  Epic: { label: 'اپیک', color: '#d850ff', order: 4 },
  Mythic: { label: 'میتیک', color: '#fe5e72', order: 5 },
  Legendary: { label: 'افسانه‌ای', color: '#fff11e', order: 6 },
  'Ultra Legendary': { label: 'اولترا افسانه‌ای', color: '#e1fb2a', order: 7 },
};

export const CLASS_LABELS = {
  'Damage Dealer': 'دمیج‌زن',
  Tank: 'تانک',
  Marksman: 'تک‌تیرانداز',
  Artillery: 'توپخانه',
  Controller: 'کنترلر',
  Assassin: 'آساسین',
  Support: 'ساپورت',
};

export function getModeLabelFa(modeName) {
  if (!modeName) return 'حالت نامشخص';
  return GAME_MODE_LABELS[modeName] || modeName;
}

export function getRarityLabelFa(rarityName) {
  if (!rarityName) return 'نامشخص';
  return RARITY_META[rarityName]?.label || rarityName;
}

export function getRarityColor(rarityName, apiColor) {
  return apiColor || RARITY_META[rarityName]?.color || '#94a3b8';
}

export function getClassLabelFa(className) {
  if (!className) return 'نامشخص';
  return CLASS_LABELS[className] || className;
}

export function matchesModeFilter(modeName, filterId) {
  if (!filterId || filterId === 'all') return true;
  if (!modeName) return false;
  if (filterId === 'Showdown') {
    return modeName.toLowerCase().includes('showdown');
  }
  return modeName.toLowerCase().includes(filterId.toLowerCase());
}

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(input) {
  return String(input ?? '').replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)]);
}
