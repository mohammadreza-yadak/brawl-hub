import { normalizeKey } from '../utils/brawlerMatcher';

export const MAP_TYPES = {
  open: {
    id: 'open',
    label: 'باز و اسنایپری',
    badgeClass: 'border-cyan-400/30 bg-cyan-500/15 text-cyan-200',
  },
  bushy: {
    id: 'bushy',
    label: 'پرچمن',
    badgeClass: 'border-emerald-400/30 bg-emerald-500/15 text-emerald-200',
  },
  walled: {
    id: 'walled',
    label: 'پردیوار',
    badgeClass: 'border-orange-400/30 bg-orange-500/15 text-orange-200',
  },
  balanced: {
    id: 'balanced',
    label: 'متعادل',
    badgeClass: 'border-purple-400/30 bg-purple-500/15 text-purple-200',
  },
};

export const RANK_TIERS = [
  {
    id: 'bronze_gold',
    label: 'برنز تا گلد',
    shortLabel: 'برنز - گلد',
    tagline: 'کری تک‌نفره بدون نیاز به هماهنگی تیمی',
    color: '#FACC15',
    badgeBg: 'bg-[#FACC15]/15 text-[#FACC15] border-[#FACC15]/35',
  },
  {
    id: 'diamond_mythic',
    label: 'دایموند تا میتیک',
    shortLabel: 'دایموند - میتیک',
    tagline: 'متای مطمئن + کانتر پیک‌های پرطرفدار',
    color: '#22D3EE',
    badgeBg: 'bg-[#22D3EE]/15 text-[#22D3EE] border-[#22D3EE]/35',
  },
  {
    id: 'legendary_masters',
    label: 'لجندری و مسترز',
    shortLabel: 'لجندری - مسترز',
    tagline: 'فرست‌پیک امن، لست‌پیک کشنده و سینرژی لین‌ها',
    color: '#A855F7',
    badgeBg: 'bg-[#A855F7]/15 text-[#c084fc] border-[#A855F7]/35',
  },
];

export const GEAR_LABELS = {
  Damage: 'دمیج',
  Shield: 'شیلد',
  Speed: 'سرعت',
  Vision: 'ویژن',
  Health: 'سلامتی',
  'Gadget Charge': 'شارژ گجت',
  'Super Charge': 'شارژ سوپر',
  Mythic: 'میتیک',
};

export function getGearLabelFa(gear) {
  return GEAR_LABELS[gear] || gear;
}

const makeMember = (brawler, role, gadget, starPower, gears) => ({
  brawler,
  role,
  gadget,
  starPower,
  gears,
});

