import fs from 'node:fs/promises';
import path from 'node:path';

const DATA_DIR = path.resolve(process.cwd(), 'public', 'data');
const STARR_FILE = path.join(DATA_DIR, 'starr-daily.json');
const EVENTS_FILE = path.join(DATA_DIR, 'live-events.json');

const DAILY_DISPATCHES = [
  {
    title: 'سیگنال نیمه‌شب روی فرکانس WKBRL',
    code: 'SIG-01-WKBRL',
    category: 'پخش رادیویی',
    text: 'گزارش‌های شنود امروز نشان می‌دهد در دقیقه ۳۷ هر ساعت، صدای خفیفی شبیه باز شدن درِ یک انبار فلزی همراه با زمزمه «همه‌چیز نرمال است» روی موج WKBRL شنیده می‌شود.',
  },
  {
    title: 'گزارش انبار شماره ۴ فروشگاه هدیه',
    code: 'SIG-02-GIFT',
    category: 'گزارش میدانی',
    text: 'تعداد کلاه‌های سفید فروخته‌شده در Gift Shop امروز ۳ برابر روزهای عادی بوده است. کولت مدعی است این کلاه‌ها خودبه‌خود در قفسه‌ها دوباره پر می‌شوند.',
  },
  {
    title: 'ناهنجاری انرژی در معدن مرکزی جم‌گرب',
    code: 'SIG-03-GEM',
    category: 'هشدار امنیتی',
    text: 'سنسورهای آر-تی در عمق ۱۲ متری معدن افزایش ناگهانی تشعشعات بنفش را ثبت کرده‌اند. به براولرهای نزدیک توصیه شده بیشتر از ۱۰ جم همزمان حمل نکنند.',
  },
  {
    title: 'صدای سوت قطار در ایستگاه متروکه ارواح',
    code: 'SIG-04-GHOST',
    category: 'ثبت CCTV',
    text: 'با وجود قطع برق کامل Ghost Station، دوربین شماره ۹ ساعت ۰۳:۱۵ بامداد حرکت یک قطار خالی با نور فیروزه‌ای را به سمت مرکز پارک ثبت کرده است.',
  },
  {
    title: 'اختلال در دستگاه آرکید ۸-بیت',
    code: 'SIG-05-ARC',
    category: 'گزارش فنی',
    text: 'بازدیدکننده‌ای که ۱۰ بار روی سکه دستگاه ۸-بیت ضربه زده بود، به مدت ۴ ثانیه صفحه‌ای شامل نقشه اتاق کنترل و نام کارمندان قدیم پارک را مشاهده کرد.',
  },
  {
    title: 'تحرکات مشکوک گنگ بازوی طلایی',
    code: 'SIG-06-GOLD',
    category: 'پرونده باز',
    text: 'بل و سم بار دیگر در نزدیکی خزانه غربی دیده شده‌اند. منابع می‌گویند آن‌ها دنبال طلا نیستند؛ بلکه به دنبال پوشه اصلی پروژه‌های ۱۹۹۵ می‌گردند.',
  },
  {
    title: 'تغییرات جدید در گلخانه بایودوم',
    code: 'SIG-07-BIO',
    category: 'گزارش علمی',
    text: 'رزا گزارش داده یکی از گیاهان گلخانه دقیقاً به همان الگوی رنگی جم‌های بنفش واکنش نشان می‌دهد و هنگام نزدیک شدن اسپراوت صداهای ریز تولید می‌کند.',
  },
  {
    title: 'یادداشت مرموز پشت درِ اسنوتل',
    code: 'SIG-08-SNOW',
    category: 'سرنخ تازه',
    text: 'گیل هنگام برف‌روبی یک یادداشت تایپ‌شده با مُهر S.P.U.D.E پیدا کرد که فقط یک جمله رویش نوشته شده بود: «به زیپ پشت لباس مدیر نگاه نکنید.»',
  },
  {
    title: 'بازرسی ناگهانی در مرکز کنترل R-T',
    code: 'SIG-09-HUB',
    category: 'اطلاعیه داخلی',
    text: 'لری و لوری امروز تمام فایل‌های مربوط به سال ۱۹۹۵ را به سرور پشتیبان منتقل کردند. ۲ دقیقه و ۱۳ ثانیه از نوار دوربین شماره ۴ بدون توضیح حذف شده است.',
  },
  {
    title: 'افزایش غبار در جنگل جادویی',
    code: 'SIG-10-WOODS',
    category: 'هشدار محیطی',
    text: 'کوردلیوس اعلام کرده قارچ‌های سمت شرقی جنگل امشب درخشش دو برابری دارند و دو بار دریچه کوچکی به قلمرو سایه (Shadow Realm) برای چند ثانیه باز شده است.',
  },
  {
    title: 'موج عجیب در استودیوی براولی‌وود',
    code: 'SIG-11-WOOD',
    category: 'آرشیو فیلم',
    text: 'میکو در اتاق تدوین یک ریل فیلم بدون برچسب پیدا کرده که روی آن تاریخ پیش از افتتاح رسمی استار پارک ثبت شده است. فیلم بلافاصله توسط مدیران توقیف شد.',
  },
  {
    title: 'دستور جدید در سرزمین آبنبات',
    code: 'SIG-12-CANDY',
    category: 'گزارش روز',
    text: 'چستر تمام رنگ‌های برچسب آب‌نبات‌ها را مخفیانه جابه‌جا کرده؛ اما مندی هنوز متوجه نشده که ماده شیرین‌کننده جدید دقیقاً مشابه فرمول آرام‌بخش ویدئوی سرمایه‌گذاران است.',
  },
];

