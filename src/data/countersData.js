import { normalizeKey, findBrawler } from '../utils/brawlerMatcher';

export const PLAYSTYLE_TAG_LABELS = {
  tank: 'تانک',
  assassin: 'آساسین',
  sniper: 'اسنایپر',
  thrower: 'پرتاب‌کننده',
  controller: 'کنترلر',
  'anti-tank': 'آنتی‌تانک',
  support: 'ساپورت',
  damage: 'دمیج‌زن',
};

export const COUNTERS_DATA = [
  {
    name: 'Edgar',
    tags: ['assassin'],
    counteredBy: [
      { name: 'Shelly', score: 96, reason: 'سوپر شلی در فاصله نزدیک ادگار را در یک لحظه نابود می‌کند.' },
      { name: 'Gale', score: 94, reason: 'گجت گردباد و سوپر گیل اجازه نزدیک شدن به ادگار را نمی‌دهد.' },
      { name: 'Surge', score: 92, reason: 'سوپر سرج پرش ادگار را خنثی کرده و او را ناک‌بک می‌کند.' },
      { name: 'Chester', score: 89, reason: 'دمیج انفجاری چستر در فاصله نزدیک ادگار را فوری حذف می‌کند.' },
      { name: 'RT', score: 87, reason: 'فرم دوتکه R-T با دمیج بسیار بالا پرش ادگار را تنبیه می‌کند.' },
      { name: 'Cordelius', score: 86, reason: 'گجت سکوت و قلمرو سایه تمام فشار ادگار را متوقف می‌کند.' },
    ],
  },
  {
    name: 'Fang',
    tags: ['assassin'],
    counteredBy: [
      { name: 'Shelly', score: 94, reason: 'فنگ با سوپر مستقیم وارد محدوده مرگبار شاتگان شلی می‌شود.' },
      { name: 'Otis', score: 91, reason: 'سوپر اوتیس فنگ را وسط حمله سایلنت و بی‌دفاع می‌کند.' },
      { name: 'RT', score: 90, reason: 'جدا شدن R-T در لحظه دش فنگ، او را درجا از پا درمی‌آورد.' },
      { name: 'Cordelius', score: 89, reason: 'با بردن فنگ به قلمرو سایه زنجیره سوپر او را قطع می‌کند.' },
      { name: 'Gale', score: 88, reason: 'سوپر و اسلو گیل مانع تکمیل کمبوی فنگ می‌شود.' },
      { name: 'Chester', score: 86, reason: 'برست دمیج چستر در نزدیک فنگ را سریع‌تر حذف می‌کند.' },
    ],
  },
  {
    name: 'Mortis',
    tags: ['assassin'],
    counteredBy: [
      { name: 'Shelly', score: 97, reason: 'کلاسیک‌ترین کانتر مورتیس؛ هر دش به سمت شلی مساوی مرگ است.' },
      { name: 'Bull', score: 93, reason: 'دمیج نزدیک بول مورتیس را قبل از تکمیل دش‌ها حذف می‌کند.' },
      { name: 'Chester', score: 92, reason: 'شلیک‌های سه‌تایی و چهارتایی چستر مورتیس را درجا ذوب می‌کند.' },
      { name: 'Surge', score: 90, reason: 'سوپر سرج روی دش مورتیس هم او را پرت می‌کند هم آپگرید می‌گیرد.' },
      { name: 'Gale', score: 89, reason: 'گیل با گجت گردباد و سوپر کاملاً مورتیس را از بازی خارج می‌کند.' },
      { name: 'Clancy', score: 88, reason: 'سوپر کلنسی مورتیس را در فاصله نزدیک پودر می‌کند.' },
    ],
  },
  {
    name: 'Dynamike',
    tags: ['thrower'],
    counteredBy: [
      { name: 'Mortis', score: 95, reason: 'سرعت دش مورتیس به راحتی از دینامیت‌ها جاخالی می‌دهد و او را شکار می‌کند.' },
      { name: 'Edgar', score: 92, reason: 'پرش مستقیم روی داینامایک بدون راه فرار او را حذف می‌کند.' },
      { name: 'Mico', score: 91, reason: 'پرش‌های مداوم میکو تمام پرتاب‌های داینامایک را بی‌اثر می‌کند.' },
      { name: 'Kenji', score: 90, reason: 'تحرک بالا و شیلد کنجی فشار دینامیت‌ها را خنثی می‌کند.' },
      { name: 'Brock', score: 86, reason: 'با تخریب دیوارها پناهگاه داینامایک را کاملاً از بین می‌برد.' },
      { name: 'Colt', score: 85, reason: 'گجت دیوارشکن کلت مپ را برای داینامایک غیرقابل بازی می‌کند.' },
    ],
  },
  {
    name: 'Surge',
    tags: ['anti-tank', 'damage'],
    counteredBy: [
      { name: 'Stu', score: 91, reason: 'استو از برد امن پوک می‌دهد و اجازه شارژ استیج ۱ سرج را نمی‌دهد.' },
      { name: 'Spike', score: 89, reason: 'کاکتوس گجت و خارهای اسپایک سرج را قبل از آپگرید مهار می‌کند.' },
      { name: 'Tara', score: 88, reason: 'سایه‌های تارا تمام مهمات محدود سرج را هدر می‌دهند.' },
      { name: 'Charlie', score: 87, reason: 'عنکبوت‌های چارلی شلیک‌های سرج را می‌بلعند و جلوی آپگریدش را می‌گیرند.' },
      { name: 'Belle', score: 86, reason: 'برد بلند بل سرج را در استیج اول زمین‌گیر نگه می‌دارد.' },
      { name: 'Mr. P', score: 85, reason: 'پنگوئن‌ها مهمات سرج را خالی می‌کنند و فشار دائمی می‌آورند.' },
    ],
  },
  {
    name: 'Rico',
    tags: ['damage', 'controller'],
    counteredBy: [
      { name: 'Brock', score: 93, reason: 'با شکستن دیوارها، اصلی‌ترین مزیت ریکو (کمانه تیر) را نابود می‌کند.' },
      { name: 'Colt', score: 90, reason: 'گجت Silver Bullet دیوارهای کلیدی ریکو را باز می‌کند.' },
      { name: 'Larry & Lawrie', score: 89, reason: 'از پشت دیوار ریکو را مجبور به عقب‌نشینی می‌کند.' },
      { name: 'Barley', score: 87, reason: 'کنترل راهروها با بطری‌های بارلی اجازه زاویه‌گیری به ریکو نمی‌دهد.' },
      { name: 'Stu', score: 86, reason: 'دش مداوم استو از رگبار کمانه‌ای ریکو فرار می‌کند.' },
    ],
  },
  {
    name: 'Piper',
    tags: ['sniper'],
    counteredBy: [
      { name: 'Nani', score: 94, reason: 'شیلد Return to Sender دمیج خود پایپر را به او برمی‌گرداند و برد بیشتری دارد.' },
      { name: 'Angelo', score: 91, reason: 'سرعت حرکت بالا و تیر شارژی آنجلو در دوئل اسنایپری برتری دارد.' },
      { name: 'Max', score: 89, reason: 'سرعت بالای مکس و گجت شیلد جاخالی دادن از تیرهای پایپر را آسان می‌کند.' },
      { name: 'Leon', score: 88, reason: 'نامرئی شدن لئون پایپر کم‌جان را غافلگیر می‌کند.' },
      { name: 'Mandy', score: 87, reason: 'برد طولانی‌تر مندی در حالت ایستاده پایپر را تحت فشار می‌گذارد.' },
      { name: 'Gene', score: 85, reason: 'پوک مداوم جین اجازه ریکاوری به پایپر نمی‌دهد.' },
    ],
  },
  {
    name: 'Frank',
    tags: ['tank'],
    counteredBy: [
      { name: 'Colette', score: 96, reason: 'دمیج درصدی کولت روی جان عظیم فرانک ویرانگر است.' },
      { name: 'Colt', score: 93, reason: 'مکث حمله فرانک هدف آسانی برای تخلیه کامل خشاب کلت است.' },
      { name: 'Gale', score: 92, reason: 'اسلو و سوپر گیل مانع رسیدن فرانک به محدوده ضربه می‌شود.' },
      { name: 'Shelly', score: 91, reason: 'سوپر شلی هم سوپر فرانک را قطع می‌کند هم دمیج عظیمی می‌زند.' },
      { name: 'Lou', score: 90, reason: 'یخ زدن مداوم لو فرانک را کاملاً قفل و بی‌اثر می‌کند.' },
      { name: 'Surge', score: 89, reason: 'سرج خیلی سریع روی فرانک آپگرید می‌شود و سوپرش را می‌شکند.' },
    ],
  },
  {
    name: 'Kenji',
    tags: ['assassin'],
    counteredBy: [
      { name: 'Clancy', score: 93, reason: 'دمیج فوق‌العاده کلنسی از لایف‌استیل و شیلد کنجی عبور می‌کند.' },
      { name: 'Shelly', score: 91, reason: 'سوپر شلی در فاصله نزدیک کنجی را قبل از هیل شدن حذف می‌کند.' },
      { name: 'Gale', score: 90, reason: 'ناک‌بک و اسلو گیل ریتم دش و اسلش کنجی را به هم می‌ریزد.' },
      { name: 'Chester', score: 89, reason: 'برست دمیج سنگین چستر کنجی را درجا نابود می‌کند.' },
      { name: 'Surge', score: 88, reason: 'سرج با پرش روی کنجی او را استان کرده و کنترل می‌کند.' },
      { name: 'Cordelius', score: 87, reason: 'گجت سکوت اجازه فعال شدن سوپر نجاتی کنجی را نمی‌دهد.' },
    ],
  },
  {
    name: 'Melodie',
    tags: ['assassin'],
    counteredBy: [
      { name: 'Cordelius', score: 93, reason: 'قلمرو سایه و سکوت کوردلیوس دش‌های ملودی را متوقف می‌کند.' },
      { name: 'Buzz', score: 90, reason: 'استان باز ملودی را وسط حرکت متوقف و حذف می‌کند.' },
      { name: 'Gale', score: 89, reason: 'سوپر و گردباد گیل ملودی را از سیف و هم‌تیمی‌ها دور می‌کند.' },
      { name: 'RT', score: 88, reason: 'فرم دوتکه R-T دمیج چرخشی نت‌های ملودی را تنبیه می‌کند.' },
      { name: 'Surge', score: 87, reason: 'پرش سرج روی دش ملودی او را ناک‌بک و بی‌دفاع می‌کند.' },
    ],
  },
  {
    name: 'Colt',
    tags: ['damage'],
    counteredBy: [
      { name: 'Piper', score: 90, reason: 'در مپ باز برد و دمیج تک‌تیر پایپر برتری کامل دارد.' },
      { name: 'Belle', score: 89, reason: 'تیرهای سریع بل با برد بیشتر کلت را در لین شکست می‌دهد.' },
      { name: 'Max', score: 88, reason: 'سرعت مکس باعث می‌شود اکثر تیرهای خطی کلت خطا بروند.' },
      { name: 'Leon', score: 87, reason: 'غافلگیری نامرئی لئون کلت کم‌جان را سریع حذف می‌کند.' },
      { name: 'Angelo', score: 86, reason: 'سرعت بالا و تیر شارژی آنجلو کلت را در یک شلیک تهدید می‌کند.' },
    ],
  },
  {
    name: 'Buster',
    tags: ['tank', 'support'],
    counteredBy: [
      { name: 'Colette', score: 92, reason: 'دمیج درصدی و سوپر کولت به سرعت جان باستر را خالی می‌کند.' },
      { name: 'Larry & Lawrie', score: 91, reason: 'پرتاب‌ها از روی شیلد باستر عبور می‌کنند و او را فراری می‌دهند.' },
      { name: 'Barley', score: 89, reason: 'شیلد باستر در برابر پرتاب‌های بارلی بی‌اثر است.' },
      { name: 'Lou', score: 88, reason: 'سوپر یخی لو حرکت تیمی باستر را قفل می‌کند.' },
      { name: 'Surge', score: 86, reason: 'سوپر سرج از روی شیلد می‌پرد و باستر را ناک‌بک می‌کند.' },
    ],
  },
  {
    name: 'Larry & Lawrie',
    tags: ['thrower'],
    counteredBy: [
      { name: 'Edgar', score: 91, reason: 'پرش سریع روی لری قبل از اسپاون لوری او را حذف می‌کند.' },
      { name: 'Mico', score: 90, reason: 'پرش‌های میکو از انفجار دوم لری فرار کرده و او را شکار می‌کند.' },
      { name: 'Kenji', score: 89, reason: 'دش‌های کنجی فاصله را سریع می‌بندد و از پرتاب‌ها رد می‌شود.' },
      { name: 'Brock', score: 87, reason: 'خراب کردن دیوارها فضای امن لری را از بین می‌برد.' },
      { name: 'Gray', score: 86, reason: 'تلپورت و قلاب گری لری را از پشت دیوار بیرون می‌کشد.' },
    ],
  },
  {
    name: 'Angelo',
    tags: ['sniper'],
    counteredBy: [
      { name: 'Nani', score: 92, reason: 'شیلد نانی تیر فول‌شارژ آنجلو را به خودش برمی‌گرداند.' },
      { name: 'Max', score: 89, reason: 'سرعت بالای مکس هدف‌گیری آنجلو را بسیار سخت می‌کند.' },
      { name: 'Eve', score: 88, reason: 'بچه‌های ایو تیرهای تک‌هدف آنجلو را بلوکه می‌کنند و روی آب هم راه می‌رود.' },
      { name: 'Mr. P', score: 87, reason: 'پنگوئن‌ها تیر شارژی آنجلو را هدر می‌دهند.' },
      { name: 'Leon', score: 86, reason: 'کلون و نامرئی لئون تیر شارژی آنجلو را بی‌اثر می‌کند.' },
    ],
  },
  {
    name: 'Berry',
    tags: ['thrower', 'support'],
    counteredBy: [
      { name: 'Mortis', score: 90, reason: 'تحرک بالا به مورتیس اجازه می‌دهد روی بری بپرد و قبل از هیل حذفش کند.' },
      { name: 'Kenji', score: 89, reason: 'فشار نزدیک کنجی اجازه کنترل منطقه با بستنی را به بری نمی‌دهد.' },
      { name: 'Brock', score: 88, reason: 'باز کردن مپ با راکت‌های براک پناهگاه بری را حذف می‌کند.' },
      { name: 'Byron', score: 86, reason: 'استارپاور ضد-هیل بایرون قدرت درمان بری را به شدت کاهش می‌دهد.' },
      { name: 'Cordelius', score: 85, reason: 'با جدا کردن بری در قلمرو سایه حمایتش از تانک‌ها را قطع می‌کند.' },
    ],
  },
  {
    name: 'Shelly',
    tags: ['anti-tank', 'damage'],
    counteredBy: [
      { name: 'Spike', score: 91, reason: 'پوک از برد متوسط و خارهای اسپایک اجازه نزدیک شدن به شلی نمی‌دهد.' },
      { name: 'Stu', score: 90, reason: 'استو همیشه خارج از برد مرگبار شلی می‌ماند و با دش فرار می‌کند.' },
      { name: 'Sandy', score: 88, reason: 'حمله پهن سندی چمن‌ها را چک می‌کند و شلی را دور نگه می‌دارد.' },
      { name: 'Belle', score: 87, reason: 'برد بلند بل در فضای باز شلی را بی‌اثر می‌کند.' },
      { name: 'Amber', score: 86, reason: 'آتش مداوم امبر چمن‌ها را می‌سوزاند و شلی را عقب می‌راند.' },
    ],
  },
  {
    name: 'Spike',
    tags: ['damage', 'anti-tank'],
    counteredBy: [
      { name: 'Belle', score: 90, reason: 'برد بیشتر بل روی جان کم اسپایک فشار مداوم می‌آورد.' },
      { name: 'Larry & Lawrie', score: 89, reason: 'از پشت دیوار اسپایک کم‌جان را به راحتی از لین بیرون می‌کند.' },
      { name: 'Piper', score: 88, reason: 'در دو شلیک از برد امن اسپایک را حذف می‌کند.' },
      { name: 'Byron', score: 87, reason: 'پوک سریع و برد بلند بایرون اسپایک را وادار به عقب‌نشینی می‌کند.' },
      { name: 'Stu', score: 85, reason: 'با دش سریع از الگوی خارهای اسپایک جاخالی می‌دهد.' },
    ],
  },
  {
    name: 'Cordelius',
    tags: ['assassin', 'anti-tank'],
    counteredBy: [
      { name: 'Sandy', score: 90, reason: 'حمله پهن و برد بهتر سندی کوردلیوس را در چمن‌ها غافلگیر می‌کند.' },
      { name: 'Spike', score: 89, reason: 'دمیج بالا و کاکتوس اسپایک حتی در قلمرو سایه هم خطرناک است.' },
      { name: 'Amber', score: 88, reason: 'آتش پیوسته امبر اجازه نزدیک شدن به کوردلیوس را نمی‌دهد.' },
      { name: 'Chester', score: 87, reason: 'در دوئل ۱v۱ قلمرو سایه دمیج چستر برنده است.' },
      { name: 'Stu', score: 86, reason: 'استو از سوپر خطی کوردلیوس جاخالی می‌دهد.' },
    ],
  },
  {
    name: 'Colette',
    tags: ['anti-tank', 'damage'],
    counteredBy: [
      { name: 'Mr. P', score: 92, reason: 'پنگوئن‌ها دمیج درصدی کولت را خنثی می‌کنند و مهماتش را می‌گیرند.' },
      { name: 'Belle', score: 89, reason: 'برد بلندتر و جان متوسط بل کمبوی کولت را سخت می‌کند.' },
      { name: 'Larry & Lawrie', score: 88, reason: 'از پشت دیوار بدون دادن زاویه سوپر به کولت دمیج می‌زند.' },
      { name: 'Tara', score: 87, reason: 'سایه‌های تارا کولت را به دردسر می‌اندازند.' },
      { name: 'Piper', score: 86, reason: 'از برد دورتر کولت را به راحتی حذف می‌کند.' },
    ],
  },
  {
    name: 'Byron',
    tags: ['support', 'sniper'],
    counteredBy: [
      { name: 'Leon', score: 90, reason: 'نامرئی لئون بایرون کم‌جان را بدون فرصت دفاع حذف می‌کند.' },
      { name: 'Mortis', score: 89, reason: 'بایرون ابزار فرار سریع ندارد و هدف عالی برای مورتیس است.' },
      { name: 'Piper', score: 88, reason: 'برست دمیج لحظه‌ای پایپر سریع‌تر از سم تدریجی بایرون عمل می‌کند.' },
      { name: 'Angelo', score: 87, reason: 'تیر فول‌شارژ آنجلو بایرون را تقریباً وان‌شات می‌کند.' },
      { name: 'Nani', score: 86, reason: 'شیلد و دمیج بالای نانی دوئل اسنایپری را به نفع خود تمام می‌کند.' },
    ],
  },
  {
    name: 'Sandy',
    tags: ['controller'],
    counteredBy: [
      { name: 'Amber', score: 91, reason: 'آتش امبر کل محدوده طوفان شن سندی را پوشش می‌دهد و چمن‌ها را می‌سوزاند.' },
      { name: 'Gene', score: 89, reason: 'پوک پهن جین با گیر ویژن تمام دشمنان داخل طوفان شن را لو می‌دهد.' },
      { name: 'Buster', score: 88, reason: 'جان بالا و شیلد باستر دمیج کم سندی را بی‌اثر می‌کند.' },
      { name: 'Frank', score: 87, reason: 'سندی دمیج کافی برای متوقف کردن پیشروی فرانک را ندارد.' },
      { name: 'Spike', score: 86, reason: 'برد و دمیج بیشتر اسپایک سندی را عقب نگه می‌دارد.' },
    ],
  },
  {
    name: 'Max',
    tags: ['support', 'damage'],
    counteredBy: [
      { name: 'Crow', score: 91, reason: 'گجت اسلو کرو سرعت مکس و تیمش را کاملاً خنثی می‌کند.' },
      { name: 'Stu', score: 88, reason: 'همپای سرعت مکس دش می‌زند و فشار ثابتی می‌آورد.' },
      { name: 'Gene', score: 87, reason: 'پوک خودکار جین حتی روی سرعت بالای مکس هم می‌خورد.' },
      { name: 'Sandy', score: 86, reason: 'حمله پهن سندی جاخالی دادن را برای مکس سخت می‌کند.' },
      { name: 'Lou', score: 85, reason: 'یخ لو سرعت حرکت مکس را مختل می‌کند.' },
    ],
  },
  {
    name: 'Leon',
    tags: ['assassin'],
    counteredBy: [
      { name: 'Gene', score: 91, reason: 'پوک پهن جین همراه با گیر ویژن نامرئی لئون را سریع لو می‌دهد.' },
      { name: 'Sandy', score: 89, reason: 'حمله پهن سندی محدوده وسیعی را چک می‌کند و لئون را آشکار می‌کند.' },
      { name: 'Crow', score: 88, reason: 'سم کرو محل حرکت لئون را حتی در حالت نامرئی نشان می‌دهد.' },
      { name: 'Amber', score: 87, reason: 'شعله پیوسته امبر نزدیک شدن نامرئی لئون را غیرممکن می‌کند.' },
      { name: 'Shelly', score: 86, reason: 'در فاصله نزدیک شلی برنده قطعی دوئل با لئون است.' },
    ],
  },
  {
    name: 'Crow',
    tags: ['assassin', 'controller'],
    counteredBy: [
      { name: 'Piper', score: 92, reason: 'جان بسیار کم کرو باعث می‌شود پایپر از برد دور او را در دو شلیک حذف کند.' },
      { name: 'Belle', score: 90, reason: 'برد بلند بل کرو را بدون دریافت سم کنترل می‌کند.' },
      { name: 'Spike', score: 88, reason: 'دمیج بالا و کاکتوس اسپایک فشار کرو را بی‌اثر می‌کند.' },
      { name: 'Byron', score: 87, reason: 'برد بیشتر و هیل مداوم بایرون سم کرو را خنثی می‌کند.' },
      { name: 'Pam', score: 85, reason: 'تورت هیل پم دمیج تدریجی کرو را بی‌اثر می‌کند.' },
    ],
  },
  {
    name: 'Gene',
    tags: ['controller', 'support'],
    counteredBy: [
      { name: 'Mr. P', score: 93, reason: 'پنگوئن‌ها جلوی قلاب جین را می‌گیرند و دمیج کم جین آن‌ها را دیر می‌کشد.' },
      { name: 'Charlie', score: 90, reason: 'عنکبوت‌های چارلی سوپر جین را بلوکه می‌کنند.' },
      { name: 'Tara', score: 89, reason: 'سایه‌های تارا بهترین سپر مقابل قلاب جین هستند.' },
      { name: 'Nani', score: 87, reason: 'برد بلند و دمیج بالا جین را در مید شکست می‌دهد.' },
      { name: 'Belle', score: 86, reason: 'فشار برد بلند بل جین را مجبور به عقب‌نشینی می‌کند.' },
    ],
  },
  {
    name: 'Belle',
    tags: ['sniper'],
    counteredBy: [
      { name: 'Nani', score: 91, reason: 'دمیج بیشتر و شیلد نانی در دوئل مستقیم برنده است.' },
      { name: 'Piper', score: 89, reason: 'دمیج تک‌تیر بالاتر پایپر در مپ‌های کاملاً باز برتری دارد.' },
      { name: 'Max', score: 88, reason: 'سرعت مکس فاصله را می‌بندد و بل ابزار فرار ندارد.' },
      { name: 'Leon', score: 87, reason: 'نامرئی لئون بل را غافلگیر می‌کند.' },
      { name: 'Angelo', score: 86, reason: 'سرعت حرکت بالاتر آنجلو دوئل اسنایپری را می‌برد.' },
    ],
  },
  {
    name: 'Mandy',
    tags: ['sniper'],
    counteredBy: [
      { name: 'Nani', score: 92, reason: 'سوپر پیپ نانی مندیِ بی‌حرکت را مستقیم هدف می‌گیرد.' },
      { name: 'Angelo', score: 90, reason: 'سرعت بالای آنجلو از تیرهای خطی مندی جاخالی می‌دهد.' },
      { name: 'Leon', score: 89, reason: 'مندی هنگام ایستادن هدف بسیار ساده‌ای برای لئون نامرئی است.' },
      { name: 'Gray', score: 88, reason: 'تلپورت و قلاب گری موقعیت ثابت مندی را تنبیه می‌کند.' },
      { name: 'Max', score: 87, reason: 'با سرعت تیمی از زاویه دید مندی خارج می‌شود.' },
    ],
  },
  {
    name: 'Gale',
    tags: ['controller', 'anti-tank'],
    counteredBy: [
      { name: 'Belle', score: 90, reason: 'از خارج برد گیل بدون درگیر شدن با اسلو او را می‌زند.' },
      { name: 'Piper', score: 89, reason: 'در مپ‌های باز برد پایپر گیل را کاملاً بی‌اثر می‌کند.' },
      { name: 'Larry & Lawrie', score: 88, reason: 'پرتاب‌ها از پشت دیوار اجازه کنترل فضا به گیل نمی‌دهند.' },
      { name: 'Byron', score: 87, reason: 'برد بلندتر بایرون فشار ثابتی روی گیل می‌آورد.' },
      { name: 'Spike', score: 85, reason: 'دمیج بیشتر در برد متوسط گیل را عقب می‌راند.' },
    ],
  },
  {
    name: 'Lou',
    tags: ['controller', 'anti-tank'],
    counteredBy: [
      { name: 'Poco', score: 92, reason: 'گجت Protective Tunes یخ و استان لو را کاملاً پاک می‌کند.' },
      { name: 'Max', score: 89, reason: 'سرعت بالای مکس از تیرهای باریک لو به راحتی جاخالی می‌دهد.' },
      { name: 'Stu', score: 88, reason: 'دش مداوم استو اجازه پر شدن نوار یخ لو را نمی‌دهد.' },
      { name: 'Belle', score: 87, reason: 'برد بیشتر بل لو را از فاصله امن حذف می‌کند.' },
      { name: 'Larry & Lawrie', score: 86, reason: 'از پشت دیوار بدون ورود به منطقه یخی به لو دمیج می‌زند.' },
    ],
  },
  {
    name: 'Clancy',
    tags: ['anti-tank', 'damage'],
    counteredBy: [
      { name: 'Stu', score: 91, reason: 'از برد امن پوک می‌دهد و اجازه آپگرید به استیج ۳ کلنسی را نمی‌دهد.' },
      { name: 'Belle', score: 90, reason: 'برد بلند بل کلنسی را در استیج ۱ نگه می‌دارد.' },
      { name: 'Larry & Lawrie', score: 89, reason: 'از پشت دیوار بدون دادن شارژ توکن به کلنسی او را می‌زند.' },
      { name: 'Piper', score: 88, reason: 'در مپ باز قبل از نزدیک شدن کلنسی او را حذف می‌کند.' },
      { name: 'Mr. P', score: 86, reason: 'پنگوئن‌ها تیرهای کلنسی را می‌گیرند بدون اینکه توکن بدهند.' },
    ],
  },
  {
    name: 'Moe',
    tags: ['damage', 'assassin'],
    counteredBy: [
      { name: 'RT', score: 90, reason: 'فرم دوتکه R-T بیرون آمدن دریل مو را با دمیج فوری تنبیه می‌کند.' },
      { name: 'Surge', score: 89, reason: 'سوپر سرج در لحظه بیرون آمدن مو او را ناک‌بک می‌کند.' },
      { name: 'Gale', score: 88, reason: 'سوپر گیل حمله نزدیک دریل مو را دور می‌کند.' },
      { name: 'Chester', score: 87, reason: 'برست دمیج چستر دریل مو را سریع از بین می‌برد.' },
      { name: 'Byron', score: 85, reason: 'پوک از فاصله امن جان کم مو را تحت فشار می‌گذارد.' },
    ],
  },
  {
    name: 'Juju',
    tags: ['thrower', 'controller'],
    counteredBy: [
      { name: 'Kenji', score: 90, reason: 'دش سریع و لایف‌استیل کنجی فشار جوجو و گریس‌گریس را خنثی می‌کند.' },
      { name: 'Mortis', score: 89, reason: 'مورتیس سریع به جوجو می‌رسد و از پرتاب‌هایش عبور می‌کند.' },
      { name: 'Brock', score: 87, reason: 'تخریب دیوارها و چمن‌ها مزیت محیطی جوجو را کم می‌کند.' },
      { name: 'Amber', score: 86, reason: 'سوزاندن چمن‌ها برد اضافی چمنی جوجو را از بین می‌برد.' },
      { name: 'Edgar', score: 85, reason: 'پرش مستقیم روی جوجو در زمان نداشتن سوپر او را حذف می‌کند.' },
    ],
  },
  {
    name: 'Chester',
    tags: ['damage', 'anti-tank'],
    counteredBy: [
      { name: 'Belle', score: 90, reason: 'برد بلندتر بل اجازه ورود چستر به فاصله نزدیک را نمی‌دهد.' },
      { name: 'Piper', score: 89, reason: 'در فضای باز چستر توان رقابت با برد پایپر را ندارد.' },
      { name: 'Larry & Lawrie', score: 88, reason: 'پرتاب از پشت دیوار چستر را مجبور به عقب‌نشینی می‌کند.' },
      { name: 'Spike', score: 86, reason: 'پوک مداوم و خارهای اسپایک چستر را دور نگه می‌دارد.' },
      { name: 'Byron', score: 85, reason: 'برد بیشتر بایرون چستر را قبل از نزدیک شدن فرسوده می‌کند.' },
    ],
  },
  {
    name: 'Kit',
    tags: ['support', 'assassin'],
    counteredBy: [
      { name: 'Cordelius', score: 95, reason: 'با بردن کیت یا تانک همراهش به قلمرو سایه، کمبوی کیت را کاملاً می‌شکند.' },
      { name: 'RT', score: 92, reason: 'فرم دوتکه R-T کیت را در لحظه پرش روی خودش ذوب می‌کند.' },
      { name: 'Buster', score: 89, reason: 'شیلد و جان بالای باستر هم‌تیمی‌ها را از استان کیت نجات می‌دهد.' },
      { name: 'Charlie', score: 88, reason: 'پیله چارلی تانکِ متصل به کیت را از بازی خارج می‌کند.' },
      { name: 'Shelly', score: 87, reason: 'پرش کیت در نزدیک شلی به حذف فوری خودش ختم می‌شود.' },
    ],
  },
];