export const MAP_META = {
  // === GEM GRAB ===
  'Hard Rock Mine': {
    name: 'Hard Rock Mine',
    mode: 'Gem Grab',
    mapType: 'balanced',
    bestBans: ['Sandy', 'Gene', 'Kenji', 'Rico'],
    comps: [
      {
        title: 'کنترل کامل مید و لین',
        tip: 'جین با گیر ویژن چمن‌های میانی را لو می‌دهد و سندی با طوفان شن فشار دائمی روی جم‌ماین ایجاد می‌کند.',
        members: [
          makeMember('Gene', 'مید (حامل جم)', 'Lamp Blowout', 'Magic Puffs', ['Vision', 'Mythic']),
          makeMember('Sandy', 'لین چپ (کنترل)', 'Sweet Dreams', 'Rude Sands', ['Speed', 'Damage']),
          makeMember('Kenji', 'لین راست (فشار)', 'Hosomaki Healing', 'Nigiri Nemesis', ['Damage', 'Shield']),
        ],
      },
      {
        title: 'پوک سنگین و دیوارشکن',
        tip: 'ریکو راهروهای جانبی را قفل می‌کند و سرج اجازه پیشروی به تانک‌های حریف نمی‌دهد.',
        members: [
          makeMember('Byron', 'مید (ساپورت)', 'Booster Shots', 'Malaise', ['Shield', 'Damage']),
          makeMember('Rico', 'لین راست (دمیج)', 'Multiball Launcher', 'Super Bouncy', ['Damage', 'Gadget Charge']),
          makeMember('Surge', 'لین چپ (آنتی‌تانک)', 'Power Shield', 'Serve Ice Cold', ['Damage', 'Speed']),
        ],
      },
      {
        title: 'هجوم سریع و کمبوی ساپورت',
        tip: 'سرعت مکس باعث می‌شود باستر و تارا سریع وسط مپ را تصاحب کنند.',
        members: [
          makeMember('Max', 'مید (سرعت)', 'Phase Shifter', 'Run n Gun', ['Damage', 'Shield']),
          makeMember('Buster', 'لین چپ (تانک)', 'Slo-Mo Replay', 'Kevlar Vest', ['Damage', 'Speed']),
          makeMember('Tara', 'لین راست (کنترل)', 'Support From Beyond', 'Healing Shade', ['Speed', 'Vision']),
        ],
      },
    ],
    rankedTiers: {
      bronze_gold: {
        carryPicks: ['Surge', 'Rico', 'Spike', 'Edgar'],
        advice: 'در رنک پایین روی جمع کردن جم تمرکز کن و با سرج یا اسپایک بدون تکیه به هم‌تیمی، لین خودت را ببر و جم‌های افتاده را جمع کن.',
      },
      diamond_mythic: {
        carryPicks: ['Sandy', 'Gene', 'Surge', 'Chester'],
        mustBans: ['Sandy', 'Rico', 'Kenji'],
        advice: 'حتماً گیر ویژن روی مید بگذار. در این رنک ادگار و مورتیس زیاد پیک می‌شوند؛ سرج و چستر بهترین کانتر برای حفظ جم‌ها هستند.',
      },
      legendary_masters: {
        firstPicks: ['Gene', 'Sandy', 'Byron'],
        lastPicks: ['Kenji', 'Buster', 'Surge'],
        advice: 'جین امن‌ترین فرست‌پیک است. اگر حریف دمیج نزدیک نداشت، لست‌پیک کنجی یا باستر بازی را در همان ۲ دقیقه اول می‌بندد.',
      },
    },
  },

  'Double Swoosh': {
    name: 'Double Swoosh',
    mode: 'Gem Grab',
    mapType: 'bushy',
    bestBans: ['Sandy', 'Gene', 'Tara', 'Spike'],
    comps: [
      {
        title: 'سلطه کامل روی چمن‌ها',
        tip: 'گیر سرعت و ویژن در این مپ حیاتی است؛ سندی و جین کل چمن‌ها را برای تیم روشن نگه می‌دارند.',
        members: [
          makeMember('Gene', 'مید (حامل جم)', 'Lamp Blowout', 'Magic Puffs', ['Vision', 'Speed']),
          makeMember('Sandy', 'لین چپ (کنترل)', 'Sweet Dreams', 'Rude Sands', ['Speed', 'Vision']),
          makeMember('Tara', 'لین راست (چک چمن)', 'Psychic Enhancer', 'Healing Shade', ['Speed', 'Damage']),
        ],
      },
      {
        title: 'آنتی‌چمن و ضدتانک',
        tip: 'امبر چمن‌های حریف را می‌سوزاند و گیل هر آساسین یا تانکی را که از چمن بپرد عقب می‌زند.',
        members: [
          makeMember('Amber', 'مید (سوزاندن چمن)', 'Dancing Flames', 'Wild Flames', ['Vision', 'Damage']),
          makeMember('Gale', 'لین چپ (آنتی‌تانک)', 'Twister', 'Freezing Snow', ['Speed', 'Damage']),
          makeMember('Cordelius', 'لین راست (ترور)', 'Poison Mushroom', 'Comboshrooms', ['Speed', 'Damage']),
        ],
      },
      {
        title: 'فشار نزدیک و کمبوی سریع',
        tip: 'شلی و باستر در چمن‌های جانبی غیرقابل عبور هستند و پم مید را امن نگه می‌دارد.',
        members: [
          makeMember('Pam', 'مید (حامل جم)', 'Scrapsucker', 'Mama’s Hug', ['Vision', 'Mythic']),
          makeMember('Shelly', 'لین چپ (آنتی‌تانک)', 'Clay Pigeons', 'Shell Shock', ['Speed', 'Damage']),
          makeMember('Buster', 'لین راست (تانک)', 'Slo-Mo Replay', 'Kevlar Vest', ['Speed', 'Health']),
        ],
      },
    ],
    rankedTiers: {
      bronze_gold: {
        carryPicks: ['Shelly', 'Tara', 'Spike', 'Surge'],
        advice: 'چمن‌ها پر از کمین هستند؛ همیشه قبل از ورود با تیر چک کن و روی براولرهایت گیر سرعت بگذار تا سریع‌تر جم‌ها را عقب ببری.',
      },
      diamond_mythic: {
        carryPicks: ['Sandy', 'Tara', 'Amber', 'Gale'],
        mustBans: ['Sandy', 'Tara', 'Cordelius'],
        advice: 'سندی و تارا پادشاهان این مپ هستند. اگر حریف تانک یا ادگار گرفت، گیل یا شلی بازی را برایشان قفل می‌کند.',
      },
      legendary_masters: {
        firstPicks: ['Gene', 'Sandy', 'Amber'],
        lastPicks: ['Cordelius', 'Shelly', 'Buster'],
        advice: 'فرست‌پیک جین با ویژن بهترین اطلاعات را به تیم می‌دهد. از امبر برای از بین بردن چمن سمت حریف استفاده کن.',
      },
    },
  },

  Undermine: {
    name: 'Undermine',
    mode: 'Gem Grab',
    mapType: 'bushy',
    bestBans: ['Sandy', 'Gene', 'Spike', 'Clancy'],
    comps: [
      {
        title: 'کنترل میانه و فشار چمنی',
        tip: 'لین‌های پرچمن این مپ جای عالی برای سندی و کوردلیوس است؛ جین مید را با ویژن امن می‌کند.',
        members: [
          makeMember('Gene', 'مید (حامل جم)', 'Lamp Blowout', 'Magic Puffs', ['Vision', 'Mythic']),
          makeMember('Sandy', 'لین چپ (کنترل)', 'Sweet Dreams', 'Rude Sands', ['Speed', 'Damage']),
          makeMember('Cordelius', 'لین راست (ترور)', 'Poison Mushroom', 'Comboshrooms', ['Speed', 'Damage']),
        ],
      },
      {
        title: 'ضدتانک و برست بالا',
        tip: 'سرج و چستر اجازه هیچ‌گونه پوشی از طرف تانک‌ها نمی‌دهند.',
        members: [
          makeMember('Byron', 'مید (ساپورت)', 'Booster Shots', 'Malaise', ['Vision', 'Shield']),
          makeMember('Surge', 'لین چپ (آنتی‌تانک)', 'Power Shield', 'Serve Ice Cold', ['Speed', 'Damage']),
          makeMember('Chester', 'لین راست (دمیج)', 'Spicy Dice', 'Single Bell O’ Mania', ['Speed', 'Damage']),
        ],
      },
      {
        title: 'پوک پهن و کنترل منطقه',
        tip: 'اسپایک و امبر با دمیج منطقه‌ای مسیرهای ورود به جم‌ماین را می‌بندند.',
        members: [
          makeMember('Amber', 'مید (کنترل)', 'Dancing Flames', 'Wild Flames', ['Vision', 'Damage']),
          makeMember('Spike', 'لین چپ (دمیج)', 'Life Plant', 'Curveball', ['Speed', 'Mythic']),
          makeMember('Buster', 'لین راست (تانک)', 'Slo-Mo Replay', 'Kevlar Vest', ['Speed', 'Health']),
        ],
      },
    ],
    rankedTiers: {
      bronze_gold: {
        carryPicks: ['Spike', 'Surge', 'Sandy', 'Shelly'],
        advice: 'چمن‌های کنار مپ بهترین مسیر دور زدن حریف هستند. با اسپایک یا سرج وسط مپ را کنترل کن.',
      },
      diamond_mythic: {
        carryPicks: ['Sandy', 'Gene', 'Surge', 'Amber'],
        mustBans: ['Sandy', 'Gene', 'Surge'],
        advice: 'گیر ویژن روی مید تفاوت برد و باخت را رقم می‌زند. اجازه نده حریف هر دو لین چمنی را همزمان بگیرد.',
      },
      legendary_masters: {
        firstPicks: ['Gene', 'Sandy', 'Byron'],
        lastPicks: ['Cordelius', 'Chester', 'Buster'],
        advice: 'ابتدا کنترل چمن را با جین یا سندی تضمین کن و لست‌پیک را برای کانتر لین حریف نگه دار.',
      },
    },
  },

  // === BRAWL BALL ===
  'Sneaky Fields': {
    name: 'Sneaky Fields',
    mode: 'Brawl Ball',
    mapType: 'bushy',
    bestBans: ['Frank', 'Rico', 'Sandy', 'Kenji'],
    comps: [
      {
        title: 'ترکیب تانک و ضدتانک کلاسیک',
        tip: 'فرانک با دیوارشکنی دروازه را باز می‌کند و سندی + سرج کنترل میانه چمن‌ها را در دست می‌گیرند.',
        members: [
          makeMember('Frank', 'تانک (خط مقدم)', 'Irresistible Attraction', 'Sponge', ['Speed', 'Damage']),
          makeMember('Sandy', 'کنترل چمن', 'Sweet Dreams', 'Rude Sands', ['Speed', 'Vision']),
          makeMember('Surge', 'آنتی‌تانک', 'Power Shield', 'Serve Ice Cold', ['Speed', 'Damage']),
        ],
      },
      {
        title: 'تخریب دیوار و فشار ریکو',
        tip: 'تا وقتی دیوارها سالم‌اند ریکو پادشاه است و گیل هر هجومی را متوقف می‌کند.',
        members: [
          makeMember('Rico', 'دمیج (کمانه)', 'Multiball Launcher', 'Super Bouncy', ['Speed', 'Damage']),
          makeMember('Gale', 'دفاع و کنترل', 'Twister', 'Freezing Snow', ['Speed', 'Damage']),
          makeMember('Kenji', 'ترور و گل‌زن', 'Hosomaki Healing', 'Nigiri Nemesis', ['Speed', 'Shield']),
        ],
      },
      {
        title: 'کمبوی سرعت و دیوارشکنی',
        tip: 'شلی با سوپر دیوار جلوی دروازه حریف را می‌شکند تا کلنسی و مکس گل را قطعی کنند.',
        members: [
          makeMember('Shelly', 'آنتی‌تانک (دیوارشکن)', 'Clay Pigeons', 'Shell Shock', ['Speed', 'Damage']),
          makeMember('Max', 'ساپورت سرعت', 'Phase Shifter', 'Run n Gun', ['Speed', 'Damage']),
          makeMember('Clancy', 'دمیج انفجاری', 'Snappy Shooting', 'Pumping Up', ['Speed', 'Damage']),
        ],
      },
    ],
    rankedTiers: {
      bronze_gold: {
        carryPicks: ['Frank', 'Shelly', 'Surge', 'Rico'],
        advice: 'در این مپ پرچمن، شلی و فرانک به‌تنهایی می‌توانند کل تیم حریف را وایپ کرده و گل بزنند. حتماً گیر سرعت بردار.',
      },
      diamond_mythic: {
        carryPicks: ['Sandy', 'Surge', 'Gale', 'Chester'],
        mustBans: ['Frank', 'Rico', 'Sandy'],
        advice: 'مراقب پیک‌های مورتیس و فرانک حریف باش؛ گیل و سرج بهترین دیوار دفاعی در برابر هجوم مستقیم هستند.',
      },
      legendary_masters: {
        firstPicks: ['Sandy', 'Gale', 'Max'],
        lastPicks: ['Frank', 'Shelly', 'Kenji'],
        advice: 'هیچ‌وقت فرانک را فرست‌پیک نکن؛ او را برای پیک آخر بگذار تا حریف نتواند کولت یا شلی بگیرد.',
      },
    },
  },

  'Triple Dribble': {
    name: 'Triple Dribble',
    mode: 'Brawl Ball',
    mapType: 'walled',
    bestBans: ['Rico', 'Larry & Lawrie', 'Frank', 'Berry'],
    comps: [
      {
        title: 'پادشاهان دیوار و پرتاب',
        tip: 'لری و ریکو با دیوارهای زیاد این مپ بهترین زاویه دمیج را دارند و باستر توپ را به جلو می‌برد.',
        members: [
          makeMember('Rico', 'لین راست (کمانه)', 'Multiball Launcher', 'Super Bouncy', ['Damage', 'Gadget Charge']),
          makeMember('Larry & Lawrie', 'پرتاب‌کننده', 'Order: Fall Back', 'Protocol: Protect', ['Damage', 'Shield']),
          makeMember('Buster', 'تانک (حامل توپ)', 'Slo-Mo Replay', 'Kevlar Vest', ['Damage', 'Health']),
        ],
      },
      {
        title: 'کمبوی هیل و فشار مداوم',
        tip: 'بری با بستنی هم فرانک را هیل می‌کند هم مسیر دروازه را می‌بندد.',
        members: [
          makeMember('Berry', 'ساپورت پرتاب‌کننده', 'Friendship Is Great', 'Floor Is Fine', ['Shield', 'Damage']),
          makeMember('Frank', 'تانک (دیوارشکن)', 'Irresistible Attraction', 'Sponge', ['Damage', 'Health']),
          makeMember('Surge', 'آنتی‌تانک', 'Power Shield', 'Serve Ice Cold', ['Damage', 'Speed']),
        ],
      },
      {
        title: 'ضددیوار و شکار پرتاب‌کننده',
        tip: 'کلت دیوارهای حریف را باز می‌کند و کنجی پرتاب‌کننده‌های حریف را شکار می‌کند.',
        members: [
          makeMember('Colt', 'دیوارشکن', 'Silver Bullet', 'Slick Boots', ['Damage', 'Reload']),
          makeMember('Kenji', 'آساسین', 'Hosomaki Healing', 'Nigiri Nemesis', ['Damage', 'Shield']),
          makeMember('Gale', 'کنترلر', 'Twister', 'Freezing Snow', ['Damage', 'Gadget Charge']),
        ],
      },
    ],
    rankedTiers: {
      bronze_gold: {
        carryPicks: ['Rico', 'Dynamike', 'Frank', 'Surge'],
        advice: 'دیوارهای زیاد این مپ به نفع ریکو و داینامایک است؛ قبل از شوت زدن به دروازه، حداقل دو نفر از حریف را حذف کن.',
      },
      diamond_mythic: {
        carryPicks: ['Rico', 'Larry & Lawrie', 'Surge', 'Gale'],
        mustBans: ['Rico', 'Larry & Lawrie', 'Dynamike'],
        advice: 'اگر ریکو یا پرتاب‌کننده بن نشد، حتماً خودت برش دار یا با کلت/براک دیوارهایشان را خراب کن.',
      },
      legendary_masters: {
        firstPicks: ['Rico', 'Larry & Lawrie', 'Gale'],
        lastPicks: ['Frank', 'Kenji', 'Buster'],
        advice: 'مدیریت دیوارها کلید بازی است؛ اگر ترکیب پرتاب‌کننده داری، از دیوارشکنی خودی پرهیز کن.',
      },
    },
  },

  'Human Nature': {
    name: 'Human Nature',
    mode: 'Brawl Ball',
    mapType: 'balanced',
    bestBans: ['Frank', 'Surge', 'Kenji', 'Rico'],
    comps: [
      {
        title: 'تعادل سرعت و کنترل',
        tip: 'مکس سرعت تیم را بالا می‌برد تا سرج و سندی مرکز مپ را در اختیار بگیرند.',
        members: [
          makeMember('Max', 'مید (سرعت)', 'Phase Shifter', 'Run n Gun', ['Damage', 'Shield']),
          makeMember('Surge', 'آنتی‌تانک', 'Power Shield', 'Serve Ice Cold', ['Damage', 'Speed']),
          makeMember('Sandy', 'کنترلر', 'Sweet Dreams', 'Rude Sands', ['Speed', 'Damage']),
        ],
      },
      {
        title: 'فشار نزدیک و دیوارشکنی',
        tip: 'فرانک و گیل جلوی هر هجومی را می‌گیرند و چستر دمیج تمام‌کننده می‌زند.',
        members: [
          makeMember('Frank', 'تانک خط مقدم', 'Irresistible Attraction', 'Sponge', ['Damage', 'Health']),
          makeMember('Gale', 'دفاع و کنترل', 'Twister', 'Freezing Snow', ['Damage', 'Speed']),
          makeMember('Chester', 'دمیج انفجاری', 'Spicy Dice', 'Single Bell O’ Mania', ['Damage', 'Shield']),
        ],
      },
      {
        title: 'ترور و فشار لین‌ها',
        tip: 'کنجی و استو با تحرک بالا دفاع حریف را باز می‌کنند.',
        members: [
          makeMember('Stu', 'فشار مداوم', 'Breakthrough', 'Gaso-Heal', ['Damage', 'Shield']),
          makeMember('Kenji', 'آساسین', 'Hosomaki Healing', 'Nigiri Nemesis', ['Damage', 'Speed']),
          makeMember('Byron', 'ساپورت هیل', 'Booster Shots', 'Malaise', ['Shield', 'Damage']),
        ],
      },
    ],
    rankedTiers: {
      bronze_gold: {
        carryPicks: ['Surge', 'Frank', 'Rico', 'Shelly'],
        advice: 'با سرج سریع استیج ۲ شو تا کنترل کل زمین را به دست بگیری و موقعیت گل بسازی.',
      },
      diamond_mythic: {
        carryPicks: ['Surge', 'Gale', 'Sandy', 'Stu'],
        mustBans: ['Frank', 'Kenji', 'Surge'],
        advice: 'همیشه یک آنتی‌تانک مثل سرج یا گیل در تیم نگه دار تا جلوی راش تانک‌ها را بگیری.',
      },
      legendary_masters: {
        firstPicks: ['Max', 'Stu', 'Gale'],
        lastPicks: ['Frank', 'Kenji', 'Chester'],
        advice: 'استو با گجت Breakthrough می‌تواند دیوار جلوی دروازه حریف را در لحظه طلایی بشکند.',
      },
    },
  },

  // === KNOCKOUT ===
  "Belle's Rock": {
    name: "Belle's Rock",
    mode: 'Knockout',
    mapType: 'walled',
    bestBans: ['Angelo', 'Piper', 'Larry & Lawrie', 'Sprout'],
    comps: [
      {
        title: 'تک‌تیرانداز + پرتاب‌کننده امن',
        tip: 'پرتاب‌کننده پشت صخره‌ها حریف را بیرون می‌کشد تا پایپر و آنجلو کار را تمام کنند.',
        members: [
          makeMember('Piper', 'اسنایپر اصلی', 'Auto Aimer', 'Ambush', ['Shield', 'Damage']),
          makeMember('Angelo', 'اسنایپر متحرک', 'Master Fletcher', 'Empower', ['Shield', 'Damage']),
          makeMember('Larry & Lawrie', 'پرتاب‌کننده', 'Order: Fall Back', 'Protocol: Protect', ['Shield', 'Damage']),
        ],
      },
      {
        title: 'کمبوی ساپورت و شکار',
        tip: 'بایرون و جین پوک بی‌امان می‌دهند و جین در اواخر راند با قلاب یک کیل تضمینی می‌گیرد.',
        members: [
          makeMember('Byron', 'ساپورت اسنایپر', 'Booster Shots', 'Injection', ['Shield', 'Damage']),
          makeMember('Gene', 'مید (قلاب)', 'Vengeful Spirits', 'Magic Puffs', ['Shield', 'Mythic']),
          makeMember('Belle', 'اسنایپر لین', 'Nest Egg', 'Positive Feedback', ['Shield', 'Damage']),
        ],
      },
      {
        title: 'کانتر اسنایپرها و دیوارشکن',
        tip: 'نانی اسنایپرهای حریف را وان‌شات می‌کند و گری با تلپورت روی پرتاب‌کننده‌ها می‌پرد.',
        members: [
          makeMember('Nani', 'آنتی‌اسنایپر', 'Return to Sender', 'Autofocus', ['Shield', 'Damage']),
          makeMember('Gray', 'آساسین تاکتیکی', 'Walking Cane', 'Fake Injury', ['Shield', 'Damage']),
          makeMember('Tick', 'کنترل پشت دیوار', 'Last Hurrah', 'Well Oiled', ['Shield', 'Mythic']),
        ],
      },
    ],
    rankedTiers: {
      bronze_gold: {
        carryPicks: ['Piper', 'Tick', 'Belle', 'Byron'],
        advice: 'در ناک‌اوت زنده ماندن از کیل گرفتن مهم‌تر است؛ هرگز بی‌گدار حمله نکن و پشت دیوارها ریکاوری کن.',
      },
      diamond_mythic: {
        carryPicks: ['Piper', 'Byron', 'Nani', 'Larry & Lawrie'],
        mustBans: ['Angelo', 'Piper', 'Tick'],
        advice: 'گیر شیلد روی همه اسنایپرها واجب است تا وان‌شات نشوی. اگر حریف تیک گرفت، گری یا میکو او را نابود می‌کند.',
      },
      legendary_masters: {
        firstPicks: ['Belle', 'Byron', 'Gene'],
        lastPicks: ['Nani', 'Larry & Lawrie', 'Kit'],
        advice: 'بل و بایرون کمترین کانتر را دارند. لست‌پیک نانی مقابل پایپر/آنجلو یا لست‌پیک پرتاب‌کننده بازی را می‌برد.',
      },
    },
  },

  'Out in the Open': {
    name: 'Out in the Open',
    mode: 'Knockout',
    mapType: 'open',
    bestBans: ['Angelo', 'Piper', 'Nani', 'Byron'],
    comps: [
      {
        title: 'سه‌گانه اسنایپری مرگبار',
        tip: 'بیشترین برد و دمیج بازی؛ با گیر شیلد دوئل‌های لانگ‌رنج را بدون ریسک ببرید.',
        members: [
          makeMember('Angelo', 'اسنایپر مید', 'Master Fletcher', 'Empower', ['Shield', 'Damage']),
          makeMember('Piper', 'اسنایپر راست', 'Homemade Recipe', 'Snappy Sniping', ['Shield', 'Damage']),
          makeMember('Nani', 'اسنایپر چپ', 'Return to Sender', 'Autofocus', ['Shield', 'Damage']),
        ],
      },
      {
        title: 'پوک، هیل و قلاب پایانی',
        tip: 'بایرون تیم را زنده نگه می‌دارد و جین وقتی ابر سم جمع شد، با قلاب راند را تمام می‌کند.',
        members: [
          makeMember('Byron', 'مید (هیل)', 'Booster Shots', 'Injection', ['Shield', 'Damage']),
          makeMember('Gene', 'کنترلر (قلاب)', 'Vengeful Spirits', 'Magic Puffs', ['Shield', 'Mythic']),
          makeMember('Belle', 'اسنایپر', 'Nest Egg', 'Positive Feedback', ['Shield', 'Damage']),
        ],
      },
      {
        title: 'کمبوی سرعت و غافلگیری',
        tip: 'مکس با سرعت تیم را جلو می‌اندازد و لئون با نامرئی اسنایپرهای کم‌جان را حذف می‌کند.',
        members: [
          makeMember('Max', 'ساپورت سرعت', 'Phase Shifter', 'Run n Gun', ['Shield', 'Damage']),
          makeMember('Leon', 'آساسین', 'Lollipop Drop', 'Invisiheal', ['Shield', 'Damage']),
          makeMember('Mandy', 'اسنایپر برد بالا', 'Cookie Crumbs', 'In My Sights', ['Shield', 'Damage']),
        ],
      },
    ],
    rankedTiers: {
      bronze_gold: {
        carryPicks: ['Piper', 'Mandy', 'Belle', 'Brock'],
        advice: 'مپ کاملاً باز است؛ از انتخاب براولرهای نزدیک‌زن خودداری کن و با پایپر یا مندی از فاصله دور شلیک کن.',
      },
      diamond_mythic: {
        carryPicks: ['Angelo', 'Piper', 'Nani', 'Byron'],
        mustBans: ['Angelo', 'Piper', 'Nani'],
        advice: 'نانی با گجت Return to Sender بهترین پاسخ به پایپر و آنجلو است. صبر کن تا ابر سم حریف را مجبور به حرکت کند.',
      },
      legendary_masters: {
        firstPicks: ['Byron', 'Angelo', 'Belle'],
        lastPicks: ['Nani', 'Leon', 'Eve'],
        advice: 'ایو با بچه‌هایش تیرهای تک‌هدف حریف را می‌گیرد و لست‌پیک فوق‌العاده‌ای مقابل ترکیب تمام‌اسنایپر است.',
      },
    },
  },

  // === HEIST ===
  'Safe Zone': {
    name: 'Safe Zone',
    mode: 'Heist',
    mapType: 'open',
    bestBans: ['Chuck', 'Melodie', 'Colette', 'Colt'],
    comps: [
      {
        title: 'بمباران سیف از برد امن',
        tip: 'کولت و کلت دمیج سنگین به سیف می‌زنند و آنجلو از روی آب کنترل کامل مید را در دست می‌گیرد.',
        members: [
          makeMember('Colette', 'دمیج سیف (هایپر)', 'Gotcha!', 'Push It', ['Damage', 'Shield']),
          makeMember('Colt', 'دمیج سیف', 'Speedloader', 'Magnum Special', ['Damage', 'Shield']),
          makeMember('Angelo', 'کنترل مید روی آب', 'Stinging Flight', 'Empower', ['Damage', 'Shield']),
        ],
      },
      {
        title: 'فشار مداوم و راش سیف',
        tip: 'ملودی با سه دش مستقیم به سیف می‌رسد و کلت + براک از دور سیف را خرد می‌کنند.',
        members: [
          makeMember('Melodie', 'راش سیف', 'Interlude', 'Fast Beats', ['Damage', 'Shield']),
          makeMember('Brock', 'پوک و تخریب', 'Rocket Fuel', 'More Rockets!', ['Damage', 'Shield']),
          makeMember('Crow', 'کنترل و دمیج سیف', 'Slowing Toxin', 'Extra Toxic', ['Damage', 'Shield']),
        ],
      },
      {
        title: 'دفاع محکم و ضدراش',
        tip: '۸-بیت دمیج کل تیم را بالا می‌برد و کوردلیوس جلوی چاک و ملودی را می‌گیرد.',
        members: [
          makeMember('8-Bit', 'مید (بوست دمیج)', 'Cheat Cartridge', 'Boosted Booster', ['Damage', 'Speed']),
          makeMember('Cordelius', 'دفاع ضدراش', 'Poison Mushroom', 'Comboshrooms', ['Damage', 'Shield']),
          makeMember('Jessie', 'تورت روی سیف', 'Recoil Spring', 'Energize', ['Damage', 'Gadget Charge']),
        ],
      },
    ],
    rankedTiers: {
      bronze_gold: {
        carryPicks: ['Colt', 'Jessie', 'Colette', 'Brock'],
        advice: 'در هایست فقط به دفاع فکر نکن؛ با کلت یا جسی (تورت روی سیف) هر فرصتی شد دمیج سنگین به سیف بزن.',
      },
      diamond_mythic: {
        carryPicks: ['Colette', 'Melodie', 'Colt', 'Angelo'],
        mustBans: ['Chuck', 'Melodie', 'Colette'],
        advice: 'چاک و ملودی اگر بن نشوند سیف را در چند ثانیه ذوب می‌کنند. کولت با هایپرشارژ بهترین برد تضمینی است.',
      },
      legendary_masters: {
        firstPicks: ['Colette', 'Angelo', 'Colt'],
        lastPicks: ['Melodie', 'Cordelius', '8-Bit'],
        advice: 'اگر حریف ملودی یا چاک گرفت، کوردلیوس را برای دفاع نگه دار تا بدون تلف کردن وقت، سیف حریف را بزنید.',
      },
    },
  },

  'Kaboom Canyon': {
    name: 'Kaboom Canyon',
    mode: 'Heist',
    mapType: 'balanced',
    bestBans: ['Chuck', 'Melodie', 'Colette', 'Colt'],
    comps: [
      {
        title: 'کنترل راهرو و ذوب کردن سیف',
        tip: 'کولت و کلت خط وسط را می‌شکنند و ملودی از کناره‌ها روی سیف می‌پرد.',
        members: [
          makeMember('Colette', 'دمیج سیف', 'Gotcha!', 'Push It', ['Damage', 'Shield']),
          makeMember('Colt', 'دیوارشکن و دمیج', 'Speedloader', 'Magnum Special', ['Damage', 'Shield']),
          makeMember('Melodie', 'راش سیف', 'Interlude', 'Fast Beats', ['Damage', 'Shield']),
        ],
      },
      {
        title: 'تخریب و فشار برد بلند',
        tip: 'براک دیوارهای دفاعی را خراب می‌کند تا بل و بایرون مسیر سیف را پاکسازی کنند.',
        members: [
          makeMember('Brock', 'دیوارشکن', 'Rocket Fuel', 'More Rockets!', ['Damage', 'Shield']),
          makeMember('Belle', 'کنترل مید', 'Nest Egg', 'Positive Feedback', ['Damage', 'Shield']),
          makeMember('Jessie', 'دمیج سیف', 'Recoil Spring', 'Energize', ['Damage', 'Gadget Charge']),
        ],
      },
      {
        title: 'کمبوی کنترل و تورت',
        tip: '۸-بیت و لولا با دمیج پیوسته سیف را تحت فشار می‌گذارند.',
        members: [
          makeMember('8-Bit', 'مید (بوست)', 'Cheat Cartridge', 'Boosted Booster', ['Damage', 'Shield']),
          makeMember('Lola', 'دمیج بالا', 'Freeze Frame', 'Improvise', ['Damage', 'Shield']),
          makeMember('Crow', 'ضدهیل و هایپر', 'Slowing Toxin', 'Extra Toxic', ['Damage', 'Shield']),
        ],
      },
    ],
    rankedTiers: {
      bronze_gold: {
        carryPicks: ['Colt', 'Jessie', 'Brock', 'Colette'],
        advice: 'با براک دیوارهای جلوی سیف حریف را باز کن تا از فاصله امن دمیج بزنی.',
      },
      diamond_mythic: {
        carryPicks: ['Colette', 'Colt', 'Melodie', 'Jessie'],
        mustBans: ['Chuck', 'Melodie', 'Colette'],
        advice: 'یک نفر باید در خط دفاعی جلوی ادگار یا ملودی را بگیرد و دو نفر دیگر به سیف فشار بیاورند.',
      },
      legendary_masters: {
        firstPicks: ['Colette', 'Colt', 'Belle'],
        lastPicks: ['Melodie', 'Crow', '8-Bit'],
        advice: 'کرو با هایپرشارژ می‌تواند بیش از ۴۰٪ سیف را در یک پرش بزند؛ لست‌پیک بسیار خطرناکی است.',
      },
    },
  },

  // === HOT ZONE ===
  'Ring of Fire': {
    name: 'Ring of Fire',
    mode: 'Hot Zone',
    mapType: 'open',
    bestBans: ['Lou', 'Amber', 'Byron', 'Meg'],
    comps: [
      {
        title: 'قفل کردن زون با یخ و آتش',
        tip: 'سوپر لو و آتش امبر زون را برای حریف غیرقابل ورود می‌کند و بایرون تیم را زنده نگه می‌دارد.',
        members: [
          makeMember('Lou', 'کنترل زون', 'Cryo Syrup', 'Hypothermia', ['Damage', 'Super Charge']),
          makeMember('Amber', 'دمیج منطقه‌ای', 'Dancing Flames', 'Wild Flames', ['Damage', 'Vision']),
          makeMember('Byron', 'ساپورت هیل', 'Booster Shots', 'Malaise', ['Shield', 'Damage']),
        ],
      },
      {
        title: 'کنترل بلندبرد و تورت',
        tip: 'جسی و پنی با تورت‌هایشان حریف را مجبور به عقب‌نشینی از دایره می‌کنند.',
        members: [
          makeMember('Jessie', 'کنترل زون', 'Spark Plug', 'Energize', ['Damage', 'Shield']),
          makeMember('Penny', 'تورت و فشار', 'Salty Barrel', 'Master Blaster', ['Damage', 'Shield']),
          makeMember('Sandy', 'پوشش تیم', 'Sweet Dreams', 'Rude Sands', ['Speed', 'Damage']),
        ],
      },
      {
        title: 'فشار تانک و ضدتانک',
        tip: 'باستر و مگ داخل زون می‌ایستند و سرج جلوی تانک‌های حریف را می‌گیرد.',
        members: [
          makeMember('Buster', 'تانک داخل زون', 'Slo-Mo Replay', 'Kevlar Vest', ['Damage', 'Health']),
          makeMember('Surge', 'آنتی‌تانک', 'Power Shield', 'Serve Ice Cold', ['Damage', 'Speed']),
          makeMember('Belle', 'پوک برد بلند', 'Nest Egg', 'Positive Feedback', ['Damage', 'Shield']),
        ],
      },
    ],
    rankedTiers: {
      bronze_gold: {
        carryPicks: ['Jessie', 'Amber', 'Lou', 'Spike'],
        advice: 'لازم نیست همیشه داخل زون بمیری؛ اول حریف را بیرون کن، بعد امتیاز زون را جمع کن.',
      },
      diamond_mythic: {
        carryPicks: ['Lou', 'Amber', 'Byron', 'Sandy'],
        mustBans: ['Lou', 'Amber', 'Berry'],
        advice: 'لو با سوپر یخی بهترین کنترلر هات‌زون است. امبر هم چمن‌های کنار زون را می‌سوزاند.',
      },
      legendary_masters: {
        firstPicks: ['Amber', 'Byron', 'Lou'],
        lastPicks: ['Buster', 'Poco', 'Belle'],
        advice: 'اگر حریف لو گرفت، پوکو با گجت Protective Tunes کل یخ‌زدگی او را خنثی می‌کند.',
      },
    },
  },

  'Sunken harbor': {
    name: 'Sunken harbor',
    mode: 'Hot Zone',
    mapType: 'balanced',
    bestBans: ['Lou', 'Berry', 'Amber', 'Sandy'],
    comps: [
      {
        title: 'کنترل زون و هیل بی‌وقفه',
        tip: 'بری زون را با بستنی پر می‌کند و لو + باستر اجازه ورود حریف را نمی‌دهند.',
        members: [
          makeMember('Berry', 'کنترل و هیل', 'Friendship Is Great', 'Floor Is Fine', ['Shield', 'Damage']),
          makeMember('Lou', 'قفل زون', 'Cryo Syrup', 'Hypothermia', ['Damage', 'Super Charge']),
          makeMember('Buster', 'تانک زون', 'Slo-Mo Replay', 'Kevlar Vest', ['Damage', 'Health']),
        ],
      },
      {
        title: 'آتش، شن و دمیج پیوسته',
        tip: 'سندی و امبر کنترل کامل فضای میانی را در دست می‌گیرند.',
        members: [
          makeMember('Amber', 'دمیج منطقه‌ای', 'Dancing Flames', 'Wild Flames', ['Damage', 'Vision']),
          makeMember('Sandy', 'کنترلر', 'Sweet Dreams', 'Rude Sands', ['Speed', 'Damage']),
          makeMember('Surge', 'آنتی‌تانک', 'Power Shield', 'Serve Ice Cold', ['Damage', 'Speed']),
        ],
      },
      {
        title: 'فشار پرتاب و دفاع محکم',
        tip: 'لری از پشت کاور زون را می‌زند و گیل جلوی هر تانکی را می‌گیرد.',
        members: [
          makeMember('Larry & Lawrie', 'پرتاب‌کننده', 'Order: Fall Back', 'Protocol: Protect', ['Damage', 'Shield']),
          makeMember('Gale', 'آنتی‌تانک', 'Twister', 'Freezing Snow', ['Damage', 'Speed']),
          makeMember('Byron', 'ساپورت', 'Booster Shots', 'Malaise', ['Shield', 'Damage']),
        ],
      },
    ],
    rankedTiers: {
      bronze_gold: {
        carryPicks: ['Amber', 'Jessie', 'Lou', 'Surge'],
        advice: 'با امبر یا جسی مرکز زون را کنترل کن و نگذار حریف به‌راحتی درصد جمع کند.',
      },
      diamond_mythic: {
        carryPicks: ['Lou', 'Berry', 'Amber', 'Gale'],
        mustBans: ['Lou', 'Berry', 'Amber'],
        advice: 'ترکیب هیل (بری/بایرون) + تانک در هات‌زون فوق‌العاده قوی است؛ اگر حریف برداشت، حتماً لو یا کولت بگیر.',
      },
      legendary_masters: {
        firstPicks: ['Lou', 'Amber', 'Byron'],
        lastPicks: ['Berry', 'Buster', 'Larry & Lawrie'],
        advice: 'بایرون با استارپاور Malaise هیل بری و تانک‌های حریف را نصف می‌کند.',
      },
    },
  },

  // === BOUNTY ===
  'Shooting Star': {
    name: 'Shooting Star',
    mode: 'Bounty',
    mapType: 'open',
    bestBans: ['Angelo', 'Piper', 'Nani', 'Mandy'],
    comps: [
      {
        title: 'اوج قدرت اسنایپری',
        tip: 'بازترین مپ بازی؛ آنجلو، پایپر و نانی بیشترین برد و تهدید وان‌شات را دارند.',
        members: [
          makeMember('Angelo', 'مید (اسنایپر)', 'Master Fletcher', 'Empower', ['Shield', 'Damage']),
          makeMember('Piper', 'لین راست', 'Homemade Recipe', 'Snappy Sniping', ['Shield', 'Damage']),
          makeMember('Nani', 'لین چپ (آنتی‌اسنایپر)', 'Return to Sender', 'Autofocus', ['Shield', 'Damage']),
        ],
      },
      {
        title: 'کنترل ستاره و پوک مداوم',
        tip: 'بایرون تیم را هیل می‌کند و بل + مندی از دور حریف را مجبور به عقب‌نشینی می‌کنند.',
        members: [
          makeMember('Byron', 'مید (ساپورت)', 'Booster Shots', 'Injection', ['Shield', 'Damage']),
          makeMember('Belle', 'لین چپ', 'Nest Egg', 'Positive Feedback', ['Shield', 'Damage']),
          makeMember('Mandy', 'لین راست', 'Cookie Crumbs', 'In My Sights', ['Shield', 'Damage']),
        ],
      },
      {
        title: 'ضداسنایپر و غافلگیری',
        tip: 'تیک از پشت دیوار ستاره آبی را امن می‌کند و گری با تلپورت اسنایپرها را شکار می‌کند.',
        members: [
          makeMember('Tick', 'کنترل', 'Last Hurrah', 'Well Oiled', ['Shield', 'Mythic']),
          makeMember('Gray', 'آساسین', 'Walking Cane', 'Fake Injury', ['Shield', 'Damage']),
          makeMember('Gene', 'مید (قلاب)', 'Vengeful Spirits', 'Magic Puffs', ['Shield', 'Mythic']),
        ],
      },
    ],
    rankedTiers: {
      bronze_gold: {
        carryPicks: ['Piper', 'Mandy', 'Tick', 'Brock'],
        advice: 'وقتی امتیازت جلو افتاد هرگز برای کیل اضافه جلو نرو؛ عقب بکش و بازی را با امتیاز حفظ کن.',
      },
      diamond_mythic: {
        carryPicks: ['Piper', 'Angelo', 'Nani', 'Byron'],
        mustBans: ['Angelo', 'Piper', 'Nani'],
        advice: 'گیر شیلد در این مپ الزامی است. اگر جلو بودی، دفاعی بازی کن تا حریف مجبور به اشتباه شود.',
      },
      legendary_masters: {
        firstPicks: ['Angelo', 'Byron', 'Belle'],
        lastPicks: ['Nani', 'Tick', 'Eve'],
        advice: 'ستاره آبی در تساوی برنده را مشخص می‌کند؛ با آنجلو یا گجت پرش/تلپورت برای گرفتنش برنامه داشته باش.',
      },
    },
  },

  // === SHOWDOWN ===
  'Crystal Eye Castle': {
    name: 'Crystal Eye Castle',
    mode: 'Solo Showdown',
    mapType: 'balanced',
    bestBans: ['Kit', 'Edgar', 'Surge', 'Shelly'],
    comps: [
      {
        title: 'بهترین پیک‌های بقا و دوئل',
        tip: 'سرج و کوردلیوس در اواخر بازی (دود سم) غیرقابل توقف‌اند و کیت بهترین کمبو را در دوئو دارد.',
        members: [
          makeMember('Surge', 'تک‌نفره / دوئو', 'Power Shield', 'Serve Ice Cold', ['Damage', 'Shield']),
          makeMember('Cordelius', 'دوئل ۱v۱', 'Poison Mushroom', 'Comboshrooms', ['Damage', 'Speed']),
          makeMember('Kit', 'ساپورت / ترور', 'Cardboard Box', 'Power Hungry', ['Damage', 'Shield']),
        ],
      },
      {
        title: 'سلطه چمن و فاصله نزدیک',
        tip: 'شلی و کنجی در درگیری‌های نزدیک و گرفتن پاورکیوب‌ها بی‌رقیب هستند.',
        members: [
          makeMember('Shelly', 'آنتی‌تانک', 'Clay Pigeons', 'Band-Aid', ['Speed', 'Damage']),
          makeMember('Kenji', 'آساسین بقا', 'Hosomaki Healing', 'Nigiri Nemesis', ['Damage', 'Shield']),
          makeMember('Leon', 'غافلگیری', 'Lollipop Drop', 'Invisiheal', ['Damage', 'Shield']),
        ],
      },
      {
        title: 'فشار برد متوسط و امن',
        tip: 'اسپایک و مکس با حفظ فاصله بدون ریسک بالا به رتبه‌های برتر می‌رسند.',
        members: [
          makeMember('Spike', 'دمیج امن', 'Life Plant', 'Curveball', ['Damage', 'Shield']),
          makeMember('Max', 'فرار و فشار', 'Phase Shifter', 'Run n Gun', ['Damage', 'Shield']),
          makeMember('Crow', 'پوک و کنترل', 'Defense Booster', 'Extra Toxic', ['Damage', 'Shield']),
        ],
      },
    ],
    rankedTiers: {
      bronze_gold: {
        carryPicks: ['Shelly', 'Edgar', 'Surge', 'Leon'],
        advice: 'اولویتت زنده ماندن تا ۴ نفر آخر است؛ سر پاورکیوب‌های وسط مپ بی‌جهت جان نده.',
      },
      diamond_mythic: {
        carryPicks: ['Surge', 'Cordelius', 'Kit', 'Kenji'],
        mustBans: ['Kit', 'Surge', 'Cordelius'],
        advice: 'در شوداون بالا کنترل گوشه‌های امن و داشتن سوپر برای لحظه آخر از تعداد کیوب مهم‌تر است.',
      },
      legendary_masters: {
        firstPicks: ['Surge', 'Cordelius', 'Leon'],
        lastPicks: ['Kit', 'Shelly', 'Kenji'],
        advice: 'استفاده از استارپاورهای بقا مثل Band-Aid یا Invisiheal در دایره آخر سرنوشت‌ساز است.',
      },
    },
  },
};