const DAILY_RUMORS = [
  'آیا می‌دانستی روی بسیاری از دیوارهای مپ‌های قدیمی علامت کلاه سفید استار پارک پنهان شده است؟',
  'بعضی طرفداران می‌گویند وقتی در آرکید با ۸-بیت می‌بازی، خطای صفحه دقیقاً رمز فایل‌های لو رفته است.',
  'در ویدئوی سرمایه‌گذاران، تقریباً هیچ‌کس در پارک بدون لبخند مصنوعی دیده نمی‌شود — دقیقاً مثل اسپایک!',
  'گروه مخفی S.P.U.D.E هنوز از طریق پوسترهای کوچک در مپ‌های رتروپولیس با کارمندان ارتباط می‌گیرد.',
  'تعداد اتاق‌های اسنوتل در نقشه‌های رسمی بسیار کمتر از تعداد پنجره‌هایی است که در نمای بیرونی دیده می‌شود.',
  'لری و لوری تنها ربات‌هایی هستند که اجازه دارند بدون نظارت R-T وارد آرشیو اصلی شوند.',
  'بسیاری معتقدند آب‌نبات‌های Candyland و بخار Enchanted Woods هر دو از یک منبع شیمیایی مشترک ساخته شده‌اند.',
];

const TRIO_IDS = [
  'gift-shop',
  'starr-park-hub',
  'wild-west',
  'retropolis',
  'mortis-mortuary',
  'snowtel',
  'arcade',
  'starr-force',
  'goldarm-gang',
  'ghost-station',
  'enchanted-woods',
  'candyland',
  'biodome',
  'brawlywood',
  'junkers',
  'velocirapids',
];

const META_SPOTLIGHTS = [
  'در مپ‌های پرچمن امروز، گیر ویژن (Vision) روی جین و سندی بیشترین تاثیر را در کنترل بازی دارد.',
  'در درفت رنکد هرگز تانک‌هایی مثل Frank را فرست‌پیک نکن؛ آن‌ها را برای پیک ۵ و ۶ نگه دار.',
  'در هایست ترکیب Colette + Melodie یا Colt سریع‌ترین سرعت ذوب کردن سیف حریف را دارد.',
  'اگر حریف Edgar یا Mortis گرفت، Gale و Shelly و Surge قابل اعتمادترین کانترهای بازی هستند.',
  'در ناک‌اوت و بانتی همیشه گیر شیلد (Shield) روی اسنایپرها بگذار تا وان‌شات نشوی.',
];