const COUNTERS_BY_KEY = new Map(
  COUNTERS_DATA.map((entry) => [normalizeKey(entry.name), entry])
);

export function getCounterEntry(brawlerName) {
  return COUNTERS_BY_KEY.get(normalizeKey(brawlerName)) || null;
}

/**
 * Computes ranked counter-picks against 1 to 3 enemy brawlers,
 * boosting multi-counters and brawlers with synergy on the selected map.
 */
export function computeCounterRecommendations(enemyNames, mapMeta, brawlerIndex) {
  const cleanEnemies = (enemyNames || []).filter(Boolean).slice(0, 3);
  if (cleanEnemies.length === 0) return [];

  const enemyKeys = new Set(cleanEnemies.map(normalizeKey));

  // Collect strong map-meta brawlers for map suitability bonus
  const mapStrongKeys = new Set();
  if (mapMeta) {
    (mapMeta.comps || []).forEach((c) => {
      (c.members || []).forEach((m) => mapStrongKeys.add(normalizeKey(m.brawler)));
    });
    const tiers = mapMeta.rankedTiers || {};
    Object.values(tiers).forEach((t) => {
      [...(t.carryPicks || []), ...(t.firstPicks || []), ...(t.lastPicks || [])].forEach((n) =>
        mapStrongKeys.add(normalizeKey(n))
      );
    });
  }

  const candidateMap = new Map();

  for (const enemyName of cleanEnemies) {
    const entry = getCounterEntry(enemyName);
    if (!entry) continue;

    for (const c of entry.counteredBy) {
      const cKey = normalizeKey(c.name);
      if (enemyKeys.has(cKey)) continue;

      if (!candidateMap.has(cKey)) {
        candidateMap.set(cKey, {
          name: c.name,
          totalScore: 0,
          matchCount: 0,
          reasons: [],
          counteredEnemies: [],
        });
      }
      const item = candidateMap.get(cKey);
      item.totalScore += c.score;
      item.matchCount += 1;
      item.counteredEnemies.push(enemyName);
      item.reasons.push({ enemy: enemyName, reason: c.reason, score: c.score });
    }
  }

  const results = [];
  for (const [cKey, item] of candidateMap.entries()) {
    const avgScore = item.totalScore / item.matchCount;
    const multiBonus = (item.matchCount - 1) * 9;
    const mapSynergy = mapStrongKeys.has(cKey);
    const mapBonus = mapSynergy ? 5 : 0;
    const finalScore = Math.min(99, Math.round(avgScore + multiBonus + mapBonus));

    const brawlerObj = findBrawler(brawlerIndex, item.name);
    const bestReason =
      item.matchCount > 1
        ? `همزمان کانتر ${item.counteredEnemies.join(' و ')} است — ${item.reasons[0].reason}`
        : item.reasons[0].reason;

    results.push({
      name: brawlerObj?.name || item.name,
      score: finalScore,
      matchCount: item.matchCount,
      counteredEnemies: item.counteredEnemies,
      mapSynergy,
      reason: bestReason,
      brawlerObj,
      imageUrl: brawlerObj?.imageUrl || '',
      rarityColor: brawlerObj?.rarity?.color || '#22D3EE',
    });
  }

  return results
    .sort((a, b) => {
      if (b.matchCount !== a.matchCount) return b.matchCount - a.matchCount;
      return b.score - a.score;
    })
    .slice(0, 6);
}