// Complete Mode-Level Fallback so NO live map from API ever renders empty
export const MODE_FALLBACK_META = {
  'Gem Grab': {
    mode: 'Gem Grab',
    mapType: 'balanced',
    bestBans: ['Sandy', 'Gene', 'Kenji', 'Surge'],
    comps: MAP_META['Hard Rock Mine'].comps,
    rankedTiers: MAP_META['Hard Rock Mine'].rankedTiers,
  },
  'Brawl Ball': {
    mode: 'Brawl Ball',
    mapType: 'balanced',
    bestBans: ['Frank', 'Rico', 'Surge', 'Kenji'],
    comps: MAP_META['Human Nature'].comps,
    rankedTiers: MAP_META['Human Nature'].rankedTiers,
  },
  Knockout: {
    mode: 'Knockout',
    mapType: 'open',
    bestBans: ['Angelo', 'Piper', 'Nani', 'Byron'],
    comps: MAP_META["Belle's Rock"].comps,
    rankedTiers: MAP_META["Belle's Rock"].rankedTiers,
  },
  Heist: {
    mode: 'Heist',
    mapType: 'open',
    bestBans: ['Chuck', 'Melodie', 'Colette', 'Colt'],
    comps: MAP_META['Safe Zone'].comps,
    rankedTiers: MAP_META['Safe Zone'].rankedTiers,
  },
  'Hot Zone': {
    mode: 'Hot Zone',
    mapType: 'balanced',
    bestBans: ['Lou', 'Amber', 'Berry', 'Byron'],
    comps: MAP_META['Ring of Fire'].comps,
    rankedTiers: MAP_META['Ring of Fire'].rankedTiers,
  },
  Bounty: {
    mode: 'Bounty',
    mapType: 'open',
    bestBans: ['Angelo', 'Piper', 'Nani', 'Mandy'],
    comps: MAP_META['Shooting Star'].comps,
    rankedTiers: MAP_META['Shooting Star'].rankedTiers,
  },
  Showdown: {
    mode: 'Solo Showdown',
    mapType: 'balanced',
    bestBans: ['Kit', 'Surge', 'Cordelius', 'Shelly'],
    comps: MAP_META['Crystal Eye Castle'].comps,
    rankedTiers: MAP_META['Crystal Eye Castle'].rankedTiers,
  },
  Wipeout: {
    mode: 'Wipeout',
    mapType: 'open',
    bestBans: ['Angelo', 'Piper', 'Byron', 'Nani'],
    comps: MAP_META['Shooting Star'].comps,
    rankedTiers: MAP_META['Shooting Star'].rankedTiers,
  },
  Duels: {
    mode: 'Duels',
    mapType: 'balanced',
    bestBans: ['Kit', 'Cordelius', 'Surge', 'Stu'],
    comps: [
      {
        title: 'سه براولر مکمل دوئل ۱v۱',
        tip: 'استو سوپر سریع می‌گیرد، سرج تانک‌ها را حذف می‌کند و پایپر یا اسپایک کار را تمام می‌کند.',
        members: [
          makeMember('Stu', 'شروع‌کننده (شارژ سوپر)', 'Speed Zone', 'Gaso-Heal', ['Damage', 'Shield']),
          makeMember('Surge', 'نفر دوم (آنتی‌تانک)', 'Power Shield', 'To The Max!', ['Damage', 'Speed']),
          makeMember('Cordelius', 'تمام‌کننده ۱v۱', 'Poison Mushroom', 'Comboshrooms', ['Damage', 'Speed']),
        ],
      },
      {
        title: 'ترکیب فشار و غافلگیری',
        tip: 'کیت و کنجی در دوئل نزدیک بی‌رقیب هستند و اسپایک رنج متوسط را پوشش می‌دهد.',
        members: [
          makeMember('Spike', 'شروع امن', 'Life Plant', 'Curveball', ['Damage', 'Shield']),
          makeMember('Kenji', 'نفر دوم', 'Hosomaki Healing', 'Nigiri Nemesis', ['Damage', 'Shield']),
          makeMember('Kit', 'تمام‌کننده', 'Cardboard Box', 'Overly Attached', ['Damage', 'Shield']),
        ],
      },
      {
        title: 'ضدآساسین و کنترل',
        tip: 'گیل و چستر جلوی هر راش نزدیکی را می‌گیرند.',
        members: [
          makeMember('Gale', 'ضد نزدیک‌زن', 'Twister', 'Freezing Snow', ['Damage', 'Shield']),
          makeMember('Chester', 'برست دمیج', 'Spicy Dice', 'Single Bell O’ Mania', ['Damage', 'Shield']),
          makeMember('Byron', 'پوک بلندبرد', 'Booster Shots', 'Malaise', ['Shield', 'Damage']),
        ],
      },
    ],
    rankedTiers: {
      bronze_gold: {
        carryPicks: ['Stu', 'Surge', 'Spike', 'Edgar'],
        advice: 'نفر اول را براولری بگذار که سریع سوپر پر کند تا نفر دوم با سوپر آماده وارد زمین شود.',
      },
      diamond_mythic: {
        carryPicks: ['Stu', 'Cordelius', 'Surge', 'Kenji'],
        mustBans: ['Kit', 'Cordelius', 'Surge'],
        advice: 'ترکیبی بچین که هم جواب اسنایپر را بدهد هم جواب آساسین نزدیک‌زن را.',
      },
      legendary_masters: {
        firstPicks: ['Stu', 'Cordelius', 'Byron'],
        lastPicks: ['Kit', 'Kenji', 'RT'],
        advice: 'مدیریت دود سم و نگه‌داشتن گجت برای راند سوم کلید برد در دوئل است.',
      },
    },
  },
};