function parseSupercellTime(scTime) {
  if (!scTime || typeof scTime !== 'string') return null;
  const m = scTime.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})/);
  if (!m) return scTime;
  return `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}.000Z`;
}

async function generateStarrDaily() {
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 10);
  const daySeed = Math.floor(now.getTime() / (24 * 60 * 60 * 1000));

  let existingHistory = [];
  try {
    const oldRaw = await fs.readFile(STARR_FILE, 'utf-8');
    const oldJson = JSON.parse(oldRaw);
    if (Array.isArray(oldJson?.history)) {
      existingHistory = oldJson.history;
    }
  } catch {
    // Seed initial 3-day history so users see a rich archive right away
    for (let offset = 1; offset <= 3; offset += 1) {
      const d = new Date(now.getTime() - offset * 86400000).toISOString().slice(0, 10);
      const idx = (daySeed - offset + DAILY_DISPATCHES.length * 10) % DAILY_DISPATCHES.length;
      existingHistory.push({
        date: d,
        ...DAILY_DISPATCHES[idx],
      });
    }
  }

  const dispatch = DAILY_DISPATCHES[daySeed % DAILY_DISPATCHES.length];
  const rumor = DAILY_RUMORS[daySeed % DAILY_RUMORS.length];
  const featuredTrioId = TRIO_IDS[daySeed % TRIO_IDS.length];
  const metaSpotlight = META_SPOTLIGHTS[daySeed % META_SPOTLIGHTS.length];

  const todayEntry = { date: dateStr, ...dispatch };
  const mergedHistory = [
    todayEntry,
    ...existingHistory.filter((item) => item.date !== dateStr),
  ].slice(0, 10);

  const payload = {
    updatedAt: now.toISOString(),
    date: dateStr,
    edition: daySeed - 20000,
    signalCode: `${dispatch.code}-${dateStr}`,
    featuredTrioId,
    dailyDispatch: todayEntry,
    dailyRumor: rumor,
    metaSpotlight,
    history: mergedHistory,
  };

  await fs.writeFile(STARR_FILE, JSON.stringify(payload, null, 2), 'utf-8');
  console.log(`Updated starr-daily.json for ${dateStr}`);
}