const CLASS_DEFAULT_MATCHUPS = {
  Tank: {
    strongAgainst: [
      { name: 'Mortis', reason: 'جان بالا اجازه حذف سریع به آساسین‌ها نمی‌دهد.' },
      { name: 'Sandy', reason: 'دمیج کم کنترلرها برای متوقف کردن تانک کافی نیست.' },
      { name: 'Gene', reason: 'فشار خط مقدم تانک فضای جین را تنگ می‌کند.' },
    ],
    counteredBy: [
      { name: 'Colette', score: 94, reason: 'دمیج درصدی کولت روی جان بالای تانک‌ها ویرانگر است.' },
      { name: 'Gale', score: 90, reason: 'اسلو و سوپر گیل اجازه نزدیک شدن به تانک را نمی‌دهد.' },
      { name: 'Surge', score: 88, reason: 'سرج خیلی سریع روی تانک‌ها آپگرید می‌شود.' },
    ],
  },
  Assassin: {
    strongAgainst: [
      { name: 'Dynamike', reason: 'تحرک بالا به راحتی پرتاب‌کننده‌ها را شکار می‌کند.' },
      { name: 'Byron', reason: 'براولرهای کم‌جان بدون ابزار فرار هدف ایده‌آلی هستند.' },
      { name: 'Piper', reason: 'بستن سریع فاصله اسنایپرها را بی‌دفاع می‌کند.' },
    ],
    counteredBy: [
      { name: 'Shelly', score: 94, reason: 'سوپر شلی در فاصله نزدیک هر آساسینی را فوری حذف می‌کند.' },
      { name: 'Gale', score: 90, reason: 'گردباد و سوپر گیل هجوم نزدیک را کاملاً دفع می‌کند.' },
      { name: 'Chester', score: 88, reason: 'برست دمیج سنگین چستر در فاصله نزدیک مرگبار است.' },
    ],
  },
  Marksman: {
    strongAgainst: [
      { name: 'Crow', reason: 'برد بلند اسنایپرها براولرهای کم‌جان را از دور حذف می‌کند.' },
      { name: 'Spike', reason: 'برتری برد اجازه نزدیک شدن به اسپایک را نمی‌دهد.' },
      { name: 'Colt', reason: 'در فضای باز دمیج تک‌تیر برتری محسوسی دارد.' },
    ],
    counteredBy: [
      { name: 'Nani', score: 91, reason: 'شیلد نانی دمیج اسنایپرها را برمی‌گرداند.' },
      { name: 'Leon', score: 88, reason: 'نامرئی شدن لئون اسنایپرهای کم‌جان را غافلگیر می‌کند.' },
      { name: 'Max', score: 87, reason: 'سرعت مکس جاخالی دادن از تیرهای خطی را آسان می‌کند.' },
    ],
  },
  Artillery: {
    strongAgainst: [
      { name: 'Buster', reason: 'پرتاب‌ها از روی شیلد و کاور عبور می‌کنند.' },
      { name: 'Spike', reason: 'براولرهای کم‌جان را به راحتی از پشت دیوار فراری می‌دهد.' },
      { name: 'Gale', reason: 'بدون ورود به برد گیل به او فشار دائمی می‌آورد.' },
    ],
    counteredBy: [
      { name: 'Mortis', score: 93, reason: 'سرعت دش مورتیس از پرتاب‌ها عبور کرده و شکارش می‌کند.' },
      { name: 'Edgar', score: 90, reason: 'پرش مستقیم روی پرتاب‌کننده راه فراری نمی‌گذارد.' },
      { name: 'Brock', score: 86, reason: 'شکستن دیوارها پناهگاه پرتاب‌کننده را از بین می‌برد.' },
    ],
  },
  Support: {
    strongAgainst: [
      { name: 'Crow', reason: 'هیل و ساپورت تیمی دمیج تدریجی را خنثی می‌کند.' },
      { name: 'Sandy', reason: 'پایداری تیم در برابر دمیج متوسط کنترلرها بیشتر است.' },
    ],
    counteredBy: [
      { name: 'Cordelius', score: 90, reason: 'جدا کردن ساپورت در قلمرو سایه حمایتش از تیم را قطع می‌کند.' },
      { name: 'Mortis', score: 88, reason: 'فشار سریع روی ساپورت‌های کم‌جان بسیار موثر است.' },
      { name: 'Byron', score: 85, reason: 'استارپاور Malaise قدرت هیل ساپورت‌ها را به شدت کاهش می‌دهد.' },
    ],
  },
  Controller: {
    strongAgainst: [
      { name: 'Leon', reason: 'حملات پهن و ویژن به سرعت حرکت مخفیانه را لو می‌دهد.' },
      { name: 'Shelly', reason: 'کنترل فضا اجازه نزدیک شدن به نزدیک‌زن‌ها را نمی‌دهد.' },
    ],
    counteredBy: [
      { name: 'Belle', score: 88, reason: 'برد بلندتر از خارج محدوده کنترل دمیج می‌زند.' },
      { name: 'Larry & Lawrie', score: 87, reason: 'پرتاب از پشت کاور کنترلر را عقب می‌راند.' },
      { name: 'Buster', score: 86, reason: 'جان بالا و شیلد فشار کنترلر را بی‌اثر می‌کند.' },
    ],
  },
  'Damage Dealer': {
    strongAgainst: [
      { name: 'Frank', reason: 'دمیج بالا و مداوم تانک‌های کند را سریع ذوب می‌کند.' },
      { name: 'Buster', reason: 'فشار مداوم خط مقدم حریف را فرسوده می‌کند.' },
    ],
    counteredBy: [
      { name: 'Piper', score: 88, reason: 'در مپ باز برد بلندتر اسنایپرها برتری دارد.' },
      { name: 'Larry & Lawrie', score: 87, reason: 'پرتاب از پشت دیوار اجازه تیراندازی مستقیم نمی‌دهد.' },
      { name: 'Stu', score: 85, reason: 'دش مداوم استو از رگبار مستقیم جاخالی می‌دهد.' },
    ],
  },
};