export const SOLO_SHOWDOWN_PICKS = [
  {
    ...makeMember('Kit', 'وین‌ریت بالا (تک‌نفره)', 'Cardboard Box', 'Power Hungry', ['Damage', 'Shield']),
    winRate: '۶۳٪',
    tip: 'با استارپاور Power Hungry از هر پاورکیوب دو برابر قدرت می‌گیرد و با گجت نامرئی دشمنان را غافلگیر می‌کند.',
  },
  {
    ...makeMember('Cordelius', 'پادشاه دوئل ۱v۱', 'Poison Mushroom', 'Comboshrooms', ['Damage', 'Speed']),
    winRate: '۶۱٪',
    tip: 'در دایره آخر با قلمرو سایه حریف را جدا کرده و بدون دخالت دیگران بازی را می‌برد.',
  },
  {
    ...makeMember('Surge', 'ضدآساسین و بقا', 'Power Shield', 'Serve Ice Cold', ['Damage', 'Shield']),
    winRate: '۶۰٪',
    tip: 'پرش‌های ادگار، کیت و مورتیس را با سوپر خنثی کرده و با آپگرید کل مپ را کنترل می‌کند.',
  },
  {
    ...makeMember('Kenji', 'بقا و لایف‌استیل', 'Hosomaki Healing', 'Nigiri Nemesis', ['Damage', 'Shield']),
    winRate: '۵۹٪',
    tip: 'تحرک بالا و هیل مداوم باعث می‌شود در درگیری‌های زنجیره‌ای شوداون زنده بماند.',
  },
  {
    ...makeMember('Shelly', 'پادشاه چمن و نزدیک', 'Clay Pigeons', 'Band-Aid', ['Speed', 'Damage']),
    winRate: '۵۸٪',
    tip: 'استارپاور Band-Aid جان اضافه در لحظه حساس می‌دهد و سوپرش هر تانکی را حذف می‌کند.',
  },
  {
    ...makeMember('Leon', 'غافلگیری و فرار', 'Lollipop Drop', 'Invisiheal', ['Damage', 'Shield']),
    winRate: '۵۷٪',
    tip: 'با Invisiheal در دود سم و درگیری‌های پایانی به سرعت جانش را پر می‌کند.',
  },
];