async function generateLiveEvents() {
  const now = new Date();
  let mapsList = [];

  try {
    const mapsRes = await fetch('https://api.brawlapi.com/v1/maps');
    if (mapsRes.ok) {
      const mapsJson = await mapsRes.json();
      mapsList = Array.isArray(mapsJson?.list) ? mapsJson.list : [];
    }
  } catch (err) {
    console.warn('Could not fetch maps from BrawlAPI:', err?.message);
  }

  const apiKey = process.env.BRAWL_STARS_API_KEY;
  if (apiKey) {
    try {
      const scRes = await fetch('https://api.brawlstars.com/v1/events/rotation', {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          Accept: 'application/json',
        },
      });
      if (scRes.ok) {
        const list = await scRes.json();
        if (Array.isArray(list) && list.length > 0) {
          const mapById = new Map();
          const mapByName = new Map();
          for (const m of mapsList) {
            if (m?.id) mapById.set(Number(m.id), m);
            if (m?.name) mapByName.set(m.name.toLowerCase(), m);
          }

          const active = [];
          const upcoming = [];
          const nowMs = Date.now();

          list.forEach((item, idx) => {
            const startIso = parseSupercellTime(item?.startTime);
            const endIso = parseSupercellTime(item?.endTime);
            const ev = item?.event || {};
            const matchedMap =
              mapById.get(Number(ev.id)) ||
              (ev.map ? mapByName.get(ev.map.toLowerCase()) : null);
            const isUpcoming = startIso && new Date(startIso).getTime() > nowMs;
            const phase = isUpcoming ? 'upcoming' : 'active';

            const normalized = {
              uid: `${phase}-${item?.slotId ?? idx}-${ev.id ?? idx}`,
              slotId: item?.slotId ?? idx + 1,
              slotName: ev.mode || '',
              startTime: startIso,
              endTime: endIso,
              predicted: false,
              map: {
                id: matchedMap?.id ?? ev.id ?? idx,
                name: matchedMap?.name || ev.map || 'Unknown Map',
                imageUrl:
                  matchedMap?.imageUrl ||
                  (ev.id ? `https://cdn.brawlify.com/maps/regular/${ev.id}.png` : ''),
                credit: matchedMap?.credit || null,
                link: matchedMap?.link || null,
                environmentName: matchedMap?.environment?.name || null,
                gameMode: {
                  id: matchedMap?.gameMode?.id ?? 0,
                  name: matchedMap?.gameMode?.name || ev.mode || 'Unknown',
                  color: matchedMap?.gameMode?.color || '#22D3EE',
                  bgColor:
                    matchedMap?.gameMode?.bgColor ||
                    matchedMap?.gameMode?.color ||
                    '#22D3EE',
                  imageUrl: matchedMap?.gameMode?.imageUrl || '',
                },
              },
            };

            if (isUpcoming) upcoming.push(normalized);
            else active.push(normalized);
          });

          await fs.writeFile(
            EVENTS_FILE,
            JSON.stringify(
              { updatedAt: now.toISOString(), source: 'supercell-live', active, upcoming },
              null,
              2
            ),
            'utf-8'
          );
          console.log(`Updated live-events.json from Supercell API (${active.length} active)`);
          return;
        }
      } else {
        console.warn('Supercell API returned HTTP', scRes.status);
      }
    } catch (err) {
      console.warn('Supercell API fetch error:', err?.message);
    }
  }

  // Fallback: keep existing live-events.json if valid and recent, else generate from BrawlAPI pool
  const enabledMaps = mapsList.filter((m) => m && !m.disabled && m.imageUrl && m.gameMode?.name);
  if (enabledMaps.length === 0) {
    console.warn('No enabled maps fetched; leaving existing live-events.json untouched.');
    return;
  }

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

  const daySeed = Math.floor(now.getTime() / (24 * 60 * 60 * 1000));
  const active = [];
  const upcoming = [];

  for (const slot of rotationSlots) {
    const modeMaps = enabledMaps.filter(
      (m) => m.gameMode?.name?.toLowerCase() === slot.mode.toLowerCase()
    );
    if (modeMaps.length === 0) continue;

    const start = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), slot.resetHourUtc, 0, 0)
    );
    if (start.getTime() > now.getTime()) start.setUTCDate(start.getUTCDate() - 1);
    const end = new Date(start.getTime() + 86400000);
    const nextEnd = new Date(end.getTime() + 86400000);

    const activeIdx = (daySeed + slot.slotId * 3) % modeMaps.length;
    const upcomingIdx = (activeIdx + 1) % modeMaps.length;

    const toEvent = (m, sIso, eIso, phase) => ({
      uid: `${phase}-${slot.slotId}-${m.id}`,
      slotId: slot.slotId,
      slotName: slot.mode,
      startTime: sIso,
      endTime: eIso,
      predicted: true,
      map: {
        id: m.id,
        name: m.name,
        imageUrl: m.imageUrl,
        credit: m.credit || null,
        link: m.link || null,
        environmentName: m.environment?.name || null,
        gameMode: {
          id: m.gameMode?.id ?? 0,
          name: m.gameMode?.name || slot.mode,
          color: m.gameMode?.color || '#22D3EE',
          bgColor: m.gameMode?.bgColor || m.gameMode?.color || '#22D3EE',
          imageUrl: m.gameMode?.imageUrl || '',
        },
      },
    });

    active.push(toEvent(modeMaps[activeIdx], start.toISOString(), end.toISOString(), 'active'));
    upcoming.push(toEvent(modeMaps[upcomingIdx], end.toISOString(), nextEnd.toISOString(), 'upcoming'));
  }

  await fs.writeFile(
    EVENTS_FILE,
    JSON.stringify({ updatedAt: now.toISOString(), source: 'pool-fallback', active, upcoming }, null, 2),
    'utf-8'
  );
  console.log(`Updated live-events.json from BrawlAPI map pool (${active.length} active)`);
}

await fs.mkdir(DATA_DIR, { recursive: true });
await generateStarrDaily();
await generateLiveEvents();