/**
 * Returns { strongAgainst, counteredBy } with live BrawlAPI portraits and Persian reasons
 * for any brawler, using direct countersData lookups + smart class-based fallback.
 */
export function getBrawlerMatchups(brawler, brawlerIndex) {
  if (!brawler?.name) return { strongAgainst: [], counteredBy: [] };
  const targetKey = normalizeKey(brawler.name);
  const entry = getCounterEntry(brawler.name);

  // 1. Direct Countered By
  let rawCounteredBy = entry?.counteredBy ? [...entry.counteredBy] : [];

  // 2. Reverse lookup Strong Against across all COUNTERS_DATA
  const rawStrongAgainst = [];
  for (const item of COUNTERS_DATA) {
    if (normalizeKey(item.name) === targetKey) continue;
    const match = (item.counteredBy || []).find(
      (c) => normalizeKey(c.name) === targetKey
    );
    if (match) {
      rawStrongAgainst.push({
        name: item.name,
        score: match.score,
        reason: match.reason,
      });
    }
  }
  rawStrongAgainst.sort((a, b) => b.score - a.score);

  // Class fallback if brawler has no direct entries
  const clsFallback =
    CLASS_DEFAULT_MATCHUPS[brawler?.class?.name] ||
    CLASS_DEFAULT_MATCHUPS['Damage Dealer'];

  if (rawCounteredBy.length === 0) {
    rawCounteredBy = clsFallback.counteredBy.filter(
      (c) => normalizeKey(c.name) !== targetKey
    );
  }
  if (rawStrongAgainst.length === 0) {
    for (const s of clsFallback.strongAgainst) {
      if (normalizeKey(s.name) !== targetKey) {
        rawStrongAgainst.push(s);
      }
    }
  }

  const hydrate = (list) =>
    list.slice(0, 5).map((m) => {
      const obj = findBrawler(brawlerIndex, m.name);
      return {
        name: obj?.name || m.name,
        score: m.score || null,
        reason: m.reason,
        brawlerObj: obj,
        imageUrl: obj?.imageUrl || '',
        rarityColor: obj?.rarity?.color || '#22D3EE',
      };
    });

  return {
    strongAgainst: hydrate(rawStrongAgainst),
    counteredBy: hydrate(rawCounteredBy),
  };
}