export const DUO_SHOWDOWN_COMPS = [
  {
    title: 'کمبوی کشنده کیت و تانک',
    tip: 'کیت روی باستر سوار می‌شود، هم او را هیل می‌کند هم با شیلد باستر هیچ تیمی توان شکستن این دو نفر را ندارد.',
    members: [
      makeMember('Kit', 'ساپورت / ترور', 'Cardboard Box', 'Overly Attached', ['Damage', 'Shield']),
      makeMember('Buster', 'تانک خط مقدم', 'Slo-Mo Replay', 'Kevlar Vest', ['Damage', 'Health']),
    ],
  },
  {
    title: 'دوئل بی‌رقیب سرج و کوردلیوس',
    tip: 'کوردلیوس یکی از دو حریف را به قلمرو سایه می‌برد تا سرج در ۱v۱ نفر دوم را به راحتی حذف کند.',
    members: [
      makeMember('Surge', 'دمیج و آنتی‌تانک', 'Power Shield', 'Serve Ice Cold', ['Damage', 'Shield']),
      makeMember('Cordelius', 'جداکننده و ترور', 'Poison Mushroom', 'Comboshrooms', ['Damage', 'Speed']),
    ],
  },
  {
    title: 'پوک، سرعت و جمع‌آوری پاورکیوب',
    tip: 'مکس با سرعت تیمی موقعیت‌گیری عالی می‌سازد و کنجی یا لئون با فشار نزدیک تیم‌های ضعیف‌تر را حذف می‌کند.',
    members: [
      makeMember('Max', 'ساپورت سرعت', 'Phase Shifter', 'Run n Gun', ['Damage', 'Shield']),
      makeMember('Kenji', 'آساسین بقا', 'Hosomaki Healing', 'Nigiri Nemesis', ['Damage', 'Shield']),
    ],
  },
];

const MAP_META_BY_KEY = new Map(
  Object.values(MAP_META).map((m) => [normalizeKey(m.name), m])
);

function resolveModeCategory(modeName) {
  if (!modeName) return 'Gem Grab';
  const lower = modeName.toLowerCase();
  if (lower.includes('gem')) return 'Gem Grab';
  if (lower.includes('ball') || lower.includes('hockey') || lower.includes('basket') || lower.includes('volley')) {
    return 'Brawl Ball';
  }
  if (lower.includes('knockout')) return 'Knockout';
  if (lower.includes('heist')) return 'Heist';
  if (lower.includes('hot') || lower.includes('zone') || lower.includes('arena')) return 'Hot Zone';
  if (lower.includes('bounty')) return 'Bounty';
  if (lower.includes('wipeout')) return 'Wipeout';
  if (lower.includes('duel')) return 'Duels';
  if (lower.includes('showdown')) return 'Showdown';
  return 'Gem Grab';
}

export function getModeTeamSize(modeName) {
  if (!modeName) return 3;
  const lower = modeName.toLowerCase();
  if (lower.includes('solo') && lower.includes('showdown')) return 1;
  if (lower.includes('duo') && lower.includes('showdown')) return 2;
  return 3;
}

export function getMapMeta(mapName, modeName) {
  const key = normalizeKey(mapName);
  const teamSize = getModeTeamSize(modeName);

  let base;
  let isFallback = false;

  if (key && MAP_META_BY_KEY.has(key)) {
    base = MAP_META_BY_KEY.get(key);
  } else {
    const category = resolveModeCategory(modeName);
    base = MODE_FALLBACK_META[category] || MODE_FALLBACK_META['Gem Grab'];
    isFallback = true;
  }

  return {
    ...base,
    name: mapName || base.name || base.mode,
    mode: modeName || base.mode,
    teamSize,
    soloPicks: teamSize === 1 ? SOLO_SHOWDOWN_PICKS : null,
    comps: teamSize === 2 ? DUO_SHOWDOWN_COMPS : base.comps,
    isFallback,
  };
}

export const POPULAR_RANKED_MAPS = Object.values(MAP_META).map((m) => ({
  name: m.name,
  mode: m.mode,
  mapType: m.mapType,
}));
