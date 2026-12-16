/* =========================================================
   يلا نصلي — صفحة واحدة
   النصوص حرفية من موقع الأنبا تكلا (اللينكات في شاشة الأب)
   ========================================================= */
'use strict';

/* مكان ملفات الصوت — بدّل الملفات هنا وبس */
const AUDIO_DIR = 'assets/audio/';
const AUDIO_VER = '?a=13';

/* ?still=1 بتوقف الانتقال التلقائي (للسكرين شوت) */
const STILL = new URLSearchParams(location.search).has('still');

/* ---------- المصادر ---------- */
const SOURCES = [
  { label: 'الصلاة الربانية (أبانا الذي)', url: 'https://st-takla.org/Prayers-Slawat/Pray-Archive-01-10/Coptic-Prayer-01-The-Lords-Prayer_.html' },
  { label: 'صلاة الشكر (فلنشكر صانع الخيرات)', url: 'https://st-takla.org/Prayers-Slawat/Pray-Archive-11-20/Coptic-Prayer-13-Thanksgiving-Prayer-Al-Shokr_.html' },
  { label: 'ارحمني يا الله (المزمور الخمسون - الأجبية)', url: 'https://st-takla.org/Agpeya/Agbeya_01_Prime_.html' },
  { label: 'رشم الصليب (ترتيب الرشم)', url: 'https://st-takla.org/Coptic-Faith-Creed-Dogma/Coptic-Rite-n-Ritual-Taks-Al-Kanisa/13-HolySacraments__Fr-Antonios-Fekry/Holy-Sacraments__12-Eucharist-Cross.html' }
];

/* ---------- النصوص ---------- */
/* كل نص هنا = مقابله ملف صوت واحد بالظبط في assets/audio */
const LINES = [
  { id: 'welcome',   text: 'يلا بينا نصلي لبابا يسوع مع بعض.' },
  { id: 'cross',     text: 'باسم الآب والابن والروح القدس إله واحد آمين' },
  { id: 'cross-01',  text: 'باسم الآب' },
  { id: 'cross-02',  text: 'والابن' },
  { id: 'cross-03',  text: 'والروح القدس' },
  { id: 'cross-04',  text: 'إله واحد' },
  { id: 'cross-05',  text: 'آمين' },
  { id: 'lord-01',   text: 'أبانا الذي في السماوات.' },
  { id: 'lord-02',   text: 'ليتقدس اسمك.' },
  { id: 'lord-03',   text: 'ليأت ملكوتك.' },
  { id: 'lord-04',   text: 'لتكن مشيئتك. كما في السماء كذلك على الأرض.' },
  { id: 'lord-05',   text: 'خبزنا الذي للغد أعطنا اليوم.' },
  { id: 'lord-06',   text: 'وأغفر لنا ذنوبنا كما نغفر نحن أيضا للمذنبين إلينا.' },
  { id: 'lord-07',   text: 'ولا تدخلنا في تجربة. لكن نجنا من الشرير.' },
  { id: 'lord-08',   text: 'بالمسيح يسوع ربنا. لأن لك الملك والقوة والمجد إلى الأبد. آمين.' },
  { id: 'thanks-01', text: 'فلنشكر صانع الخيرات الرحوم الله، أبا ربنا وإلهنا ومخلصنا يسوع المسيح.' },
  { id: 'thanks-02', text: 'لأنه سترنا وأعاننا، وحفظنا، وقبلنا إليه، وأشفق علينا، وعضدنا، وأتى بنا إلى هذه الساعة.' },
  { id: 'thanks-03', text: 'هو أيضًا فلنسأله أن يحفظنا في هذا اليوم المقدس وكل أيام حياتنا بكل سلام، الضابط الكل الرب إلهنا.' },
  { id: 'mercy-01',  text: 'ارحمني يا الله كعظيم رحمتك، ومثل كثرة رأفتك تمحو إثمي.' },
  { id: 'mercy-02',  text: 'اغسلني كثيرا من إثمي ومن خطيتي طهرني، لأني أنا عارف بإثمي وخطيتي أمامي في كل حين.' },
  { id: 'mercy-03',  text: 'لك وحدك أخطأت، والشر قدامك صنعت.' },
  { id: 'lp-01', text: 'أبانا الذي في السماوات. ليتقدس اسمك.' },
  { id: 'lp-02', text: 'ليأت ملكوتك. لتكن مشيئتك. كما في السماء كذلك على الأرض.' },
  { id: 'lp-03', text: 'خبزنا الذي للغد أعطنا اليوم.' },
  { id: 'lp-04', text: 'وأغفر لنا ذنوبنا كما نغفر نحن أيضا للمذنبين إلينا.' },
  { id: 'lp-05', text: 'ولا تدخلنا في تجربة. لكن نجنا من الشرير.' },
  { id: 'lp-06', text: 'بالمسيح يسوع ربنا لأن لك الملك والقوة والمجد إلى الأبد.' },
  { id: 'lp-07', text: 'آمين.' },
  { id: 'ps50-01', text: 'ارحمني يا الله كعظيم رحمتك، ومثل كثرة رأفتك تمحو إثمي.' },
  { id: 'ps50-02', text: 'اغسلني كثيرا من إثمي ومن خطيتي طهرني،' },
  { id: 'ps50-03', text: 'لأني أنا عارف بإثمي وخطيتي أمامي في كل حين.' },
  { id: 'ps50-04', text: 'لك وحدك أخطأت، والشر قدامك صنعت.' },
  { id: 'ps50-05', text: 'لكي تتبرر في أقوالك. وتغلب إذا حوكمتُ.' },
  { id: 'ps50-06', text: 'لأني هاأنذا بالإثم حبل بي، وبالخطايا ولدتني أمي.' },
  { id: 'ps50-07', text: 'لأنك هكذا قد أحببت الحق،' },
  { id: 'ps50-08', text: 'إذ أوضحت لي غوامض حكمتك ومستوراتها.' },
  { id: 'ps50-09', text: 'تنضح على بزوفاك فأطهر، تغسلني فأبيض أكثر من الثلج.' },
  { id: 'ps50-10', text: 'تسمعني سرورا وفرحا، فتبتهج عظامي المنسحقة.' },
  { id: 'ps50-11', text: 'اصرف وجهك عن خطاياي، وامح كل آثامي.' },
  { id: 'ps50-12', text: 'قلبا نقيا اخلق في يا الله،' },
  { id: 'ps50-13', text: 'وروحا مستقيما جدده في أحشائي.' },
  { id: 'ps50-14', text: 'لا تطرحني من قدام وجهك وروحك القدوس لا تنزعه منى.' },
  { id: 'ps50-15', text: 'امنحني بهجة خلاصك،' },
  { id: 'ps50-16', text: 'وبروح رئاسي عضدني فأعلم الأثمة طرقك والمنافقون إليك يرجعون،' },
  { id: 'ps50-17', text: 'نجني من الدماء يا الله إله خلاصي، فيبتهج لساني بعدلك.' },
  { id: 'ps50-18', text: 'يا رب افتح شفتي، فيخبر فمي بتسبيحك.' },
  { id: 'ps50-19', text: 'لأنك لو آثرت الذبيحة لكنت الآن أعطي،' },
  { id: 'ps50-20', text: 'ولكنك لا تسر بالمحرقات، فالذبيحة لله روح منسحق.' },
  { id: 'ps50-21', text: 'القلب المنكسر والمتواضع لا يرذله الله،' },
  { id: 'ps50-22', text: 'أنعم يا رب بمسرتك على صهيون، ولتبن أسوار أورشليم.' },
  { id: 'ps50-23', text: 'حينئذ تسر بذبائح البر قربانا ومحرقات ويقربون على مذابحك العجول.' },
  { id: 'ps50-24', text: 'هلليلويا.' },
  { id: 'thx-01', text: 'فلنشكر صانع الخيرات الرحوم الله،' },
  { id: 'thx-02', text: 'أبا ربنا وإلهنا ومخلصنا يسوع المسيح.' },
  { id: 'thx-03', text: 'لأنه سترنا وأعاننا، وحفظنا، وقبلنا إليه،' },
  { id: 'thx-04', text: 'وأشفق علينا، وعضدنا، وأتى بنا إلى هذه الساعة.' },
  { id: 'thx-05', text: 'هو أيضًا فلنسأله أن يحفظنا في هذا اليوم المقدس' },
  { id: 'thx-06', text: 'وكل أيام حياتنا بكل سلام، الضابط الكل الرب إلهنا.' },
  { id: 'thx-07', text: 'أيها السيد الرب الإله ضابط الكل أبو ربنا' },
  { id: 'thx-08', text: 'وإلهنا ومخلصنا يسوع المسيح، نشكرك على كل حال،' },
  { id: 'thx-09', text: 'ومن أجل كل حال، وفى كل حال،' },
  { id: 'thx-10', text: 'لأنك سترتنا وأعنتنا وحفظتنا وقبلتنا إليك،' },
  { id: 'thx-11', text: 'وأشفقت علينا وعضدتنا وأتيت بنا إلى هذه الساعة.' },
  { id: 'thx-12', text: 'من أجل هذا نسأل ونطلب من صلاحك يا محب البشر،' },
  { id: 'thx-13', text: 'امنحنا أن نكمل هذا اليوم المقدس وكل أيام حياتنا' },
  { id: 'thx-14', text: 'بكل سلام مع خوفك.' },
  { id: 'thx-15', text: 'كل حسد وكل تجربة وكل فعل الشيطان ومؤامرة الناس الأشرار،' },
  { id: 'thx-16', text: 'وقيام الأعداء الخفيين والظاهرين، انزعها عنا' },
  { id: 'thx-17', text: 'وعن سائر شعبك وعن موضعك المقدس هذا.' },
  { id: 'thx-18', text: 'أما الصالحات والنافعات فارزقنا إياها، لأنك أنت الذي أعطيتنا السلطان' },
  { id: 'thx-19', text: 'أن ندوس الحيات والعقارب وكل قوة العدو' },
  { id: 'thx-20', text: 'ولا تدخلنا في تجربة، لكن نجنا من الشرير.' },
  { id: 'thx-21', text: 'بالنعمة والرأفات ومحبة البشر،' },
  { id: 'thx-22', text: 'اللواتي لابنك الوحيد ربنا وإلهنا ومخلصنا يسوع المسيح.' },
  { id: 'thx-23', text: 'هذا الذي من قبله المجد والإكرام والعزة والسجود' },
  { id: 'thx-24', text: 'تليق بك معه ومع الروح القدس المحيى المساوي لك' },
  { id: 'thx-25', text: 'الآن وكل أوان وإلى دهر الدهور. آمين.' }
];
const BY_ID = {};
LINES.forEach(l => { BY_ID[l.id] = l; });

/* الجمل اللي ليها تسجيل بصوت الطفل جاهز */
const RECORDED = new Set(['welcome', 'cross', 'cross-01', 'cross-02', 'cross-03', 'cross-04', 'cross-05', 'lord-01', 'lord-02', 'lord-03', 'lord-04',
  'lord-05', 'lord-06', 'lord-07', 'lord-08',
  'thanks-01', 'thanks-02', 'thanks-03', 'mercy-01', 'mercy-02', 'mercy-03',
  'lp-01', 'lp-02', 'lp-03', 'lp-04', 'lp-05', 'lp-06', 'lp-07', 'ps50-01', 'ps50-02', 'ps50-03', 'ps50-04', 'ps50-05', 'ps50-06', 'ps50-07', 'ps50-08', 'ps50-09', 'ps50-10', 'ps50-11', 'ps50-12', 'ps50-13', 'ps50-14', 'ps50-15', 'ps50-16', 'ps50-17', 'ps50-18', 'ps50-19', 'ps50-20', 'ps50-21', 'ps50-22', 'ps50-23', 'ps50-24', 'thx-01', 'thx-02', 'thx-03', 'thx-04', 'thx-05', 'thx-06', 'thx-07', 'thx-08', 'thx-09', 'thx-10', 'thx-11', 'thx-12', 'thx-13', 'thx-14', 'thx-15', 'thx-16', 'thx-17', 'thx-18', 'thx-19', 'thx-20', 'thx-21', 'thx-22', 'thx-23', 'thx-24', 'thx-25']);

const GROUPS = [
  { key: 'lord', badge: '١', title: 'أبانا الذي', sub: 'هنقولها جملة جملة',
    ids: ['lp-01', 'lp-02', 'lp-03', 'lp-04', 'lp-05', 'lp-06', 'lp-07'] },
  { key: 'thanks', badge: '٢', title: 'فلنشكر صانع الخيرات', sub: 'صلاة الشكر كاملة',
    ids: ['thx-01', 'thx-02', 'thx-03', 'thx-04', 'thx-05', 'thx-06', 'thx-07', 'thx-08', 'thx-09', 'thx-10', 'thx-11', 'thx-12', 'thx-13', 'thx-14', 'thx-15', 'thx-16', 'thx-17', 'thx-18', 'thx-19', 'thx-20', 'thx-21', 'thx-22', 'thx-23', 'thx-24', 'thx-25'] },
  { key: 'mercy', badge: '٣', title: 'ارحمني يا الله', sub: 'المزمور الخمسون كامل',
    ids: ['ps50-01', 'ps50-02', 'ps50-03', 'ps50-04', 'ps50-05', 'ps50-06', 'ps50-07', 'ps50-08', 'ps50-09', 'ps50-10', 'ps50-11', 'ps50-12', 'ps50-13', 'ps50-14', 'ps50-15', 'ps50-16', 'ps50-17', 'ps50-18', 'ps50-19', 'ps50-20', 'ps50-21', 'ps50-22', 'ps50-23', 'ps50-24'] }
];
const GROUP_BY_KEY = {};
GROUPS.forEach(g => { GROUP_BY_KEY[g.key] = g; });

/* مدح الفعل، مش الطفل */
const CHEERS = [
  'قلتها كاملة من غير ما حد يقولها لك',
  'إنت رشم الصليب لوحدك',
  'صوتك بقى أوضح من امبارح',
  'أنا مبسوط إني بصلي معاك',
  'تعالى نقولها أسرع شوية',
  'خلصت أبانا الذي لآخره',
  'رتّبت الكلمات كلها بنفسك',
  'لقيت الكلمة الناقصة لوحدك',
  'قلت الجملة معايا كلمة كلمة',
  'قعدت وصلّيت للآخر'
];

/* جُمل تشجيع خاصة بالصلاة — مش مكافآت ألعاب */
const PRAY_CHEERS = [
  { id: 'pcheer-01', text: 'ربنا سامعك دلوقتي.' },
  { id: 'pcheer-02', text: 'كلامك طالع من قلبك.' },
  { id: 'pcheer-03', text: 'ربنا فرحان بيك.' },
  { id: 'pcheer-04-m', text: 'أنا فخور إنك بتصلي.' },
  { id: 'pcheer-05', text: 'قلبك بقى أهدى شوية.' },
  { id: 'pcheer-06', text: 'كمّل كده، إنت شاطر.' },
  { id: 'pcheer-07', text: 'صلاتك وصلت لربنا.' },
  { id: 'pcheer-09', text: 'برافو، خلصنا الصلاة.' }
];
const PCHEER_AUDIO = new Set(['pcheer-01', 'pcheer-02', 'pcheer-03', 'pcheer-04-m', 'pcheer-05', 'pcheer-06', 'pcheer-07', 'pcheer-09']);
/* كل جمل التشجيع دي بتتقال بعد ما الصلاة تخلص بس */
const AFTER_CHEERS = PRAY_CHEERS;
function prayCheer() { return AFTER_CHEERS[(dayNumber() + stepIndex) % AFTER_CHEERS.length]; }

const ANIMALS = [
  { e: 'ic-paw', n: 'الأسد' }, { e: 'ic-paw', n: 'القطة' }, { e: 'ic-paw', n: 'البطة' },
  { e: 'ic-paw', n: 'الفيل' }, { e: 'ic-paw', n: 'السلحفاة' }, { e: 'ic-paw', n: 'الفراشة' },
  { e: 'ic-paw', n: 'الخروف' }, { e: 'ic-paw', n: 'الأرنب' }
];

const COLORS = [
  { id: 'cream', c: '#FEFAF0' }, { id: 'sky', c: '#E9F3FB' },
  { id: 'rose', c: '#FDF0EF' }, { id: 'mint', c: '#EEF7EC' },
  { id: 'sand', c: '#FBF3E4' }
];

const CHARS = [
  { id: 'lion',  src: 'assets/companion-lion.svg',  thumb: 'assets/companion-lion.svg',  name: 'الأسد الصغير' },
  { id: 'sheep', src: 'assets/companion-sheep.svg', thumb: 'assets/companion-sheep.svg', name: 'الخروف' },
  { id: 'dove',  src: 'assets/companion-dove.svg',  thumb: 'assets/companion-dove.svg',  name: 'الحمامة' }
];

/* ---------- التخزين ---------- */
const KEY = 'yalla-nesally-v1';
let DB = { voices: {}, name: '', nameSet: false, theme: 'cream', char: 'lion', rhythm: false, rate: 1, auto: false, nameAudio: '', stickers: [], ordLv: 0,
           progress: {}, memorized: {}, lastLine: null, lastDay: null, sessions: 0 };

function loadDB() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const o = JSON.parse(raw);
      DB = Object.assign(DB, o);
      DB.voices = DB.voices || {};
      DB.progress = DB.progress || {};
      DB.memorized = DB.memorized || {};
    }
  } catch (e) {}
  /* مفيش اسم افتراضي: الاسم بيتكتب بس، ولو فاضي مش بننده على حد */
  if (!DB.nameSet) DB.name = '';
  /* تقدّم لعبة الترتيب: رقم المستوى الجاي (يبدأ من ٠). لو الجهاز عليه تقدّم قديم
     من غير ولا آية مخلّصة، نرجّعه لأول مستوى. */
  if (!DB.ordLvMig) {
    if (!Array.isArray(DB.stickers) || !DB.stickers.length) DB.ordLv = 0;
    DB.ordLvMig = true;
  }
  if (typeof DB.ordLv !== 'number' || isNaN(DB.ordLv)) DB.ordLv = 0;
  const _ordMax = (typeof ORD_LEVELS !== 'undefined' && ORD_LEVELS.length) ? ORD_LEVELS.length - 1 : 5;
  DB.ordLv = Math.max(0, Math.min(_ordMax, DB.ordLv));
}
function saveDB() {
  try { localStorage.setItem(KEY, JSON.stringify(DB)); }
  catch (e) { toast('مش قادر أحفظ على الجهاز'); }
}

function dayKey(d) {
  d = d || new Date();
  const p = n => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
}
function today() {
  const k = dayKey();
  if (!DB.progress[k]) DB.progress[k] = { games: [] };
  if (!DB.progress[k].games) DB.progress[k].games = [];
  return DB.progress[k];
}
function yesterday() {
  const d = new Date(Date.now() - 86400000);
  return DB.progress[dayKey(d)];
}
function dayNumber() {
  const d = new Date();
  return Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 86400000);
}

/* ---------- عناصر ---------- */
const $ = s => document.querySelector(s);
const dotsEl = $('#dots') || { innerHTML: '', children: [] };
const skipBtn = $('#skipBtn');
const homeBtn = $('#homeBtn');

let stepIndex = 0;
let flow = [];
let curAudio = null;
let curAudioId = null;
let curTimer = null;
let token = 0;

/* ---------- الصوت ---------- */
const RATES = [1, 1.5, 2];
function rateNow() {
  const r = Number(DB.rate);
  return RATES.indexOf(r) >= 0 ? r : 1;
}
function rateLabel(r) { return r === 1.5 ? '١.٥×' : (r === 2 ? '٢×' : '١×'); }
function applyRate() {
  const r = rateNow();
  if (curAudio) { try { curAudio.playbackRate = r; } catch (e) {} }
  const b = $('#rateBtn');
  if (b) {
    const v = $('#rateVal');
    if (v) v.textContent = rateLabel(r); else b.textContent = rateLabel(r);
  }
  return r;
}
function voiceSrc(id) { return DB.voices[id] || (AUDIO_DIR + id + '.mp3' + AUDIO_VER); }

function stopAll() {
  token++;
  stopTeachAudio();
  if (curTimer) { clearTimeout(curTimer); curTimer = null; }
  if (curAudio) {
    try { curAudio.onended = null; curAudio.pause(); curAudio.removeAttribute('src'); curAudio.load(); } catch (e) {}
    curAudio = null;
    curAudioId = null;
  }
  if ('speechSynthesis' in window) { try { speechSynthesis.cancel(); } catch (e) {} }
}

function speak(id, onDone, fallbackId) {
  stopAll();
  const myToken = token;
  const line = lineOf(id);
  let finished = false;
  const finish = () => {
    if (finished || myToken !== token) return;
    finished = true;
    if (onDone) onDone();
  };
  const a = new Audio(voiceSrc(id));
  curAudio = a;
  curAudioId = id;
  a.preload = 'auto';
  a.playbackRate = rateNow();
  a.preservesPitch = true;
  if ('webkitPreservesPitch' in a) a.webkitPreservesPitch = true;
  a.onended = finish;
  const giveUp = () => {
    if (myToken !== token) return;
    if (fallbackId) { speak(fallbackId, onDone); return; }
    tts(line.text, finish);
  };
  a.onerror = giveUp;
  /* المتصفح رفض يشغّل لوحده (مفيش دوسة من الطفل)؟ بنعلّم السطر عشان أول دوسة تعيده.
     مش بنروح لصوت الجهاز هنا لأن ده كمان ممنوع من غير دوسة، والسطر بيضيع. */
  const blocked = (err) => {
    if (myToken !== token) return;
    if (err && err.name === 'NotAllowedError') { markBlocked(id); finish(); return; }
    giveUp();
  };
  let p;
  try { p = a.play(); } catch (e) { blocked(e); return; }
  if (p && p.catch) p.catch(blocked);
}

/* أول دوسة بعد منع التشغيل التلقائي بتعيد السطر اللي ضاع — على أي شاشة */
let blockedLine = null;
function markBlocked(id) {
  if (blockedLine) return;   /* أول سطر اتمنع هو اللي بيتعاد — عادةً سطر الترحيب */
  const scr = document.querySelector('.screen.active');
  blockedLine = { id: id, screen: scr ? scr.id : '' };
}
function retryBlockedLine() {
  if (!blockedLine) return;
  const b = blockedLine;
  blockedLine = null;
  const scr = document.querySelector('.screen.active');
  if (!scr || scr.id !== b.screen) return;
  speak(b.id);
}
document.addEventListener('pointerdown', retryBlockedLine, true);
document.addEventListener('click', retryBlockedLine, true);

/* سطر جديد بيفضّل سطر احتياطي لو الملف الجديد لسه ما اتحمّلش */
function speakPrefer(id, fallbackId, onDone) {
  speak(id, onDone, fallbackId);
}

/* يقول سطر الكارت، وبعد ما يخلص (أو بعد حد أقصى) يكمّل — عشان الطفل يسمع اختياره كامل */
function speakThen(id, next, maxMs) {
  let done = false;
  const fin = () => { if (done) return; done = true; if (next) next(); };
  speak(id, fin);
  setTimeout(fin, maxMs || 6500);
}

function tts(text, done) {
  if ('speechSynthesis' in window) {
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'ar-EG'; u.rate = 0.88;
      let fired = false;
      const f = () => { if (!fired) { fired = true; done(); } };
      u.onend = f; u.onerror = f;
      speechSynthesis.speak(u);
      curTimer = setTimeout(f, Math.max(3500, text.length * 150));
      return;
    } catch (e) {}
  }
  curTimer = setTimeout(done, Math.max(1500, text.length * 110));
}

/* ---------- إيقاع خفيف ---------- */
let actx = null, pulseId = null;

function startPulse() {
  if (!DB.rhythm || STILL) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === 'suspended') actx.resume();
  } catch (e) { return; }
  stopPulse();
  const beat = () => {
    try {
      const o = actx.createOscillator();
      const g = actx.createGain();
      o.type = 'triangle';
      o.frequency.value = 660;
      g.gain.setValueAtTime(0.0001, actx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.035, actx.currentTime + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + 0.09);
      o.connect(g); g.connect(actx.destination);
      o.start(); o.stop(actx.currentTime + 0.12);
    } catch (e) {}
  };
  beat();
  pulseId = setInterval(beat, 760);
}
function stopPulse() {
  if (pulseId) { clearInterval(pulseId); pulseId = null; }
}

/* ---------- التنقل ---------- */
/* مؤقتات ظهور الاستيكر: لازم تتلغي أول ما الطفل يسيب شاشة اللعبة */
let ordPopTimers = [];
/* صوت قسم الصلاة — معرّف فوق عشان show() تقدر توقفه في أي لحظة */
let nomA = null;
/* حالة قارئ صلاة النوم (جملة جملة) */
let nomPlaying = false, nomSent = 0, nomGap = null, nomPre = {};
function clearOrdPop() {
  ordPopTimers.forEach(clearTimeout);
  ordPopTimers = [];
}

function show(id) {
  stopAll();
  stopPulse();
  stopStoryAudio();
  stopNomAudio();
  if (id !== 's-order') hideOrdSticker();
  document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === id));
  document.body.classList.toggle('no-topbar', id === 's-hub' || id === 's-start');
  paintChars();
  homeBtn.hidden = (id === 's-start' || id === 's-hub');
  skipBtn.hidden = (id !== 's-pray');
}

function go(route) {
  const h = '#/' + route;
  if (location.hash === h) { route2(); return; }
  location.hash = h;
}

/* خلط مصفوفة في مكانها */
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

function route2() {
  const h = location.hash.replace(/^#\/?/, '');
  const p = h.split('/');
  const a = p[0];
  if (!a || a === 'home' || a === 'start') return renderStart();
  if (a === 'name') return renderName(p[1] === '1');
  if (a === 'char') return renderChar();
  if (a === 'hello') return renderHello();
  if (a === 'hub') return renderHub();
  if (a === 'stories') return renderStories();
  if (a === 'story') return renderStory(p[1], parseInt(p[2], 10) || 1);
  if (a === 'pick' || a === 'setup') return startNightPrayer();
  if (a === 'win') return renderWin();
  if (a === 'extra') return renderExtra();
  if (a === 'spont') return renderSpont(p[1] || 'before-play');
  if (a === 'step') return setStep(parseInt(p[1], 10) || 0);
  if (a === 'game') return renderGame(parseInt(p[1], 10) || 1);
  if (a === 'order') return startOrder(p[1] ? parseInt(p[1], 10) : undefined);
  if (a === 'album') return renderAlbum();
  if (a === 'trophy') return renderTrophy();
  if (a === 'nom') return p[1] ? renderNomRead(parseInt(p[1], 10)) : renderNom();
  if (a === 'surprise') return renderSurprise();
  if (a === 'gate') return renderGate();
  if (a === 'parent') return renderParent();
  renderStart();
}
window.addEventListener('hashchange', route2);

/* ---------- مساعدات النسخة الثانية ---------- */
function learnPool() {
  const chosen = GROUPS.filter(g => picked[g.key]).reduce((a, g) => a.concat(g.ids), []);
  const base = chosen.length ? chosen : LINES.filter(l => l.id !== 'welcome' && !/^cross/.test(l.id)).map(l => l.id);
  const fresh = base.filter(id => !DB.memorized[id]);
  return shuffle(fresh.length ? fresh : base.slice());
}
function words(id) {
  return BY_ID[id].text.replace(/[.،!؟]/g, '').split(/\s+/).filter(Boolean);
}
function kidName() { const n = (DB.name || '').trim(); return n || 'بطل'; }
function who() { return 'يا ' + kidName() + '، '; }

/* ---------- ورقة علّمني ---------- */
const TEACH = {
  cross: {
    title: 'إزاي نرشم الصليب؟',
    steps: [
      'ضم صوابعك على بعض.',
      'استعمل إيدك اليمين، اللي بتاكل بيها.',
      'ارفع إيدك عند راسك فوق وقل «باسم الآب».',
      'نزّلها عند بطنك وقل «والابن».',
      'روح على كتفك الشمال وقل «والروح القدس».',
      'إيدك تروح على اليمين وقل «إله واحد آمين».'
    ],
    note: 'ليه بنقولها؟ إحنا بنؤمن إن ربنا واحد في تلات أقانيم: الآب والابن والروح القدس. ولما نرشم الصليب بنفتكر إن يسوع حبنا ومات على الصليب عشانا، وبنبدأ كل حاجة باسمه.'
  },
  lord: {
    title: 'إزاي نصلي «أبانا الذي»؟',
    steps: ['اقعد مرتاح وسمّع الجملة الأول.', 'قولها ورا الصوت بصوتك.', 'لما تخلص دوس على الزرار الأخضر.', 'لو نسيت، دوس على الزرار اللي في النص تسمعها تاني.'],
    note: '«أبانا الذي» هي الصلاة اللي يسوع نفسه علّمها لتلاميذه، عشان نقولها زي ما هي.'
  },
  thanks: {
    title: 'إزاي نصلي صلاة الشكر؟',
    steps: ['سمّع الجملة الأول.', 'قولها ورا الصوت.', 'دوس على الزرار الأخضر تكمل.'],
    note: 'صلاة الشكر بنقولها لما نفتكر كل حاجة حلوة ربنا عملها معانا.'
  },
  mercy: {
    title: 'إزاي نقول «ارحمني يا الله»؟',
    steps: ['سمّع الجملة الأول.', 'قولها وراك بهدوء.', 'دوس على الزرار الأخضر تكمل.'],
    note: 'دي كلمات داود النبي في المزمور الخمسون، بيطلب من ربنا يغفر له ويرحمه.'
  },
  games: {
    title: 'إزاي نلعب؟',
    steps: ['رتّب الكلمات: دوس على الكلمة اللي بتيجي الأول.', 'الكلمة الناقصة: دوس على الكلمة اللي تكمّل الجملة.', 'قول معايا: دوس على الميكروفون واتكلم.', 'صحّحلي: أنا بغلط وانت تقولي الصح.'],
    note: 'مفيش نقاط ولا خسارة. لو غلطت بنجرّب تاني بهدوء.'
  }
};
let teachKey = 'cross';
let teachCur = { key: 'cross', items: [] };
let teachAudio = null, teachTok = 0, teachPlaying = false, teachPos = 0, teachList = [];

/* iOS بيفضل الصوت مقفول لحد أول لمسة من الطفل */
let audioUnlocked = false;
function unlockAudio() {
  if (audioUnlocked) return;
  audioUnlocked = true;
  try {
    const a = new Audio('data:audio/mp3;base64,//uQxAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA');
    a.volume = 0.01;
    const p = a.play();
    if (p && p.catch) p.catch(() => {});
  } catch (e) {}
}
document.addEventListener('pointerdown', unlockAudio, true);
document.addEventListener('touchstart', unlockAudio, true);

function stopTeachAudio() {
  teachTok++;
  teachPlaying = false;
  if (teachAudio) {
    try {
      teachAudio.onended = null; teachAudio.onerror = null; teachAudio.ontimeupdate = null;
      teachAudio.pause();
    } catch (e) {}
    teachAudio = null;
  }
  markTeach(null);
}
function markTeach(idx, frac) {
  document.querySelectorAll('.teach-step,.teach-note').forEach(el => {
    const on = idx !== null && String(el.dataset.i) === String(idx);
    el.classList.toggle('now', on);
    el.style.setProperty('--p', on ? Math.round((frac || 0) * 100) + '%' : '0%');
  });
  const b = $('#teachPlay');
  if (b) b.innerHTML = '<svg class="ic" aria-hidden="true"><use href="#' + (teachPlaying ? 'ic-stop' : 'ic-play') + '"/></svg><span>' + (teachPlaying ? 'وقف' : 'سمّعني') + '</span>';
}
function playTeach(list, startAt) {
  stopAll();
  const my = teachTok;
  teachList = list && list.length ? list : teachCur.items;
  teachPos = startAt || 0;
  teachPlaying = true;
  const key = teachCur.key;
  const step = () => {
    if (my !== teachTok) return;
    if (teachPos >= teachList.length) { teachPlaying = false; teachPos = 0; markTeach(null); return; }
    const it = teachList[teachPos];
    markTeach(it.n, 0);
    const a = new Audio(AUDIO_DIR + 'teach-' + key + '-' + it.n + '.mp3' + AUDIO_VER);
    a.preload = 'auto';
    teachAudio = a;
    let done = false;
    const fin = () => {
      if (done) return;
      done = true;
      if (my !== teachTok) return;
      teachPos++;
      setTimeout(() => { if (my === teachTok) step(); }, 420);
    };
    a.ontimeupdate = () => {
      if (my !== teachTok) return;
      const d = a.duration;
      if (d && isFinite(d) && d > 0) markTeach(it.n, a.currentTime / d);
    };
    a.onended = fin;
    a.onerror = () => { if (my === teachTok) tts(it.text, fin); };
    let p;
    try { p = a.play(); } catch (e) { blocked(); return; }
    if (p && p.catch) p.catch(() => { if (my === teachTok) blocked(); });
  };
  const blocked = () => { teachPlaying = false; teachPos = 0; stopTeachAudio(); };
  step();
}
function toggleTeachPlay() {
  if (teachPlaying) {
    const was = teachPos;
    stopTeachAudio();
    teachPos = was + 1;
    if (teachPos >= teachCur.items.length) teachPos = 0;
    return;
  }
  if (teachPos >= teachCur.items.length) teachPos = 0;
  playTeach(teachCur.items, teachPos);
}
function openTeach(k) {
  const key = k || teachKey;
  const t = TEACH[key];
  if (!t) return;
  stopTeachAudio();
  teachCur = { key: key, items: [] };
  $('#teachTitle').textContent = t.title;
  const body = $('#teachBody');
  body.innerHTML = '';
  t.steps.forEach((s, i) => {
    const d = document.createElement('p');
    d.className = 'teach-step';
    d.dataset.i = i + 1;
    d.innerHTML = '<span class="n">' + (i + 1) + '</span><span>' + s + '</span>';
    body.appendChild(d);
    teachCur.items.push({ n: i + 1, text: s });
  });
  if (t.note) {
    const n = document.createElement('p');
    n.className = 'teach-note';
    n.dataset.i = 'why';
    n.textContent = t.note;
    body.appendChild(n);
    teachCur.items.push({ n: 'why', text: t.note });
  }
  const steps = teachCur.items;
  [...body.querySelectorAll('.teach-step,.teach-note')].forEach((el, i) => {
    el.onclick = () => playTeach(steps, i);
  });
  teachPos = 0;
  markTeach(null);
  $('#teach').classList.add('on');
  $('#teach').setAttribute('aria-hidden', 'false');
}
function closeTeach() {
  stopTeachAudio();
  $('#teach').classList.remove('on');
  $('#teach').setAttribute('aria-hidden', 'true');
}
function setTeach(k) {
  teachKey = k;
  $('#teachBtn').hidden = !k;
}

/* =========================================================
   المدخل — رحلة طفولية
   كل سطر هنا ليه ملف صوت: assets/audio/<id>.mp3
   لو الملف لسه مش موجود، بيرجع لصوت الجهاز
   ========================================================= */
const ENT = [
  /* الجمل دي مسجّلة من غير اسم — الاسم بيتكتب على الشاشة بس */
  { id: 'ent-gate-k',         text: 'أهلاً بيك! أنا هاخدك في رحلة صغيرة نصلي فيها مع بعض. دوس هنا عشان نبدأ.' },
  { id: 'ent-hello-k',        text: 'يلا نصلي مع بعض.' },
  { id: 'ent-pick-q-k',       text: 'تحب نصلي إيه النهاردة؟ اسمع الاقتراحات، ودوس على اللي يعجبك.' },
  { id: 'ent-cross-k',        text: 'يلا بينا نرشم الصليب. حط إيدك فوق.' },
  { id: 'ent-char-q-k',       text: 'مين تحب يمشي معاك؟ دوس على اللي يعجبك.' },
  { id: 'ent-win-k',          text: 'شوف إنجازك! كل يوم تصلي فيه بنحط نجمة.' },
  { id: 'ent-pray-explain-k', text: 'كل جملة هنسمعها مع بعض. وبعدها تقدر تدوس انت عشان نكمّل، أو أخلّيها تمشي لوحدها.' },
  { id: 'ent-extra-q-k',      text: 'عندنا كمان صلوات صغيرة. دوس على اللي يعجبك.' },
  { id: 'ent-gate',        text: 'أهلاً بيك! أنا هاخدك في رحلة صغيرة نصلي فيها مع بعض. دوس هنا عشان نبدأ.' },
  { id: 'ent-name-q',      text: 'اسمك إيه؟ اكتبه في المكان الكبير، وأنا هنده عليك باسمك.' },
  { id: 'ent-name-go',     text: 'دوس هنا لما تخلص.' },
  { id: 'ent-hello2',      text: 'اسم جميل خالص! يلا نصلي مع بعض.' },
  { id: 'ent-pick-q',      text: 'تحب نصلي إيه النهاردة؟ اسمع الاقتراحات، ودوس على اللي يعجبك.' },
  { id: 'ent-pick-lord',   text: 'أبانا الذي.' },
  { id: 'ent-pick-thanks', text: 'صلاة الشكر.' },
  { id: 'ent-pick-mercy',  text: 'ارحمني يا الله.' },
  { id: 'ent-pick-all',    text: 'كل الصلوات مع بعض.' },
  { id: 'ent-pick-ok',     text: 'تمام! دوس هنا عشان نبدأ.' },
  { id: 'ent-hand',        text: 'لو عايز تكمل، دوس هنا.' },
  { id: 'ent-wait',        text: 'أنا مستنيك. دوس هنا وأنا معاك.' },
  { id: 'ent-pray-explain', text: 'كل جملة هنسمعها مع بعض. وبعدها تقدر تدوس انت عشان نكمل، أو أخليها تمشي لوحدها. اختار اللي يريحك.' },
  { id: 'ent-mode-manual', text: 'ماشي! أنا هستنى لما تدوس.' },
  { id: 'ent-mode-auto',   text: 'ماشي! هكمل لوحدي لما تسكت شوية.' },
  { id: 'ent-pray-go',     text: 'دوس هنا عشان نكمل.' },
  { id: 'ent-win',         text: 'شوف إنجازك! كل يوم تصلي فيه بنحط نجمة.' },
  { id: 'ent-cross',       text: 'يلا بينا نرشم الصليب. حط إيدك فوق.' },
  { id: 'ent-char-q',      text: 'مين تحب يمشي معاك في الرحلة؟ دوس على اللي يعجبك.' },
  { id: 'ent-char-ok',     text: 'تمام! هو ده صاحبك، وهيفضل معاك لحد الآخر.' },
  { id: 'ent-extra-q',     text: 'عندنا كمان صلوات صغيرة. دوس على اللي يعجبك.' },
  { id: 'extra-morning',   text: 'يا رب، شكرا إنك صحيتني النهاردة. خليك معايا في كل حاجة أعملها. آمين.' },
  { id: 'extra-before-eat', text: 'يا رب، بارك الأكل ده، وكل اللي تعب عشانه. آمين.' },
  { id: 'extra-after-eat', text: 'شكرا يا رب إنك شبعتنا. خلي في أكل لكل طفل. آمين.' },
  { id: 'extra-before-play', text: 'يا رب، خليك معايا وأنا بلعب، وخلي كل حاجة أعملها تفرحك. آمين.' },
  { id: 'extra-night',     text: 'يا رب، احفظني وأنا نايم، واحفظ بابا وماما. آمين.' },
  /* أسطر الواجهة الجديدة — صوت Fenrir */
  { id: 'ui-hub-q',      text: 'إيه اللي تحب نعمله النهاردة؟ عندك تلاتة: نصلي، نرتب الآية، ولا نحكي قصة.' },
  { id: 'ui-hub-q2',     text: 'إيه اللي تحب نعمله النهاردة؟ أصلي، ولا رتّب، ولا قصة، ولا صلوات، ولا ألوان؟' },
  { id: 'ui-hub-pray',   text: 'نصلي! هنقرا صلاة النوم مع بعض.' },
  { id: 'ui-hub-game',   text: 'رتب الآية! هتسمع الآية، وبعدين ترتب كروتها.' },
  { id: 'ui-hub-story',  text: 'نحكي قصة! هفتحلك قصة ونقراها سوا.' },
  { id: 'ui-nom-q',      text: 'دي صلاة النوم، سبعة وعشرين حتة. دوس «ابدأ من الأول» ونمشي حتة حتة.' },
  { id: 'ui-nom-play',   text: 'خلصنا! يلا نلعب لعبة الآية.' },
  { id: 'ui-stories-q',  text: 'دول القصص. دوس على أي قصة تعجبك، وأنا هقراها لك.' },
  { id: 'ui-story-open', text: 'يلا نسمع القصة دي.' },
  { id: 'ui-album-q',    text: 'دي الاستيكرات اللي كسبتها. كل آية ترتبها تاخد استيكر.' },
  { id: 'ui-hub-extra',  text: 'صلوات صغيرة! صلاة الصبح، وقبل الأكل، وبعد الأكل، وقبل اللعب، وقبل النوم.' },
  { id: 'ui-hub-color',  text: 'يلا نلون! اختار لون ولوّن معايا.' }
];
const ENT_BY_ID = {};
ENT.forEach(l => { ENT_BY_ID[l.id] = l; });
function lineOf(id) { return BY_ID[id] || ENT_BY_ID[id] || { id: id, text: verseLineText(id) }; }

/* ---------- الاسم: مسجّل جوه الجمل نفسها (قرار ٣) ---------- */
/* مفيش نطق منفصل للاسم ولا صوت جهاز: كل جملة ملف واحد بصوت واحد. */
let nameAudioEl = null;
function hasNameAudio() { return false; }
function stopNameAudio() {}
function sayName(done) { if (done) done(); }

/* الاسم بقى جوه الملف، فبنشغّل الجملة زي ما هي */
function sayWithName(lineId, done) {
  stopAll();
  if (lineId) speak(lineId, done);
  else if (done) done();
}

function sayNameThenPrompt(lineId, target, delay) {
  hideHand();
  if (target) {
    handTarget = target;
    handTimer = setTimeout(() => {
      if (handTarget !== target) return;
      placeHand(target);
      idleTimer = setTimeout(() => {
        if (handTarget !== target) return;
        placeHand(target);
        speak('ent-wait');
      }, 14000);
    }, delay == null ? 1600 : delay);
  }
  sayWithName(lineId, () => {
    if (target && handTarget === target) speak('ent-hand');
  });
}

/* ---------- مسار الرحلة ---------- */
const TRAIL = ['ic-pencil', 'ic-pray', 'ic-cross', 'ic-star'];
function initTrails() {
  document.querySelectorAll('.trail').forEach(el => {
    if (el.dataset.ready) return;
    el.dataset.ready = '1';
    el.innerHTML =
      '<svg viewBox="0 0 300 34" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="M16 24 C 64 4 102 30 152 18 S 244 4 284 20" fill="none" stroke="#E0C79A" ' +
      'stroke-width="6" stroke-linecap="round" stroke-dasharray="1 12"/></svg>' +
      TRAIL.map((e, i) => '<i class="stop" data-s="' + i + '"><svg class="ic" aria-hidden="true"><use href="#' + e + '"/></svg></i>').join('');
  });
}
function setTrail(step) {
  initTrails();
  document.querySelectorAll('.trail').forEach(el => {
    el.dataset.step = step;
    Array.prototype.forEach.call(el.querySelectorAll('.stop'), (s, i) => {
      s.classList.toggle('on', i === step);
      s.classList.toggle('done', i < step);
    });
  });
}

/* ---------- اليد اللي بتاخد بإيد الطفل ---------- */
let handTimer = null, idleTimer = null, handTarget = null;
let nameRec = null;

function placeHand(target) {
  const h = $('#handGuide');
  if (!h || !target || !document.body.contains(target)) return;
  const r = target.getBoundingClientRect();
  h.style.left = Math.round(r.left + r.width / 2) + 'px';
  h.style.top = Math.round(Math.min(r.bottom - 2, window.innerHeight - 54)) + 'px';
  h.classList.add('on');
}
function hideHand() {
  clearTimeout(handTimer); clearTimeout(idleTimer);
  handTimer = null; idleTimer = null; handTarget = null;
  const h = $('#handGuide');
  if (h) h.classList.remove('on');
}
/* يقول الجملة، وبعدها اليد تظهر على الزرار وتقول «دوس هنا» */
function entPrompt(lineId, target, delay) {
  hideHand();
  if (target) {
    handTarget = target;
    handTimer = setTimeout(() => {
      if (handTarget !== target) return;
      placeHand(target);
      idleTimer = setTimeout(() => {
        if (handTarget !== target) return;
        placeHand(target);
        speak('ent-wait');
      }, 14000);
    }, delay == null ? 1600 : delay);
  }
  if (lineId) {
    speak(lineId, () => {
      if (target && handTarget === target) speak('ent-hand');
    });
  }
}

/* ---------- كونفيتي ---------- */
function confetti() {
  const box = $('#confetti');
  if (!box) return;
  box.innerHTML = '';
  const cols = ['#F3B84C', '#EEA08A', '#8FAE72', '#7FB6D9', '#F2D06B', '#C89BE0'];
  for (let i = 0; i < 26; i++) {
    const s = document.createElement('i');
    s.style.left = Math.round(Math.random() * 94) + '%';
    s.style.background = cols[i % cols.length];
    s.style.animationDelay = (Math.random() * 0.5).toFixed(2) + 's';
    s.style.animationDuration = (1.1 + Math.random() * 0.9).toFixed(2) + 's';
    box.appendChild(s);
  }
  setTimeout(() => { box.innerHTML = ''; }, 2600);
}

/* ---------- حالة المدخل ---------- */
let picked = { lord: false, thanks: false, mercy: false };
let nameEditing = false;
let pickOrder = [];


function charSrc() {
  const c = CHARS.find(x => x.id === DB.char) || CHARS[0];
  return c.src;
}

function paintChars() {
  const src = charSrc();
  Array.prototype.forEach.call(document.querySelectorAll('img[data-char]'), img => {
    if (img.getAttribute('src') !== src) img.setAttribute('src', src);
  });
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', DB.theme || 'cream');
}

/* ---------- ٠) بوابة الرحلة ---------- */
function renderStart() {
  show('s-start');
  setTeach(null);
  setTrail(0);
  const name = (DB.name || '').trim();
  const row = $('#startHelloRow');
  if (name) {
    $('#startHello').textContent = 'أهلاً يا ' + name + '!';
    row.hidden = false;
    $('#startGo').textContent = 'يلا نبدأ';
  } else {
    row.hidden = true;
    $('#startGo').textContent = 'يلا نبدأ';
  }
  sayNameThenPrompt('ent-gate-k', $('#startGo'));
  /* مقدمة تفاعلية: دوسة على الصورة → زووم وضوء ناحية المسيح */
  const hero = document.querySelector('#s-start .sp-hero');
  if (hero) {
    hero.onclick = () => {
      if (hero.classList.contains('lit')) return;
      hero.classList.add('lit');
      setTimeout(() => hero.classList.remove('lit'), 1600);
      if (curAudioId !== 'ent-gate-k') speak('ent-gate-k');
    };
  }
}

/* ---------- ١) اسم الطفل ---------- */
function renderName(editing) {
  nameEditing = !!editing;
  show('s-name');
  setTeach(null);
  setTrail(0);
  $('#s-name').classList.remove('kb');
  const inp = $('#nameInput');
  inp.value = DB.name || '';
  $('#nameBubble').textContent = 'اسمك إيه؟';
  $('#nameDone').textContent = 'يلا';
  entPrompt('ent-name-q', inp, 1200);
}

/* ---------- ١ب) اختيار الشخصية ---------- */
function renderChar() {
  show('s-char');
  setTeach(null);
  setTrail(0);
  const row = $('#charRow');
  row.innerHTML = '';
  const sel = CHARS.find(c => c.id === DB.char) || CHARS[0];
  CHARS.forEach(c => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'char-card' + (c.id === sel.id ? ' on' : '');
    b.innerHTML = '<img src="' + (c.thumb || c.src) + '" alt=""><span>' + c.name + '</span>';
    b.onclick = () => {
      hideHand();
      DB.char = c.id;
      saveDB();
      paintChars();
      Array.prototype.forEach.call(row.children, x => x.classList.toggle('on', x === b));
      $('#charGo').hidden = false;
      speak('ent-char-ok', () => entPrompt(null, $('#charGo'), 400));
    };
    row.appendChild(b);
  });
  if (sel && CHARS.length > 1) {
    $('#charGo').hidden = false;
  }
  entPrompt('ent-char-q-k', row.children[0]);
}

/* ---------- ٢) تشجيع بعد الاسم ---------- */
function renderHello() {
  show('s-hello');
  setTeach(null);
  setTrail(1);
  $('#helloLine').textContent = 'يلا نصلي مع بعض.';
  confetti();
  sayNameThenPrompt('ent-hello-k', $('#helloNext'));
}

/* ---------- ٣) نصلي إيه النهاردة ---------- */
/* مدخل صلاة النوم: من غير سؤال — الصليب وبعدها الأقسام */
function startNightPrayer() {
  hideHand();
  flow = [{ t: 'cross' }, { t: 'nomlist' }];
  stepIndex = 0;
  go('step/0');
}

/* شاشة السؤال اتشالت: صلاة النوم هي الصلاة الوحيدة، فالدوس على «أصَلّي» بيدخل على طول */
function renderPick() { startNightPrayer(); }

/* ---------- الهب الرئيسي + عالم القصص ---------- */
/* كل قصة = عنوان + غلاف + صفحات (صورة + نص + صوت). زوّد قصص جديدة في المصفوفة دي بس. */
const STORIES = [
{
  "id": "2026-11-27-khartoush-new-neighbor",
  "title": "خرتوش والجار الجديد",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/2026-11-27-khartoush-new-neighbor/images/cover.jpg",
  "pages": [
    {
      "img": "assets/stories/2026-11-27-khartoush-new-neighbor/images/page-01.jpg",
      "audio": "assets/stories/2026-11-27-khartoush-new-neighbor/audio/p01.mp3",
      "text": "خرتوش الخرتيت الصغير بكابه الأصفر بيلعب كورة في المرج... إيه ده؟ عربية كبيرة محملة صناديق واقفة جنب البيت اللي جنبهم! في حد جديد جاي يسكن هنا؟"
    },
    {
      "img": "assets/stories/2026-11-27-khartoush-new-neighbor/images/page-02.jpg",
      "audio": "assets/stories/2026-11-27-khartoush-new-neighbor/audio/p02.mp3",
      "text": "نزل من العربية كسلول الكسلان الصغير، ماسك شنتيته وواقف مكسوف شوية. خرتوش ابتسم ولوّح بإيده عالي: أهلًا أهلًا! لوّح إنت كمان: أهلًا يا كسلول!"
    },
    {
      "img": "assets/stories/2026-11-27-khartoush-new-neighbor/images/page-03.jpg",
      "audio": "assets/stories/2026-11-27-khartoush-new-neighbor/audio/p03.mp3",
      "text": "خرتوش قال: أنا خرتوش! تعالى أوريك الحتة الحلوة دي. كسلول ابتسم ومشي وراه خطوة... خطوة... وخرتوش استناه بقلب حنين."
    },
    {
      "img": "assets/stories/2026-11-27-khartoush-new-neighbor/images/page-04.jpg",
      "audio": "assets/stories/2026-11-27-khartoush-new-neighbor/audio/p04.mp3",
      "text": "أول حتة: شجرة التين الكبيرة! فوقاها عصفورة زرقا بتغني أحلى غنوة. خرتوش شاور عليها: شايف العصفورة فين؟ أشاور عليها إنت كمان!"
    },
    {
      "img": "assets/stories/2026-11-27-khartoush-new-neighbor/images/page-05.jpg",
      "audio": "assets/stories/2026-11-27-khartoush-new-neighbor/audio/p05.mp3",
      "text": "ورى الشجرة الترعة الحلوة، والبط الصغير بيعوم ورا بعضه: بب بب! عد معانا البط: واحد... اتنين... تلاتة!"
    },
    {
      "img": "assets/stories/2026-11-27-khartoush-new-neighbor/images/page-06.jpg",
      "audio": "assets/stories/2026-11-27-khartoush-new-neighbor/audio/p06.mp3",
      "text": "خرتوش نادى أصحابه: سنجوب! ببغون! تعالوا اتعرفوا على جارنا الجديد! الكل لوّح وقال بصوت عالي: أهلًا يا كسلول!"
    },
    {
      "img": "assets/stories/2026-11-27-khartoush-new-neighbor/images/page-07.jpg",
      "audio": "assets/stories/2026-11-27-khartoush-new-neighbor/audio/p07.mp3",
      "text": "لعبوا كلهم استغماية في المرج. كسلول استخبى ورا الشجرة وبيضحك، وسنجوب لقاه! ضحكوا كلهم ضحكة كبيرة مليانة فرح."
    },
    {
      "img": "assets/stories/2026-11-27-khartoush-new-neighbor/images/page-08.jpg",
      "audio": "assets/stories/2026-11-27-khartoush-new-neighbor/audio/p08.mp3",
      "text": "وعند الغروب قعدوا الأصحاب سوا. كسلول قال: أنا مبسوط... بقى عندي أصحاب! خرتوش قال: وإحنا مبسوطين عشان إنت جارنا! لوّح باي باي: بكرة يوم جديد!"
    }
  ]
},
{
  "id": "2026-11-26-lemon-treasure-map",
  "title": "ليمون وخريطة الكنز",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/2026-11-26-lemon-treasure-map/images/cover.jpg",
  "pages": [
    {
      "img": "assets/stories/2026-11-26-lemon-treasure-map/images/page-01.jpg",
      "audio": "assets/stories/2026-11-26-lemon-treasure-map/audio/p01.mp3",
      "text": "ليمون ليمور صغير بشنطته الصفرا، بيحب المغامرات! والنهارده لقى حاجة غريبة تحت الشجرة: خريطة قديمة لكنز مخفي!"
    },
    {
      "img": "assets/stories/2026-11-26-lemon-treasure-map/images/page-02.jpg",
      "audio": "assets/stories/2026-11-26-lemon-treasure-map/audio/p02.mp3",
      "text": "ليمون جري ورّى الخريطة لماما. ماما ابتسمت وقالت: يا سلام، مغامرة حلوة! بس الكنوز بتتحلى مع الأصحاب. ليمون قال: هقول لأصحابي يلحقوني!"
    },
    {
      "img": "assets/stories/2026-11-26-lemon-treasure-map/images/page-03.jpg",
      "audio": "assets/stories/2026-11-26-lemon-treasure-map/audio/p03.mp3",
      "text": "ليمون نادى صاحبيه سنجوب السنجاب وببغون الببغاء: معايا خريطة كنز! تحبوا تيجوا معايا؟ صاحبيه فرحوا وقالوا: أكيد! هز راسك أيوه وقول: يلا بينا!"
    },
    {
      "img": "assets/stories/2026-11-26-lemon-treasure-map/images/page-04.jpg",
      "audio": "assets/stories/2026-11-26-lemon-treasure-map/audio/p04.mp3",
      "text": "أول علامة في الخريطة: شجرة كبيرة عليها قلب! التلاتة وقفوا يدوروا حواليهم... شاور على الشجرة الكبيرة: هي دي؟ برافو عليكو، لقوها!"
    },
    {
      "img": "assets/stories/2026-11-26-lemon-treasure-map/images/page-05.jpg",
      "audio": "assets/stories/2026-11-26-lemon-treasure-map/audio/p05.mp3",
      "text": "تاني علامة: عدّي الترعة على الحجارة! ليمون نط حتة... حتة... وصاحبيه وراه وضحكهم عالي. اقفز إنت كمان: حتة... حتة!"
    },
    {
      "img": "assets/stories/2026-11-26-lemon-treasure-map/images/page-06.jpg",
      "audio": "assets/stories/2026-11-26-lemon-treasure-map/audio/p06.mp3",
      "text": "وفجأة الطريق بقى طريقين: واحد حوالين التل المليان ورد، والتاني جوه غابة البامبو! ليمون بص في الخريطة وقال: رأيكو نروح فين؟ شاور على الطريق اللي يعجبك!"
    },
    {
      "img": "assets/stories/2026-11-26-lemon-treasure-map/images/page-07.jpg",
      "audio": "assets/stories/2026-11-26-lemon-treasure-map/audio/p07.mp3",
      "text": "وتحت دوار الشمس الكبير... لقوا الكنز! صندوق خشب مليان كور وطيارة ورق وفقاعات! ليمون قال: الكنز ده بتاعنا كلنا! صفق معاهم: برافو!"
    },
    {
      "img": "assets/stories/2026-11-26-lemon-treasure-map/images/page-08.jpg",
      "audio": "assets/stories/2026-11-26-lemon-treasure-map/audio/p08.mp3",
      "text": "وعند الغروب لعبوا كلهم سوا بالكنز الجديد: طيارة ورق طايرة، وكورة بتتقافز، وفقاعات في السما. ليمون قال: أحلى كنز؟ إننا نلعب سوا! لوّح للأصحاب: تصبحوا على خير!"
    }
  ]
},
{
  "id": "2026-11-25-tato-rain-friend",
  "title": "طاطو وصديق المطر",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/2026-11-25-tato-rain-friend/images/cover.jpg",
  "pages": [
    {
      "img": "assets/stories/2026-11-25-tato-rain-friend/images/page-01.jpg",
      "audio": "assets/stories/2026-11-25-tato-rain-friend/audio/p01.mp3",
      "text": "طاطو الطاووس الأزرق طلع يتمشى... ولقى قدامه طريقين: طريق يروح البحيرة، وطريق يروح الجبل! وقف يفكر: أروح فين النهارده؟ ساعده يختار: شاور على الطريق اللي يعجبك!"
    },
    {
      "img": "assets/stories/2026-11-25-tato-rain-friend/images/page-02.jpg",
      "audio": "assets/stories/2026-11-25-tato-rain-friend/audio/p02.mp3",
      "text": "طاطو اختار طريق البحيرة! ولما وصل، بص في المية ولقى طائر أزرق بيبص له من تحت! طاطو ضحك: ده أنا! سلّم على طاطو وعلى الطائر اللي في المية: أهلًا أهلًا!"
    },
    {
      "img": "assets/stories/2026-11-25-tato-rain-friend/images/page-03.jpg",
      "audio": "assets/stories/2026-11-25-tato-rain-friend/audio/p03.mp3",
      "text": "فجأة... شب! ضفدع صغير نط من المية وقال: أنا فرفور! تعالى نلعب في المية سوا! طاطو فرح ونط معاه... اقفز إنت كمان: شب... شب!"
    },
    {
      "img": "assets/stories/2026-11-25-tato-rain-friend/images/page-04.jpg",
      "audio": "assets/stories/2026-11-25-tato-rain-friend/audio/p04.mp3",
      "text": "وفي وسط اللعب، السما نزّلت مطر! طاطو نادى: تعالى يا فرفور، تحت الورقة الكبيرة! الورقة كفت الاتنين، وقعدوا يضحكوا ويسمعوا صوت المطر: بَط... بَط... بَط!"
    },
    {
      "img": "assets/stories/2026-11-25-tato-rain-friend/images/page-05.jpg",
      "audio": "assets/stories/2026-11-25-tato-rain-friend/audio/p05.mp3",
      "text": "المطر وقف... وطلعت قوس قزح بألوانها الحلوة! طاطو فتح جناحه وقال: بص يا فرفور، أحلى حاجة بعد المطر! شاور على ألوان قوس قزح وعدّها معاهم!"
    },
    {
      "img": "assets/stories/2026-11-25-tato-rain-friend/images/page-06.jpg",
      "audio": "assets/stories/2026-11-25-tato-rain-friend/audio/p06.mp3",
      "text": "طاطو وفرفور طلعوا فوق التل يشوفوا الدنيا كلها: البحيرة والشجر والشمس. فرفور قال: أنا مبسوط إني لقيت صاحب زيك! افتح دراعاتك زيهم وقول: الدنيا حلوة!"
    },
    {
      "img": "assets/stories/2026-11-25-tato-rain-friend/images/page-07.jpg",
      "audio": "assets/stories/2026-11-25-tato-rain-friend/audio/p07.mp3",
      "text": "طاطو قال: عندي حركة سرية... وقفة على رجل واحدة! فرفور بص بعينين كبيرة وقال: برافو يا طاطو، علّمني! جرّب إنت كمان: قف على رجل واحدة زي طاطو!"
    },
    {
      "img": "assets/stories/2026-11-25-tato-rain-friend/images/page-08.jpg",
      "audio": "assets/stories/2026-11-25-tato-rain-friend/audio/p08.mp3",
      "text": "وقبل ما يروحوا، طاطو عمل المفاجأة الكبيرة: فتح ديله زي المروحة الملونة! فرفور صفق من الفرحة. طاطو قال: أحلى حاجة النهارده؟ صاحب جديد زيك! لوّح لطاطو وفرفور: تصبحوا على خير!"
    }
  ]
},
{
  "id": "2026-11-24-zanzouna-use-your-words",
  "title": "زنزونة بتقولها بكلامها",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/2026-11-24-zanzouna-use-your-words/images/cover.jpg",
  "pages": [
    {
      "img": "assets/stories/2026-11-24-zanzouna-use-your-words/images/page-01.jpg",
      "audio": "assets/stories/2026-11-24-zanzouna-use-your-words/audio/p01.mp3",
      "text": "زنزونة نحلة صغيرة صفرا، بتحب تطير في حقل الورد مع ماما، وتشم أحلى ريحة من كل وردة!"
    },
    {
      "img": "assets/stories/2026-11-24-zanzouna-use-your-words/images/page-02.jpg",
      "audio": "assets/stories/2026-11-24-zanzouna-use-your-words/audio/p02.mp3",
      "text": "يوم من الأيام، زنزونة شافت أحلى وردة صفرا في الحقل... بس صاحبتها لولو وصلتها الأول! زنزونة زعلت وعملت تزنّ وتعيط."
    },
    {
      "img": "assets/stories/2026-11-24-zanzouna-use-your-words/images/page-03.jpg",
      "audio": "assets/stories/2026-11-24-zanzouna-use-your-words/audio/p03.mp3",
      "text": "ماما حضنتها وقالت: الزعل حاجة طبيعية يا زنزونة... بس بدل العياط، قوليها بكلامك! عدّي على صوابعك: واحد، اتنين، تلاتة... وبعدين قولي اللي جواكي."
    },
    {
      "img": "assets/stories/2026-11-24-zanzouna-use-your-words/images/page-04.jpg",
      "audio": "assets/stories/2026-11-24-zanzouna-use-your-words/audio/p04.mp3",
      "text": "زنزونة عدت على صوابعها الصغيرة... وبعدين قالت: أنا زعلانة... كنت نفسي في الوردة الصفرا! لولو سمعتها وقالت: ما تشيليش هم! تعالي نلعب في الوردة سوا!"
    },
    {
      "img": "assets/stories/2026-11-24-zanzouna-use-your-words/images/page-05.jpg",
      "audio": "assets/stories/2026-11-24-zanzouna-use-your-words/audio/p05.mp3",
      "text": "زنزونة ولولو لعبوا سوا وضحكوا كتير أوي. زنزونة قالت: قولتها بكلامي... وبقى عندي لعبة أحلى من الأول!"
    },
    {
      "img": "assets/stories/2026-11-24-zanzouna-use-your-words/images/page-06.jpg",
      "audio": "assets/stories/2026-11-24-zanzouna-use-your-words/audio/p06.mp3",
      "text": "بعدين الفراشة طارت بعيد، وزنزونة حسّت إنها لوحدها وعينيها دمعت... بس افتكرت كلام ماما: عدت واحد، اتنين، تلاتة... وقالت: أنا حاسة إني لوحدي... حد يلعب معايا؟"
    },
    {
      "img": "assets/stories/2026-11-24-zanzouna-use-your-words/images/page-07.jpg",
      "audio": "assets/stories/2026-11-24-zanzouna-use-your-words/audio/p07.mp3",
      "text": "لولو والفراشة جريوا عليها وقالوا: إحنا هنا يا زنزونة! ولعبوا كلهم سوا في الحقل لحد ما الشمس غربت."
    },
    {
      "img": "assets/stories/2026-11-24-zanzouna-use-your-words/images/page-08.jpg",
      "audio": "assets/stories/2026-11-24-zanzouna-use-your-words/audio/p08.mp3",
      "text": "بالليل زنزونة قالت لماما: النهارده قولتها بكلامي مرتين! ماما حضنتها وقالت: برافو يا زنزونة... كلامك الحلو بيوصّل اللي جواكي لكل اللي بيحبوكي!"
    }
  ]
},
{
  "id": "2026-11-23-noqta-try-again",
  "title": "نقطة بتحاول تاني",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/2026-11-23-noqta-try-again/images/cover.jpg",
  "pages": [
    {
      "img": "assets/stories/2026-11-23-noqta-try-again/images/page-01.jpg",
      "audio": "assets/stories/2026-11-23-noqta-try-again/audio/p01.mp3",
      "text": "نقطة دعسوقة صغيرة حمرا، بتحب تشوف الدعاسيق الكبيرة وهي طايرة لفوق دوار الشمس العالي... وبتتمنى توصل هي كمان!"
    },
    {
      "img": "assets/stories/2026-11-23-noqta-try-again/images/page-02.jpg",
      "audio": "assets/stories/2026-11-23-noqta-try-again/audio/p02.mp3",
      "text": "نقطة رفرفت بجناحاتها الصغيرة وطارت شوية... وبعدين وقعت على ورقة ناعمة! جربت تاني... ووقعت تاني."
    },
    {
      "img": "assets/stories/2026-11-23-noqta-try-again/images/page-03.jpg",
      "audio": "assets/stories/2026-11-23-noqta-try-again/audio/p03.mp3",
      "text": "نقطة قعدت على الورقة زعلانة وعينيها مدمعة: «مش هعرف أطير أبد... الموضوع صعب أوي!»"
    },
    {
      "img": "assets/stories/2026-11-23-noqta-try-again/images/page-04.jpg",
      "audio": "assets/stories/2026-11-23-noqta-try-again/audio/p04.mp3",
      "text": "ماما جات جنبها وحضنتها: «الطيران صعب في الأول على الكل يا نقطة. خدي نفس عميق وقولي: أنا لسه بتعلم... هجرب تاني!»"
    },
    {
      "img": "assets/stories/2026-11-23-noqta-try-again/images/page-05.jpg",
      "audio": "assets/stories/2026-11-23-noqta-try-again/audio/p05.mp3",
      "text": "نقطة حطت إيدها على بطنها وخدت نفس عميق... وطلعته براحة. ماما قالت: «مش لازم توصلي دوار الشمس الأول... اطيري للوردة الصغيرة دي!»"
    },
    {
      "img": "assets/stories/2026-11-23-noqta-try-again/images/page-06.jpg",
      "audio": "assets/stories/2026-11-23-noqta-try-again/audio/p06.mp3",
      "text": "نقطة جربت: طيران صغير من ورقة لوردة... ونجحت! وبعدين وردة أعلى شوية... ونجحت تاني! وكل مرة بتقول: «هجرب تاني!»"
    },
    {
      "img": "assets/stories/2026-11-23-noqta-try-again/images/page-07.jpg",
      "audio": "assets/stories/2026-11-23-noqta-try-again/audio/p07.mp3",
      "text": "وبعد ما استراحت وجمعت قوتها، رفرفت بجناحاتها وطارت لفوق فوق... ووصلت دوار الشمس! النحلة والفراشة صقفولها من الفرحة!"
    },
    {
      "img": "assets/stories/2026-11-23-noqta-try-again/images/page-08.jpg",
      "audio": "assets/stories/2026-11-23-noqta-try-again/audio/p08.mp3",
      "text": "آخر اليوم نقطة قالت لماما: «أنا مابطلتش... جربت تاني وقدرت!» وماما حضنتها وقالت: «برافو يا نقطة... المحاولة تاني هي السر!»"
    }
  ]
},
{
  "id": "2026-11-22-fahdou-speed",
  "title": "فهدوء وسرعته الحلوة",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/2026-11-22-fahdou-speed/images/cover.jpg",
  "pages": [
    {
      "img": "assets/stories/2026-11-22-fahdou-speed/images/page-01.jpg",
      "audio": "assets/stories/2026-11-22-fahdou-speed/audio/p01.mp3",
      "text": "ده فهدوء... فهد صغير بيحب الجري أوي! أسرع واحد في الجنينة كلها، وبيجري في كل حتة: برّه... وجوه البيت كمان!"
    },
    {
      "img": "assets/stories/2026-11-22-fahdou-speed/images/page-02.jpg",
      "audio": "assets/stories/2026-11-22-fahdou-speed/audio/p02.mp3",
      "text": "فهدوء بيجري جوه البيت: من الصالة للمطبخ ومن المطبخ للأوضة! الورق بيطير واللعب بتتناثر وراه..."
    },
    {
      "img": "assets/stories/2026-11-22-fahdou-speed/images/page-03.jpg",
      "audio": "assets/stories/2026-11-22-fahdou-speed/audio/p03.mp3",
      "text": "مرة ورجله اتزحلقت وهو بيجري! كوباية العصير على الترابيزة مالت... بس ماما مسكتها بهدوء. فهدوء اتخض ووقف مكانه."
    },
    {
      "img": "assets/stories/2026-11-22-fahdou-speed/images/page-04.jpg",
      "audio": "assets/stories/2026-11-22-fahdou-speed/audio/p04.mp3",
      "text": "ماما نزلت لمستوى عينيه وقالت بحنية: «سرعتك هدية حلوة يا فهدوء... بس جوه البيت مشي يا بطل، وبرّه اجري على كيفك!»"
    },
    {
      "img": "assets/stories/2026-11-22-fahdou-speed/images/page-05.jpg",
      "audio": "assets/stories/2026-11-22-fahdou-speed/audio/p05.mp3",
      "text": "لعبوا مع بعض لعبة «مشية البطل»: خطوة بطيئة وثابتة ورا بعض... فهدوء ضحك وقال: «أنا ماشي بهدوء زي البطل!»"
    },
    {
      "img": "assets/stories/2026-11-22-fahdou-speed/images/page-06.jpg",
      "audio": "assets/stories/2026-11-22-fahdou-speed/audio/p06.mp3",
      "text": "تاني يوم في الحضانة، فهدوء كان عايز يجري في الطرقة... بس فاكر! حط إيده على صدره وقال لنفسه: «مشي يا بطل»، ومشي بهدوء لحد الفصل."
    },
    {
      "img": "assets/stories/2026-11-22-fahdou-speed/images/page-07.jpg",
      "audio": "assets/stories/2026-11-22-fahdou-speed/audio/p07.mp3",
      "text": "وفي وقت اللعب برّه قالت الميس: «دلوقتي وقت الجري!» فهدوء جري بكل سرعته مع صاحبه الأرنب... أسعد جري في الدنيا!"
    },
    {
      "img": "assets/stories/2026-11-22-fahdou-speed/images/page-08.jpg",
      "audio": "assets/stories/2026-11-22-fahdou-speed/audio/p08.mp3",
      "text": "آخر اليوم فهدوء قال لماما: «أنا بقيت أعرف أستخدم سرعتي صح... جوه مشي وبرّه اجري!» وماما حضنته وقالت: «برافو يا بطل!»"
    }
  ]
},
{
  "id": "2026-11-21-fululu-body-signals",
  "title": "فلولو بيسمع جسمه",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/2026-11-21-fululu-body-signals/images/cover.jpg",
  "pages": [
    {
      "img": "assets/stories/2026-11-21-fululu-body-signals/images/page-01.jpg",
      "audio": "assets/stories/2026-11-21-fululu-body-signals/audio/p01.mp3",
      "text": "فلولو فلامنجو صغير لونه وردي، بيحب يلعب ويجري ويقف على رجل واحدة طول اليوم."
    },
    {
      "img": "assets/stories/2026-11-21-fululu-body-signals/images/page-02.jpg",
      "audio": "assets/stories/2026-11-21-fululu-body-signals/audio/p02.mp3",
      "text": "النهارده فلولو كان بيلعب مكعبات مع صحابه، وحس إنه عايز يدخل الحمام... بس اللعب كان حلو أوي، فقال: «بعدين!»"
    },
    {
      "img": "assets/stories/2026-11-21-fululu-body-signals/images/page-03.jpg",
      "audio": "assets/stories/2026-11-21-fululu-body-signals/audio/p03.mp3",
      "text": "شوية ورجله ابتدت تتراقص لوحدها... دي رقصة الحمام! بس فلولو كمّل لعب، وفجأة حصل حادث صغير، وفلولو اتوتر."
    },
    {
      "img": "assets/stories/2026-11-21-fululu-body-signals/images/page-04.jpg",
      "audio": "assets/stories/2026-11-21-fululu-body-signals/audio/p04.mp3",
      "text": "ماما حضنته بهدوء وقالت: «مفيش مشكلة يا فلولو، ده بيحصل وإحنا بنتعلم. جسمك بيبعتلك إشارة... اسمعها الأول!»"
    },
    {
      "img": "assets/stories/2026-11-21-fululu-body-signals/images/page-05.jpg",
      "audio": "assets/stories/2026-11-21-fululu-body-signals/audio/p05.mp3",
      "text": "ماما قالت: «لما تحس، أو رجلك تبتدي الرقصة، اجري على الحمام فورًا. اللعب مش هيطير... هيرجع لك تاني!»"
    },
    {
      "img": "assets/stories/2026-11-21-fululu-body-signals/images/page-06.jpg",
      "audio": "assets/stories/2026-11-21-fululu-body-signals/audio/p06.mp3",
      "text": "بعدين وهو بيلعب كورة، فلولو حس تاني... المرة دي فاكر! قال: «استنوني ثانية!» وجري على الحمام بسرعة."
    },
    {
      "img": "assets/stories/2026-11-21-fululu-body-signals/images/page-07.jpg",
      "audio": "assets/stories/2026-11-21-fululu-body-signals/audio/p07.mp3",
      "text": "فلولو رجع لصحابه مبسوط: «خلصت ورجعت، واللعب لسه مستني!» وصحابه صقفوله، وماما قالت: «برافو سمعت جسمك!»"
    },
    {
      "img": "assets/stories/2026-11-21-fululu-body-signals/images/page-08.jpg",
      "audio": "assets/stories/2026-11-21-fululu-body-signals/audio/p08.mp3",
      "text": "آخر اليوم فلولو قال لماما: «أنا بقيت بسمع جسمي الأول... وأرجع ألعب براحتي!» وماما حضنته فرحانة."
    }
  ]
},
{
  "id": "2026-11-20-batbout-one-thing",
  "title": "بطبوط وحاجة حاجة",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/2026-11-20-batbout-one-thing/images/cover.jpg",
  "pages": [
    {
      "img": "assets/stories/2026-11-20-batbout-one-thing/images/page-01.jpg",
      "audio": "assets/stories/2026-11-20-batbout-one-thing/audio/p01.mp3",
      "text": "بطبوط أخطبوط صغير عنده تمن دراعات مرنة، وبيحب يلعب ويشتغل ويساعد في البيت طول اليوم."
    },
    {
      "img": "assets/stories/2026-11-20-batbout-one-thing/images/page-02.jpg",
      "audio": "assets/stories/2026-11-20-batbout-one-thing/audio/p02.mp3",
      "text": "النهارده بطبوط قرر يعمل كل حاجة مرة واحدة: مسك ألوانه وكورته ومكعباته وسندوتشه... بكل دراعاته التمنية!"
    },
    {
      "img": "assets/stories/2026-11-20-batbout-one-thing/images/page-03.jpg",
      "audio": "assets/stories/2026-11-20-batbout-one-thing/audio/p03.mp3",
      "text": "فجأة وقعت الكورة، والمكعبات اتبعثرت، والسندوتش نزل على الأرض! بطبوط اتنرفز: «أنا عايز أعمل كل حاجة دلوقتي!»"
    },
    {
      "img": "assets/stories/2026-11-20-batbout-one-thing/images/page-04.jpg",
      "audio": "assets/stories/2026-11-20-batbout-one-thing/audio/p04.mp3",
      "text": "ماما حضنته بهدوء وقالت: «يا بطبوط، مش لازم كل دراعاتك تشتغل مرة واحدة. السر في كلمة سحرية: حاجة حاجة!»"
    },
    {
      "img": "assets/stories/2026-11-20-batbout-one-thing/images/page-05.jpg",
      "audio": "assets/stories/2026-11-20-batbout-one-thing/audio/p05.mp3",
      "text": "ماما قالت: «اختار حاجة واحدة تحبها، اخلصها، وبعدين اللي بعدها». بطبوط اختار البازل، وركّب القطع واحدة واحدة لحد ما خلصه: «خلصت!»"
    },
    {
      "img": "assets/stories/2026-11-20-batbout-one-thing/images/page-06.jpg",
      "audio": "assets/stories/2026-11-20-batbout-one-thing/audio/p06.mp3",
      "text": "بعدين رسم بألوانه أحلى صورة، وبعدين أكل سندوتشه بهدوء. كل حاجة خدت وقتها، وبطبوط مبسوط ومرتاح."
    },
    {
      "img": "assets/stories/2026-11-20-batbout-one-thing/images/page-07.jpg",
      "audio": "assets/stories/2026-11-20-batbout-one-thing/audio/p07.mp3",
      "text": "صاحبه نونو نجمة البحر جاي يلعب، بطبوط قال له: «هنلعب كورة، بس استنى ثانية، الأول أحط ألواني مكانها!»"
    },
    {
      "img": "assets/stories/2026-11-20-batbout-one-thing/images/page-08.jpg",
      "audio": "assets/stories/2026-11-20-batbout-one-thing/audio/p08.mp3",
      "text": "آخر اليوم بطبوط قال: «حاجة حاجة! لما بعمل حاجة واحدة بخلصها كويس وبستمتع أكتر». ماما حضنته: «ذكي يا بطبوط!»"
    }
  ]
},
{
  "id": "2026-11-19-noufi-sneeze-elbow",
  "title": "نوفي وكوعها البطل",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/2026-11-19-noufi-sneeze-elbow/images/cover.jpg",
  "pages": [
    {
      "img": "assets/stories/2026-11-19-noufi-sneeze-elbow/images/page-01.jpg",
      "audio": "assets/stories/2026-11-19-noufi-sneeze-elbow/audio/p01.mp3",
      "text": "نوفي نعامة صغيرة رقبتها طويلة وريشها ناعم، وبتحب تجري وتلعب مع صحابها في الحضانة كل يوم."
    },
    {
      "img": "assets/stories/2026-11-19-noufi-sneeze-elbow/images/page-02.jpg",
      "audio": "assets/stories/2026-11-19-noufi-sneeze-elbow/audio/p02.mp3",
      "text": "وهي بتلعب، نوفي حسّت بدغدغة في مناخيرها... «آآآ... آتشو!» عطست في الهوا، والرذاذ طار على صحابها!"
    },
    {
      "img": "assets/stories/2026-11-19-noufi-sneeze-elbow/images/page-03.jpg",
      "audio": "assets/stories/2026-11-19-noufi-sneeze-elbow/audio/p03.mp3",
      "text": "الميس لقلق قالت بلطف: «العطاس حاجة طبيعية يا نوفي، بس الرذاذ بيشيل ميكروبات ممكن تزعّل صحابنا. تعالي أوريكي حركة البطل!»"
    },
    {
      "img": "assets/stories/2026-11-19-noufi-sneeze-elbow/images/page-04.jpg",
      "audio": "assets/stories/2026-11-19-noufi-sneeze-elbow/audio/p04.mp3",
      "text": "الميس ورّتها: «لما تحسي بعطسة، ارفعي كوعك وغطي بوقك ومناخيرك... الكوع بيمسك الميكروبات!» ونوفي جرّبت الحركة وضحكت."
    },
    {
      "img": "assets/stories/2026-11-19-noufi-sneeze-elbow/images/page-05.jpg",
      "audio": "assets/stories/2026-11-19-noufi-sneeze-elbow/audio/p05.mp3",
      "text": "وقت الأكل، نوفي حسّت بعطسة تانية... فاكرة! رفعت كوعها بسرعة: «آتشو!» في الكوع. الميس قالت: «برافو يا نوفي، عملتيها!»"
    },
    {
      "img": "assets/stories/2026-11-19-noufi-sneeze-elbow/images/page-06.jpg",
      "audio": "assets/stories/2026-11-19-noufi-sneeze-elbow/audio/p06.mp3",
      "text": "نوفي علمت صاحبتها بوبو الأرنبية: «ارفعي كوعك كده زيي!» وبوبو عطست في كوعها، وضحكوا سوا."
    },
    {
      "img": "assets/stories/2026-11-19-noufi-sneeze-elbow/images/page-07.jpg",
      "audio": "assets/stories/2026-11-19-noufi-sneeze-elbow/audio/p07.mp3",
      "text": "في البيت، ماما كانت هتعطس... نوفي قالت بسرعة: «كوعك يا ماما!» وماما عطست في كوعها وضحكت: «عندي معلمة صغيرة!»"
    },
    {
      "img": "assets/stories/2026-11-19-noufi-sneeze-elbow/images/page-08.jpg",
      "audio": "assets/stories/2026-11-19-noufi-sneeze-elbow/audio/p08.mp3",
      "text": "قبل النوم، نوفي قالت: «كوعي بطل! بيحمي صحابي من الميكروبات». ماما حضنتها وقالت: «بطلة فعلاً يا نوفي!»"
    }
  ]
},
{
  "id": "2026-11-18-mimi-teacher",
  "title": "ميمي بيسمع الميس",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/2026-11-18-mimi-teacher/images/cover.jpg",
  "pages": [
    {
      "img": "assets/stories/2026-11-18-mimi-teacher/images/page-01.jpg",
      "audio": "assets/stories/2026-11-18-mimi-teacher/audio/p01.mp3",
      "text": "ميمي كتكوت أصفر صغير بيحب المدرسة! شال شنطته الحمرا ودخل الفصل مع صحابه مبسوط."
    },
    {
      "img": "assets/stories/2026-11-18-mimi-teacher/images/page-02.jpg",
      "audio": "assets/stories/2026-11-18-mimi-teacher/audio/p02.mp3",
      "text": "في الحصة، ميمي شاف فراشة حلوة ورا الشباك... وعينه عليها! الفراشة أحلى من أي حاجة."
    },
    {
      "img": "assets/stories/2026-11-18-mimi-teacher/images/page-03.jpg",
      "audio": "assets/stories/2026-11-18-mimi-teacher/audio/p03.mp3",
      "text": "الميس قالت: «نحط الألعاب مكانها وناخد ورقنا وألواننا». بس ميمي كان لسه بيلعب بالمكعبات!"
    },
    {
      "img": "assets/stories/2026-11-18-mimi-teacher/images/page-04.jpg",
      "audio": "assets/stories/2026-11-18-mimi-teacher/audio/p04.mp3",
      "text": "ميمي لقى صحابه قاعدين عند الترابيزات وهو لسه واقف. راح للميس وقال: «مسمعتش يا ميس... ممكن تقوليها تاني؟»"
    },
    {
      "img": "assets/stories/2026-11-18-mimi-teacher/images/page-05.jpg",
      "audio": "assets/stories/2026-11-18-mimi-teacher/audio/p05.mp3",
      "text": "الميس ابتسمت وقالت: «أكيد يا ميمي! ولما الميس تتكلم: نقف، ونسمع كويس، ونبص للميس»."
    },
    {
      "img": "assets/stories/2026-11-18-mimi-teacher/images/page-06.jpg",
      "audio": "assets/stories/2026-11-18-mimi-teacher/audio/p06.mp3",
      "text": "لما الميس قالت: «وقت الفسحة! ناخد شنطنا ونقف في الطابور»، ميمي وقّف وسمع وعمل زي صحابه."
    },
    {
      "img": "assets/stories/2026-11-18-mimi-teacher/images/page-07.jpg",
      "audio": "assets/stories/2026-11-18-mimi-teacher/audio/p07.mp3",
      "text": "ميمي شاف صاحبه مش سامع، فقال له بهدوء: «تعالى نسمع الميس سوا!» والميس قالت: «برافو يا ميمي!»"
    },
    {
      "img": "assets/stories/2026-11-18-mimi-teacher/images/page-08.jpg",
      "audio": "assets/stories/2026-11-18-mimi-teacher/audio/p08.mp3",
      "text": "آخر اليوم، ميمي حكى لماما: «الميس بتساعدنا نتعلم. أسمع الأول... ولو فاتني، أسألها تاني!» وماما حضنته فرحانة."
    }
  ]
},
{
  "id": "2026-11-18-nino-mama-hand",
  "title": "نينو بيمسك إيد ماما",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/2026-11-18-nino-mama-hand/images/cover.jpg",
  "pages": [
    {
      "img": "assets/stories/2026-11-18-nino-mama-hand/images/page-01.jpg",
      "audio": "assets/stories/2026-11-18-nino-mama-hand/audio/p01.mp3",
      "text": "نينو قضاعة صغير بيحب الخروج! لبس شنطته الصفرا وخد كورته الصفرا، ونزل مع ماما رايحين الحديقة."
    },
    {
      "img": "assets/stories/2026-11-18-nino-mama-hand/images/page-02.jpg",
      "audio": "assets/stories/2026-11-18-nino-mama-hand/audio/p02.mp3",
      "text": "لما وصلوا الشارع، نينو شاف الحديقة على الناحية التانية وفرح أوي وقال: «يلا يا ماما!»"
    },
    {
      "img": "assets/stories/2026-11-18-nino-mama-hand/images/page-03.jpg",
      "audio": "assets/stories/2026-11-18-nino-mama-hand/audio/p03.mp3",
      "text": "ماما ابتسمت وقالت بهدوء: «استنى يا نينو... الشارع مش بنعدّيه لوحدنا. إيدك في إيدي، ونبص شمال ويمين»."
    },
    {
      "img": "assets/stories/2026-11-18-nino-mama-hand/images/page-04.jpg",
      "audio": "assets/stories/2026-11-18-nino-mama-hand/audio/p04.mp3",
      "text": "نينو مسك إيد ماما، بصّ شمال ويمين وشمال تاني، ولما الطريق بقى فاضي عدّوا على ممر المشاة سوا."
    },
    {
      "img": "assets/stories/2026-11-18-nino-mama-hand/images/page-05.jpg",
      "audio": "assets/stories/2026-11-18-nino-mama-hand/audio/p05.mp3",
      "text": "في الحديقة، نينو بيلعب بكورته الحلوة... وفجأة الكورة جريت ناحية الشارع!"
    },
    {
      "img": "assets/stories/2026-11-18-nino-mama-hand/images/page-06.jpg",
      "audio": "assets/stories/2026-11-18-nino-mama-hand/audio/p06.mp3",
      "text": "نينو وقّف مكانه على الرصيف... مجرّاش وراها! ونده بصوت عالي: «ماما! الكورة نزلت!»"
    },
    {
      "img": "assets/stories/2026-11-18-nino-mama-hand/images/page-07.jpg",
      "audio": "assets/stories/2026-11-18-nino-mama-hand/audio/p07.mp3",
      "text": "ماما بصّت كويس وجابت الكورة بأمان، وحضنته وقالت: «برافو يا نينو! وقّفت وندهت صح»."
    },
    {
      "img": "assets/stories/2026-11-18-nino-mama-hand/images/page-08.jpg",
      "audio": "assets/stories/2026-11-18-nino-mama-hand/audio/p08.mp3",
      "text": "وراجعين البيت، نينو قال: «الشارع إيد في إيد ونبص كويس... والكورة خالص مش أهم مني!» وماما قالت: «أنا فخورة بيك»."
    }
  ]
},
{
  "id": "2026-11-17-toto-gentle-hands",
  "title": "توتو وإيديه الحنينة",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/2026-11-17-toto-gentle-hands/images/cover.jpg",
  "pages": [
    {
      "img": "assets/stories/2026-11-17-toto-gentle-hands/images/page-01.jpg",
      "audio": "assets/stories/2026-11-17-toto-gentle-hands/audio/p01.mp3",
      "text": "توتو غوريلا صغير بيحب اللعب! لبس الكاب الأصفر بتاعه ونزل يبني برج كبير بالمكعبات في الصالة."
    },
    {
      "img": "assets/stories/2026-11-17-toto-gentle-hands/images/page-02.jpg",
      "audio": "assets/stories/2026-11-17-toto-gentle-hands/audio/p02.mp3",
      "text": "فجأة... البرج وقع! توتو حسّ بزعل كبير جواه. عينيه ضيّقت، وإيديه اتقفلت."
    },
    {
      "img": "assets/stories/2026-11-17-toto-gentle-hands/images/page-03.jpg",
      "audio": "assets/stories/2026-11-17-toto-gentle-hands/audio/p03.mp3",
      "text": "توتو وقّف وبصّ لإيديه. افتكر كلام ماما: «إيدينا للعب والحضن... مش للضرب»."
    },
    {
      "img": "assets/stories/2026-11-17-toto-gentle-hands/images/page-04.jpg",
      "audio": "assets/stories/2026-11-17-toto-gentle-hands/audio/p04.mp3",
      "text": "توتو حط إيديه على بطنه وخد نفس عميق: شهيق... وبعدين زفير ببطء. وإيديه هديت."
    },
    {
      "img": "assets/stories/2026-11-17-toto-gentle-hands/images/page-05.jpg",
      "audio": "assets/stories/2026-11-17-toto-gentle-hands/audio/p05.mp3",
      "text": "توتو قال بكلامه: «أنا زعلان! البرج بتاعي وقع». ماما سمعته وحضنته حضن دافي."
    },
    {
      "img": "assets/stories/2026-11-17-toto-gentle-hands/images/page-06.jpg",
      "audio": "assets/stories/2026-11-17-toto-gentle-hands/audio/p06.mp3",
      "text": "ماما قالت: «تعالى نبنيه تاني سوا!» وتوتو ابتسم وبدأ يركّب المكعبات من الأول."
    },
    {
      "img": "assets/stories/2026-11-17-toto-gentle-hands/images/page-07.jpg",
      "audio": "assets/stories/2026-11-17-toto-gentle-hands/audio/p07.mp3",
      "text": "البرج الجديد طلع أعلى! توتو صفّق وقال: «إيديا بتبني وبتصفّق وبتحضن... إيديا حنينة!»"
    },
    {
      "img": "assets/stories/2026-11-17-toto-gentle-hands/images/page-08.jpg",
      "audio": "assets/stories/2026-11-17-toto-gentle-hands/audio/p08.mp3",
      "text": "قبل النوم، توتو قال لماما: «لما أزعل، إيديا تستنى... وأقولها بكلامي!» وماما باسته وقالت: «أنا فخورة بيك»."
    }
  ]
},
{
  "id": "2026-11-16-koko-training",
  "title": "كوكو وخطوة واحدة",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/2026-11-16-koko-training/images/cover.jpg",
  "pages": [
    {
      "img": "assets/stories/2026-11-16-koko-training/images/page-01.jpg",
      "audio": "assets/stories/2026-11-16-koko-training/audio/p01.mp3",
      "text": "كوكو كوالا صغير بيحب الحركة! لبس بدلة الكاراتيه وخد إزازته الصفرا، وراح التمرين مع ماما."
    },
    {
      "img": "assets/stories/2026-11-16-koko-training/images/page-02.jpg",
      "audio": "assets/stories/2026-11-16-koko-training/audio/p02.mp3",
      "text": "الكابتن بدأ يشرح حركة بسيطة. كوكو سمع زقزقة عصفور، فبص للشباك... وفاتته الخطوة!"
    },
    {
      "img": "assets/stories/2026-11-16-koko-training/images/page-03.jpg",
      "audio": "assets/stories/2026-11-16-koko-training/audio/p03.mp3",
      "text": "كوكو قال: «أنا مسمعتش أعمل إيه». الكابتن قرب منه وقال بهدوء: «ولا يهمك، نجربها خطوة خطوة»."
    },
    {
      "img": "assets/stories/2026-11-16-koko-training/images/page-04.jpg",
      "audio": "assets/stories/2026-11-16-koko-training/audio/p04.mp3",
      "text": "كوكو ثبّت رجليه على العلامة الصفرا وخد نفس هادي. قال لنفسه: «أسمع خطوة واحدة... وبعدين أجرب!»"
    },
    {
      "img": "assets/stories/2026-11-16-koko-training/images/page-05.jpg",
      "audio": "assets/stories/2026-11-16-koko-training/audio/p05.mp3",
      "text": "الكابتن قال: «مد إيدك لقدام براحة». كوكو سمع الخطوة، وقال: «أمد إيدي»، وبعدين جرّبها بهدوء."
    },
    {
      "img": "assets/stories/2026-11-16-koko-training/images/page-06.jpg",
      "audio": "assets/stories/2026-11-16-koko-training/audio/p06.mp3",
      "text": "العصفور زقزق تاني، وكوكو اتشتت شوية. وقف وسأل: «ممكن تعيد يا كابتن؟» والكابتن أعادها بابتسامة."
    },
    {
      "img": "assets/stories/2026-11-16-koko-training/images/page-07.jpg",
      "audio": "assets/stories/2026-11-16-koko-training/audio/p07.mp3",
      "text": "كوكو رجع يسمع وجرّب تاني. الكابتن قال: «عجبني إنك سألت ورجعت تحاول!» وكوكو فرح بمحاولته."
    },
    {
      "img": "assets/stories/2026-11-16-koko-training/images/page-08.jpg",
      "audio": "assets/stories/2026-11-16-koko-training/audio/p08.mp3",
      "text": "بعد التمرين، كوكو حكى لماما: «مش لازم أعرف كل حاجة مرة واحدة. أسمع خطوة وأجرب... ولو نسيت، أسأل!»"
    }
  ]
},
{
  "id": "2026-11-15-dodo-new-friends",
  "title": "دودو وصحابه الجداد",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/2026-11-15-dodo-new-friends/images/cover.jpg",
  "pages": [
    {
      "img": "assets/stories/2026-11-15-dodo-new-friends/images/page-01.jpg",
      "audio": "assets/stories/2026-11-15-dodo-new-friends/audio/p01.mp3",
      "text": "دودو دولفين صغير بيحب كورته الصفرا جدًا. النهارده وصل مع ماما لخليج جديد، فيه حيوانات كتير بتلعب!"
    },
    {
      "img": "assets/stories/2026-11-15-dodo-new-friends/images/page-02.jpg",
      "audio": "assets/stories/2026-11-15-dodo-new-friends/audio/p02.mp3",
      "text": "دودو شاف سلحفاة وفرخة نورس وسمكة صغيرة بيلعبوا مع بعض. نفسه يلعب معاهم، بس واقف مكانه وخايف شوية..."
    },
    {
      "img": "assets/stories/2026-11-15-dodo-new-friends/images/page-03.jpg",
      "audio": "assets/stories/2026-11-15-dodo-new-friends/audio/p03.mp3",
      "text": "دودو ساب الكورة وسبح لهم وقال: «أنا دودو!»... وبعدين سكت، مش عارف يقول إيه تاني!"
    },
    {
      "img": "assets/stories/2026-11-15-dodo-new-friends/images/page-04.jpg",
      "audio": "assets/stories/2026-11-15-dodo-new-friends/audio/p04.mp3",
      "text": "ماما سبحت جنبه وهمستله بلطف: «اسألهم بيحبوا يلعبوا إيه... واقترح عليهم لعبة!»"
    },
    {
      "img": "assets/stories/2026-11-15-dodo-new-friends/images/page-05.jpg",
      "audio": "assets/stories/2026-11-15-dodo-new-friends/audio/p05.mp3",
      "text": "دودو سأل: «إنتوا بتحبوا تلعبوا إيه؟» السلحفاة قالت: «بحب الغطس!» والنورسة قالت: «بحب أطير فوق الميه!» ودودو سمعهم كويس."
    },
    {
      "img": "assets/stories/2026-11-15-dodo-new-friends/images/page-06.jpg",
      "audio": "assets/stories/2026-11-15-dodo-new-friends/audio/p06.mp3",
      "text": "دودو عينيه لمعت وقال: «يلا نلعب كلنا بالكورة الصفرا! كل واحد يرميها لصاحبه!»"
    },
    {
      "img": "assets/stories/2026-11-15-dodo-new-friends/images/page-07.jpg",
      "audio": "assets/stories/2026-11-15-dodo-new-friends/audio/p07.mp3",
      "text": "لعبوا وضحكوا وخد كل واحد دوره... ودودو حس إن قلبه كبير من الفرحة!"
    },
    {
      "img": "assets/stories/2026-11-15-dodo-new-friends/images/page-08.jpg",
      "audio": "assets/stories/2026-11-15-dodo-new-friends/audio/p08.mp3",
      "text": "وقت الغروب، دودو فضل مع صحابه الجداد مبسوط: «السؤال الحلو بيفتح قلوب جديدة!»"
    }
  ]
},
{
  "id": "2026-11-15-ghazzoul-look-back",
  "title": "غزّول بيبص وراه",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/2026-11-15-ghazzoul-look-back/images/cover.jpg",
  "pages": [
    {
      "img": "assets/stories/2026-11-15-ghazzoul-look-back/images/page-01.jpg",
      "audio": "assets/stories/2026-11-15-ghazzoul-look-back/audio/p01.mp3",
      "text": "غزّول غزال صغير راح الحديقة الكبيرة مع ماما وبابا، ماسك بالونته الصفرا الحلوة."
    },
    {
      "img": "assets/stories/2026-11-15-ghazzoul-look-back/images/page-02.jpg",
      "audio": "assets/stories/2026-11-15-ghazzoul-look-back/audio/p02.mp3",
      "text": "الحديقة مليانة ورد وفراشات، والبط بيعوم في البحيرة. غزّول مبسوط بيلعب جنب ماما وبابا!"
    },
    {
      "img": "assets/stories/2026-11-15-ghazzoul-look-back/images/page-03.jpg",
      "audio": "assets/stories/2026-11-15-ghazzoul-look-back/audio/p03.mp3",
      "text": "فجأة شاف فراشة كبيرة ألوانها حلوة طايرة على الطريق... نفسه يجري وراها! بس وقف وفكر الأول..."
    },
    {
      "img": "assets/stories/2026-11-15-ghazzoul-look-back/images/page-04.jpg",
      "audio": "assets/stories/2026-11-15-ghazzoul-look-back/audio/p04.mp3",
      "text": "بص وراه: ماما وبابا على الكرسي قريب. ناداهم: «ماما! بابا! بصوا عليا!» ردّوا ولوّحوا: «شايفينك يا حبيبنا!»"
    },
    {
      "img": "assets/stories/2026-11-15-ghazzoul-look-back/images/page-05.jpg",
      "audio": "assets/stories/2026-11-15-ghazzoul-look-back/audio/p05.mp3",
      "text": "غزّول جري خطوتين ورا الفراشة وهو شايفهم، وكل شوية يبص وراه يتأكد إنهم لسه باصين عليه."
    },
    {
      "img": "assets/stories/2026-11-15-ghazzoul-look-back/images/page-06.jpg",
      "audio": "assets/stories/2026-11-15-ghazzoul-look-back/audio/p06.mp3",
      "text": "الفراشة طارت بعيد... غزّول بص وراه ومش شايف ماما وبابا كويس. مكمّلش... وقف مكانه ونادى بصوت عالي: «ماما! بابا! أنا هنا!»"
    },
    {
      "img": "assets/stories/2026-11-15-ghazzoul-look-back/images/page-07.jpg",
      "audio": "assets/stories/2026-11-15-ghazzoul-look-back/audio/p07.mp3",
      "text": "ماما وبابا جوا لعنده على طول، وبابا قال مبسوط: «برافو يا غزّول! بصيت وراك وتأكدت، ولما مبقتش شايفنا وقفت مكانك وناديتنا!»"
    },
    {
      "img": "assets/stories/2026-11-15-ghazzoul-look-back/images/page-08.jpg",
      "audio": "assets/stories/2026-11-15-ghazzoul-look-back/audio/p08.mp3",
      "text": "وقت الغروب رجعوا البيت مع بعض: «بص ورا وتأكد إن أهلك شايفينك... كده اللعب أحلى وأحنا مرتاحين!»"
    }
  ]
},
{
  "id": "2026-11-15-miqmiiq-clean-hands",
  "title": "مِعمِع والأيد النضيفة",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/2026-11-15-miqmiiq-clean-hands/images/cover.jpg",
  "pages": [
    {
      "img": "assets/stories/2026-11-15-miqmiiq-clean-hands/images/page-01.jpg",
      "audio": "assets/stories/2026-11-15-miqmiiq-clean-hands/audio/p01.mp3",
      "text": "مِعمِع عنزة صغيرة نشيطة، بتحب تساعد ماما في الجنينة، ومعاها رشاشتها الصفرا."
    },
    {
      "img": "assets/stories/2026-11-15-miqmiiq-clean-hands/images/page-02.jpg",
      "audio": "assets/stories/2026-11-15-miqmiiq-clean-hands/audio/p02.mp3",
      "text": "سقوا الورد وقطفوا طماطم حمرا، ومِعمِع حفرت في الطين بلعب... إيديها بقت وسخة!"
    },
    {
      "img": "assets/stories/2026-11-15-miqmiiq-clean-hands/images/page-03.jpg",
      "audio": "assets/stories/2026-11-15-miqmiiq-clean-hands/audio/p03.mp3",
      "text": "ماما جهّزت ساندوتشات جبنة على السفرة، ومِعمِع جريت من الجنينة جعانة أوي."
    },
    {
      "img": "assets/stories/2026-11-15-miqmiiq-clean-hands/images/page-04.jpg",
      "audio": "assets/stories/2026-11-15-miqmiiq-clean-hands/audio/p04.mp3",
      "text": "ماما قالت بلطف: «استني يا حبيبتي... إيدينا الأول!» مِعمِع بصّت لإيديها واتفاجأت."
    },
    {
      "img": "assets/stories/2026-11-15-miqmiiq-clean-hands/images/page-05.jpg",
      "audio": "assets/stories/2026-11-15-miqmiiq-clean-hands/audio/p05.mp3",
      "text": "عند الحوض، مِعمِع غسلت إيديها بالصابون والفقاعات طايرة في كل حتة! ماما علّمتها اللعبة: نغني أغنية قصيرة ونفرك كويس: الكفوف، وضهر الإيد، وبين الصوابع!"
    },
    {
      "img": "assets/stories/2026-11-15-miqmiiq-clean-hands/images/page-06.jpg",
      "audio": "assets/stories/2026-11-15-miqmiiq-clean-hands/audio/p06.mp3",
      "text": "إيديها بقت نضيفة ولامعة، ومِعمِع مرفوعة الراس: «أنا عملتها!»"
    },
    {
      "img": "assets/stories/2026-11-15-miqmiiq-clean-hands/images/page-07.jpg",
      "audio": "assets/stories/2026-11-15-miqmiiq-clean-hands/audio/p07.mp3",
      "text": "قعدت مع ماما تاكل الساندوتش الحلو، وقلبها مبسوط وبطنها مبسوطة."
    },
    {
      "img": "assets/stories/2026-11-15-miqmiiq-clean-hands/images/page-08.jpg",
      "audio": "assets/stories/2026-11-15-miqmiiq-clean-hands/audio/p08.mp3",
      "text": "وقت الغروب، مِعمِع سقت الورد تاني بالرشاشة الصفرا. الإيد النضيفة بتخلينا أقوياء ومبسوطين!"
    }
  ]
},
{
  "id": "2026-11-14-tamsouh-sorry",
  "title": "تَمْسوح بيقول آسف",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/2026-11-14-tamsouh-sorry/images/cover.jpg",
  "pages": [
    {
      "img": "assets/stories/2026-11-14-tamsouh-sorry/images/page-01.jpg",
      "audio": "assets/stories/2026-11-14-tamsouh-sorry/audio/p01.mp3",
      "text": "تِمسّوح تمساح صغير بيحب يلعب بكورته الصفرا على شط النيل مع صاحبته الكابوريا الصغيرة."
    },
    {
      "img": "assets/stories/2026-11-14-tamsouh-sorry/images/page-02.jpg",
      "audio": "assets/stories/2026-11-14-tamsouh-sorry/audio/p02.mp3",
      "text": "الكابوريا بنت قلعة جميلة من الرمل، وهما بيلعبوا وبيضحكوا سوا على شط النيل."
    },
    {
      "img": "assets/stories/2026-11-14-tamsouh-sorry/images/page-03.jpg",
      "audio": "assets/stories/2026-11-14-tamsouh-sorry/audio/p03.mp3",
      "text": "وهو بيجري ورا الكورة، ديل تِمسّوح خبط القلعة من غير ما ياخد باله... القلعة وقعت!"
    },
    {
      "img": "assets/stories/2026-11-14-tamsouh-sorry/images/page-04.jpg",
      "audio": "assets/stories/2026-11-14-tamsouh-sorry/audio/p04.mp3",
      "text": "الكابوريا زعلت، وتِمسّوح وقف مكسوف، حاسس بحاجة تقيلة في بطنه."
    },
    {
      "img": "assets/stories/2026-11-14-tamsouh-sorry/images/page-05.jpg",
      "audio": "assets/stories/2026-11-14-tamsouh-sorry/audio/p05.mp3",
      "text": "ماما قالت له بهدوء: «وقّف يا حبيبي، خُد نفس عميق...» وحطّوا إيديهم على بطنهم واخدوا نفس عميق سوا."
    },
    {
      "img": "assets/stories/2026-11-14-tamsouh-sorry/images/page-06.jpg",
      "audio": "assets/stories/2026-11-14-tamsouh-sorry/audio/p06.mp3",
      "text": "تِمسّوح بص لصاحبته وقال: «آسف يا كابوريا، ما كنتش أقصد! تعالي نبنيها تاني سوا.»"
    },
    {
      "img": "assets/stories/2026-11-14-tamsouh-sorry/images/page-07.jpg",
      "audio": "assets/stories/2026-11-14-tamsouh-sorry/audio/p07.mp3",
      "text": "اتنينهم بنوا قلعة أكبر وأحلى من الأولانية، والضحك رجع من تاني."
    },
    {
      "img": "assets/stories/2026-11-14-tamsouh-sorry/images/page-08.jpg",
      "audio": "assets/stories/2026-11-14-tamsouh-sorry/audio/p08.mp3",
      "text": "تِمسّوح اتعلم إن لما نغلط، نقول آسف ونساعد نصلّح... والكلام الحلو بيفرّح القلوب!"
    }
  ]
},
{
  "id": "2026-11-13-nammour-dark",
  "title": "نمّور والضلمة",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/2026-11-13-nammour-dark/images/cover.jpg",
  "pages": [
    {
      "img": "assets/stories/2026-11-13-nammour-dark/images/page-01.jpg",
      "audio": "assets/stories/2026-11-13-nammour-dark/audio/p01.mp3",
      "text": "نمّور نمر صغير شجاع، بيحب يزأر ويلعب طول النهار، وبطانيته الصفرا دايما معاه زي الكاب."
    },
    {
      "img": "assets/stories/2026-11-13-nammour-dark/images/page-02.jpg",
      "audio": "assets/stories/2026-11-13-nammour-dark/audio/p02.mp3",
      "text": "بالليل، ماما دفّت نمّور في سريره وطفّت النور الكبير. فجأة نمّور شاف ظل كبير على الحيطة: «في حاجة في الأوضة!»"
    },
    {
      "img": "assets/stories/2026-11-13-nammour-dark/images/page-03.jpg",
      "audio": "assets/stories/2026-11-13-nammour-dark/audio/p03.mp3",
      "text": "نمّور اتخبّى تحت البطانية، وقلبه بيدق بسرعة. الظل الكبير لسه على الحيطة!"
    },
    {
      "img": "assets/stories/2026-11-13-nammour-dark/images/page-04.jpg",
      "audio": "assets/stories/2026-11-13-nammour-dark/audio/p04.mp3",
      "text": "ماما جات قعدت جنبه، وولّعت النور الصغير اللي على شكل نجمة. الأوضة بقت دافية ونورها حلو."
    },
    {
      "img": "assets/stories/2026-11-13-nammour-dark/images/page-05.jpg",
      "audio": "assets/stories/2026-11-13-nammour-dark/audio/p05.mp3",
      "text": "ماما قالت: «تعالى نشوف مع بعض.» نمّور بص كويس... الظل الكبير ده الكرسي اللي عليه هدومه! نمّور ضحك من قلبه."
    },
    {
      "img": "assets/stories/2026-11-13-nammour-dark/images/page-06.jpg",
      "audio": "assets/stories/2026-11-13-nammour-dark/audio/p06.mp3",
      "text": "ماما قالت له: «لما تخاف، سمّي اللي شايفه، وخد نفس عميق... كده.» وحطوا إيديهم على بطنهم واخدوا نفس عميق سوا."
    },
    {
      "img": "assets/stories/2026-11-13-nammour-dark/images/page-07.jpg",
      "audio": "assets/stories/2026-11-13-nammour-dark/audio/p07.mp3",
      "text": "نمّور وقف شجاع وقال: «ده كرسي... دي شنطتي... ده قطاري!» كل حاجة في الأوضة صاحبته، والخوف راح خالص."
    },
    {
      "img": "assets/stories/2026-11-13-nammour-dark/images/page-08.jpg",
      "audio": "assets/stories/2026-11-13-nammour-dark/audio/p08.mp3",
      "text": "نمّور نام حضن بطانيته الصفرا، والنجمة منوّرة جنبه، وماما بتبص له من الباب. «الضلمة مش مخيفة... تصبح على خير!»"
    }
  ]
},
{
  "id": "2026-11-12-falu-asks-help",
  "title": "فلو يطلب مساعدة",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/2026-11-12-falu-asks-help/images/cover.jpg",
  "pages": [
    {
      "img": "assets/stories/2026-11-12-falu-asks-help/images/page-01.jpg",
      "audio": "assets/stories/2026-11-12-falu-asks-help/audio/p01.mp3",
      "text": "فلو حصان صغير شجاع، وشاله الأصفر دايما في رقبته. بيحب يساعد في المزرعة كل يوم."
    },
    {
      "img": "assets/stories/2026-11-12-falu-asks-help/images/page-02.jpg",
      "audio": "assets/stories/2026-11-12-falu-asks-help/audio/p02.mp3",
      "text": "النهارده يوم السوق في المزرعة، وكل الحيوانات شايلة سلال. فلو قال: «أنا كبير! هشيل سلّة التفاح لوحدي!»"
    },
    {
      "img": "assets/stories/2026-11-12-falu-asks-help/images/page-03.jpg",
      "audio": "assets/stories/2026-11-12-falu-asks-help/audio/p03.mp3",
      "text": "فلو شال السلّة التقيلة، ورجليه بترجف، والتفاح بيقع منها على الطريق. «أنا... أقدر... لوحدي!»"
    },
    {
      "img": "assets/stories/2026-11-12-falu-asks-help/images/page-04.jpg",
      "audio": "assets/stories/2026-11-12-falu-asks-help/audio/p04.mp3",
      "text": "فجأة السلّة قلبت والتفاح اتدحرج في كل حتة! فلو قعد على الأرض زعلان ومكسوف."
    },
    {
      "img": "assets/stories/2026-11-12-falu-asks-help/images/page-05.jpg",
      "audio": "assets/stories/2026-11-12-falu-asks-help/audio/p05.mp3",
      "text": "ماما جات جنبه بهدوء وقالت: «حتى الأقوياء بيطلبوا مساعدة يا فلو. جرّب تقول: ممكن تساعدني؟»"
    },
    {
      "img": "assets/stories/2026-11-12-falu-asks-help/images/page-06.jpg",
      "audio": "assets/stories/2026-11-12-falu-asks-help/audio/p06.mp3",
      "text": "فلو خد نفس عميق وقال لصاحبته بقيرة: «ممكن تساعديني؟» بقيرة ابتسمت وقالت: «أكيد!»"
    },
    {
      "img": "assets/stories/2026-11-12-falu-asks-help/images/page-07.jpg",
      "audio": "assets/stories/2026-11-12-falu-asks-help/audio/p07.mp3",
      "text": "فلو وبقيرة شالوا السلّة مع بعض، وجمعوا التفاح وضحكوا في الطريق. المشوار بقى سهل وحلو!"
    },
    {
      "img": "assets/stories/2026-11-12-falu-asks-help/images/page-08.jpg",
      "audio": "assets/stories/2026-11-12-falu-asks-help/audio/p08.mp3",
      "text": "في الآخر، ماما حضنت فلو وقالت: «برافو يا فلو!» فلو ابتسم وقال: «طلب المساعدة مش ضعف... دي أقوى كلمة!»"
    }
  ]
},
{
  "id": "2026-11-11-hammouda-birthday",
  "title": "عيد ميلاد حمّودة",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/2026-11-11-hammouda-birthday/images/cover.jpg",
  "pages": [
    {
      "img": "assets/stories/2026-11-11-hammouda-birthday/images/page-01.jpg",
      "audio": "assets/stories/2026-11-11-hammouda-birthday/audio/p01.mp3",
      "text": "حمّودة حمار صغير ظريف، ونهارده عيد ميلاده! لابس طاقيته الصفرا ومستني صحابه من الصبح بدري."
    },
    {
      "img": "assets/stories/2026-11-11-hammouda-birthday/images/page-02.jpg",
      "audio": "assets/stories/2026-11-11-hammouda-birthday/audio/p02.mp3",
      "text": "ماما زيّنت البيت بالبلالين واللمض، وحمّودة واقف على البلكونة يبص ويستنى أصحابه يوصلوا."
    },
    {
      "img": "assets/stories/2026-11-11-hammouda-birthday/images/page-03.jpg",
      "audio": "assets/stories/2026-11-11-hammouda-birthday/audio/p03.mp3",
      "text": "صحابه وصلوا ومعاهم هدايا كتير! حمّودة فرح قوي وفتح الهدايا بسرعة: «اللي بعدها! اللي بعدها!»"
    },
    {
      "img": "assets/stories/2026-11-11-hammouda-birthday/images/page-04.jpg",
      "audio": "assets/stories/2026-11-11-hammouda-birthday/audio/p04.mp3",
      "text": "الورق اتكوّم في كل حتة، والهدايا مفتوحة على السجادة، وحمّودة واقف مبهور. ماما سألته بهدوء: «الهدايا دي حلوة... بس مين اللي جابها؟»"
    },
    {
      "img": "assets/stories/2026-11-11-hammouda-birthday/images/page-05.jpg",
      "audio": "assets/stories/2026-11-11-hammouda-birthday/audio/p05.mp3",
      "text": "ماما حطت إيدها على قلبها وقالت: «كل هدية وراها حد بيحبك. تعالى نقول لكل واحد: شكراً!»"
    },
    {
      "img": "assets/stories/2026-11-11-hammouda-birthday/images/page-06.jpg",
      "audio": "assets/stories/2026-11-11-hammouda-birthday/audio/p06.mp3",
      "text": "حمّودة راح لكل صاحب وقال له «شكراً!» واداه حضن كبير. الكل ابتسم، وقلب حمّودة كبر من الفرحة."
    },
    {
      "img": "assets/stories/2026-11-11-hammouda-birthday/images/page-07.jpg",
      "audio": "assets/stories/2026-11-11-hammouda-birthday/audio/p07.mp3",
      "text": "وبعدين لعبوا كلهم مع بعض بالكورة الجديدة، وضحكوا كتير. اللعب مع الصحاب أحلى لعبة!"
    },
    {
      "img": "assets/stories/2026-11-11-hammouda-birthday/images/page-08.jpg",
      "audio": "assets/stories/2026-11-11-hammouda-birthday/audio/p08.mp3",
      "text": "في الآخر، ماما ولّعت الشمع على التورتة، وحمّودة حضنها وقال: «أحلى هدية... صحابي وماما وبابا. شكراً!»"
    }
  ]
},
{
  "id": "2026-11-10-naqnaq-waits-turn",
  "title": "نقنق يستنى دوره",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/2026-11-10-naqnaq-waits-turn/images/cover.jpg",
  "pages": [
    {
      "img": "assets/stories/2026-11-10-naqnaq-waits-turn/images/page-01.jpg",
      "audio": "assets/stories/2026-11-10-naqnaq-waits-turn/audio/p01.mp3",
      "text": "نقنق ضفدع صغير أخضر، بيحب النط أوي، ولابس البوت الأصفر بتاعه في كل حتة يروحها."
    },
    {
      "img": "assets/stories/2026-11-10-naqnaq-waits-turn/images/page-02.jpg",
      "audio": "assets/stories/2026-11-10-naqnaq-waits-turn/audio/p02.mp3",
      "text": "الصبح في البركة، كل ضفادع صحابه واقفين في طابور، كل واحد مستني دوره عشان ينط من ورقة اللوتس الكبيرة."
    },
    {
      "img": "assets/stories/2026-11-10-naqnaq-waits-turn/images/page-03.jpg",
      "audio": "assets/stories/2026-11-10-naqnaq-waits-turn/audio/p03.mp3",
      "text": "نقنق كان متحمس جدا ومش قادر يستنى! نط قبل دوره وخبط في صاحبه بيبو اللي وقع في المية."
    },
    {
      "img": "assets/stories/2026-11-10-naqnaq-waits-turn/images/page-04.jpg",
      "audio": "assets/stories/2026-11-10-naqnaq-waits-turn/audio/p04.mp3",
      "text": "نقنق نزل المية هو كمان. بص لبيبو زعلان، وحس إنه عمل حاجة غلط. ماما قربت منه بهدوء."
    },
    {
      "img": "assets/stories/2026-11-10-naqnaq-waits-turn/images/page-05.jpg",
      "audio": "assets/stories/2026-11-10-naqnaq-waits-turn/audio/p05.mp3",
      "text": "ماما قعدت جنبه وقالت له: «الدور بييجي لكل واحد يا نقنق. ولما تستنى، ممكن تصفق لصحابك وتقول: برافو!»"
    },
    {
      "img": "assets/stories/2026-11-10-naqnaq-waits-turn/images/page-06.jpg",
      "audio": "assets/stories/2026-11-10-naqnaq-waits-turn/audio/p06.mp3",
      "text": "نقنق قال لبيبو: «آسف يا صاحبي!» ورجع وقف آخر الطابور، وفضل يصفق ويشجع كل ضفدع بينط."
    },
    {
      "img": "assets/stories/2026-11-10-naqnaq-waits-turn/images/page-07.jpg",
      "audio": "assets/stories/2026-11-10-naqnaq-waits-turn/audio/p07.mp3",
      "text": "جات لحظة دور نقنق! نط عالي أوي في السما، والكل صفق له وقالوا: برافو يا نقنق!"
    },
    {
      "img": "assets/stories/2026-11-10-naqnaq-waits-turn/images/page-08.jpg",
      "audio": "assets/stories/2026-11-10-naqnaq-waits-turn/audio/p08.mp3",
      "text": "في الغروب، نقنق حضن بيبو وماما وقال: «الدور بييجي لكل واحد... والاستنى بيبقى حلو لما نلعب مع بعض!»"
    }
  ]
},
{
  "id": "2026-11-09-niro-cools-anger",
  "title": "نيرو يبيرد الزعل",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/2026-11-09-niro-cools-anger/images/cover.jpg",
  "pages": [
    {
      "img": "assets/stories/2026-11-09-niro-cools-anger/images/page-01.jpg",
      "audio": "assets/stories/2026-11-09-niro-cools-anger/audio/p01.mp3",
      "text": "نيرو تنين صغير أخضر، بيحب يلعب بالمكعبات ويعمل أبراج عالية، وشاله الأصفر المفضل دايما في رقبته."
    },
    {
      "img": "assets/stories/2026-11-09-niro-cools-anger/images/page-02.jpg",
      "audio": "assets/stories/2026-11-09-niro-cools-anger/audio/p02.mp3",
      "text": "فجأة... البرج وقع! مكعبات في كل حتة. نيرو حس بنار صغيرة جواه، وطلع من مناخيره دخان!"
    },
    {
      "img": "assets/stories/2026-11-09-niro-cools-anger/images/page-03.jpg",
      "audio": "assets/stories/2026-11-09-niro-cools-anger/audio/p03.mp3",
      "text": "نيرو زعّل أوي، ضرب الأرض برجله وقال: «أنا زعلان! الزعل جوايا كبير!»"
    },
    {
      "img": "assets/stories/2026-11-09-niro-cools-anger/images/page-04.jpg",
      "audio": "assets/stories/2026-11-09-niro-cools-anger/audio/p04.mp3",
      "text": "ماما جات بهدوء وحطت إيدها على قلبه وقالت: «قلبك بيدق بسرعة يا نيرو. تعالى نلعب لعبة النفس: الأول نشم الوردة...»"
    },
    {
      "img": "assets/stories/2026-11-09-niro-cools-anger/images/page-05.jpg",
      "audio": "assets/stories/2026-11-09-niro-cools-anger/audio/p05.mp3",
      "text": "«وبعدين ننفخ الشمعة ببطء... هوووو. كل نفس بيبرد النار اللي جواك شوية.»"
    },
    {
      "img": "assets/stories/2026-11-09-niro-cools-anger/images/page-06.jpg",
      "audio": "assets/stories/2026-11-09-niro-cools-anger/audio/p06.mp3",
      "text": "نيرو شم الوردة... ونفخ الشمعة... وتاني وتالت. الدخان اختفى، وقلبه هدى خالص."
    },
    {
      "img": "assets/stories/2026-11-09-niro-cools-anger/images/page-07.jpg",
      "audio": "assets/stories/2026-11-09-niro-cools-anger/audio/p07.mp3",
      "text": "نيرو بنى البرج تاني مع ماما. لما البرج مال، وقف وخد نفس عميق لوحده... والبرج وقف مكانه!"
    },
    {
      "img": "assets/stories/2026-11-09-niro-cools-anger/images/page-08.jpg",
      "audio": "assets/stories/2026-11-09-niro-cools-anger/audio/p08.mp3",
      "text": "ماما حضنته وقالت: «برافو يا نيرو!» نيرو ابتسم وقال: «لما أزعل، أشم الوردة وأنفخ الشمعة... والنار اللي جوايا بتبرد.»"
    }
  ]
},
{
  "id": "2026-11-08-namnem-explorer-bite",
  "title": "نمتم ولقمة الاستكشاف",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/2026-11-08-namnem-explorer-bite/images/cover.jpg",
  "pages": [
    {
      "img": "assets/stories/2026-11-08-namnem-explorer-bite/images/page-01.jpg",
      "audio": "assets/stories/2026-11-08-namnem-explorer-bite/audio/p01.mp3",
      "text": "نمنم فأر صغير، بيحب الجبنة الصفرا أوي! كل يوم بياكل جبنة، ومعاه دايما معلقته الصفرا الصغيرة."
    },
    {
      "img": "assets/stories/2026-11-08-namnem-explorer-bite/images/page-02.jpg",
      "audio": "assets/stories/2026-11-08-namnem-explorer-bite/audio/p02.mp3",
      "text": "الليلة دي ماما عملت أكل جديد: شوربة خضار سخنة بالجزر، ريحتها حلوة! بس نمنم بص للطبق وقال: «أنا عايز جبنة!»"
    },
    {
      "img": "assets/stories/2026-11-08-namnem-explorer-bite/images/page-03.jpg",
      "audio": "assets/stories/2026-11-08-namnem-explorer-bite/audio/p03.mp3",
      "text": "نمنم زق الطبق شوية وودنه نزلوا. الأكل الجديد بيبقى غريب شوية... ومحدش بيحب الغريب بسرعة."
    },
    {
      "img": "assets/stories/2026-11-08-namnem-explorer-bite/images/page-04.jpg",
      "audio": "assets/stories/2026-11-08-namnem-explorer-bite/audio/p04.mp3",
      "text": "ماما قعدت جنبه وحطت إيدها على قلبه بهدوء وقالت: «خد نفس عميق يا نمنم. مش لازم تاكل الطبق كله. جرب لقمة استكشاف صغيرة... ولو معجبتكش، عادي خالص!»"
    },
    {
      "img": "assets/stories/2026-11-08-namnem-explorer-bite/images/page-05.jpg",
      "audio": "assets/stories/2026-11-08-namnem-explorer-bite/audio/p05.mp3",
      "text": "نمنم خد نفس عميق وعد: واحد... اتنين... تلاتة، ومسك معلقته الصفرا زي مستكشف شجاع!"
    },
    {
      "img": "assets/stories/2026-11-08-namnem-explorer-bite/images/page-06.jpg",
      "audio": "assets/stories/2026-11-08-namnem-explorer-bite/audio/p06.mp3",
      "text": "لقمة صغيرة أوي... وعيني نمنم فتحوا من الدهشة: «طعمها حلو! دافية زي الشمس في بوقي!»"
    },
    {
      "img": "assets/stories/2026-11-08-namnem-explorer-bite/images/page-07.jpg",
      "audio": "assets/stories/2026-11-08-namnem-explorer-bite/audio/p07.mp3",
      "text": "نمنم كل شوربته وهو مبسوط، وحط فوقها قطع جبنة صفرا صغيرة. بقى أحلى عشا!"
    },
    {
      "img": "assets/stories/2026-11-08-namnem-explorer-bite/images/page-08.jpg",
      "audio": "assets/stories/2026-11-08-namnem-explorer-bite/audio/p08.mp3",
      "text": "ماما حضنته وقالت: «برافو يا مستكشف!» نمنم ابتسم وقال: «أجرب لقمة صغيرة من الأكل الجديد... ممكن يعجبني أوي!»"
    }
  ]
},
{
  "id": "2026-11-07-harouf-brushes-teeth",
  "title": "هاروف وفرشته الصفرا",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/2026-11-07-harouf-brushes-teeth/images/cover.jpg",
  "pages": [
    {
      "img": "assets/stories/2026-11-07-harouf-brushes-teeth/images/page-01.jpg",
      "audio": "assets/stories/2026-11-07-harouf-brushes-teeth/audio/p01.mp3",
      "text": "هاروف خروف صغير، فروته بيضا زي القطن، ولابس بيجامته الزرقا اللي عليها نجمة صفرا. كل ليلة قبل النوم بياكل تمر بالعسل مع ماما."
    },
    {
      "img": "assets/stories/2026-11-07-harouf-brushes-teeth/images/page-02.jpg",
      "audio": "assets/stories/2026-11-07-harouf-brushes-teeth/audio/p02.mp3",
      "text": "ماما قالت: «يلا يا هاروف، نغسل سناننا قبل النوم.» هاروف تثاءب وقال: «بكرة يا ماما... أنا نعسان أوي!»"
    },
    {
      "img": "assets/stories/2026-11-07-harouf-brushes-teeth/images/page-03.jpg",
      "audio": "assets/stories/2026-11-07-harouf-brushes-teeth/audio/p03.mp3",
      "text": "ماما ابتسمت وقالت: «تعالى نتخيّل يا هاروف... بقايا الأكل الصغيرة بتحب تعمل حفلة على السنان اللي مش متغسولة! إحنا هنغسل سناننا وننهي الحفلة.»"
    },
    {
      "img": "assets/stories/2026-11-07-harouf-brushes-teeth/images/page-04.jpg",
      "audio": "assets/stories/2026-11-07-harouf-brushes-teeth/audio/p04.mp3",
      "text": "هاروف وقف على الكرسي الصغير، فتح بقه قدام المراية وقال: «حفلة؟ في بوقي أنا؟ لأ لأ... هننهي الحفلة حالا!»"
    },
    {
      "img": "assets/stories/2026-11-07-harouf-brushes-teeth/images/page-05.jpg",
      "audio": "assets/stories/2026-11-07-harouf-brushes-teeth/audio/p05.mp3",
      "text": "ماما حطت المعجون على الفرشة الصفرا وقالت: «هنغسل ونغني أغنيتنا لحد ما تخلص، وبعدين هكمّل معاك أنا كمان!»"
    },
    {
      "img": "assets/stories/2026-11-07-harouf-brushes-teeth/images/page-06.jpg",
      "audio": "assets/stories/2026-11-07-harouf-brushes-teeth/audio/p06.mp3",
      "text": "هاروف مسك فرشته الصفرا وغسل وغنّى: «نغسل نغسل، فوق وتحت!» والرغوة عملتله دقن بيضا خلته يضحك!"
    },
    {
      "img": "assets/stories/2026-11-07-harouf-brushes-teeth/images/page-07.jpg",
      "audio": "assets/stories/2026-11-07-harouf-brushes-teeth/audio/p07.mp3",
      "text": "هاروف بص في المراية: سنانه لامعة زي النجوم! الحفلة خلصت، وسنانه بقت نضيفة وفرحانة."
    },
    {
      "img": "assets/stories/2026-11-07-harouf-brushes-teeth/images/page-08.jpg",
      "audio": "assets/stories/2026-11-07-harouf-brushes-teeth/audio/p08.mp3",
      "text": "ماما حضنت هاروف وقالت: «برافو عليك يا حبيبي!» هاروف ابتسم وقال: «أغسل سناني كل يوم، عشان تفضل لامعة وقوية. تصبح على خير يا ماما!»"
    }
  ]
},
{
  "id": "2026-11-06-nouna-tidies-up",
  "title": "نونة بتترّب أوضتها",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/2026-11-06-nouna-tidies-up/images/cover.jpg",
  "pages": [
    {
      "img": "assets/stories/2026-11-06-nouna-tidies-up/images/page-01.jpg",
      "audio": "assets/stories/2026-11-06-nouna-tidies-up/audio/p01.mp3",
      "text": "نونة البومة الصغيرة بتحب تلعب في أوضتها الحلوة جوه الشجرة. الألعاب مبعثرة في كل حتة!"
    },
    {
      "img": "assets/stories/2026-11-06-nouna-tidies-up/images/page-02.jpg",
      "audio": "assets/stories/2026-11-06-nouna-tidies-up/audio/p02.mp3",
      "text": "نونة عايزة كورتها الصفرا. دوّرت هنا وهناك، رفعت القطار وبصّت تحت المخدة، ومش لاقياها."
    },
    {
      "img": "assets/stories/2026-11-06-nouna-tidies-up/images/page-03.jpg",
      "audio": "assets/stories/2026-11-06-nouna-tidies-up/audio/p03.mp3",
      "text": "نونة قعدت على السرير زعلانة وجناحيها نازلين. الأوضة مليانة ألعاب ومهي مش لاقية الكورة."
    },
    {
      "img": "assets/stories/2026-11-06-nouna-tidies-up/images/page-04.jpg",
      "audio": "assets/stories/2026-11-06-nouna-tidies-up/audio/p04.mp3",
      "text": "ماما جات بهدوء وحطت جناحها على قلب نونة وقالت: «خدي نفس عميق. الألعاب زي أصحابنا، بتحب ترجع بيتها. لما كل حاجة ترجع مكانها، بنلاقيها بسرعة.»"
    },
    {
      "img": "assets/stories/2026-11-06-nouna-tidies-up/images/page-05.jpg",
      "audio": "assets/stories/2026-11-06-nouna-tidies-up/audio/p05.mp3",
      "text": "نونة خدت نفس عميق وعدّت: واحد... اتنين... تلاتة، وابتسمت وقالت: «هخلي الترتيب لعبة!»"
    },
    {
      "img": "assets/stories/2026-11-06-nouna-tidies-up/images/page-06.jpg",
      "audio": "assets/stories/2026-11-06-nouna-tidies-up/audio/p06.mp3",
      "text": "نونة حطت المكعبات في السلة، والكتب على الرف، والألوان في علبتها. كل حاجة رجعت بيتها!"
    },
    {
      "img": "assets/stories/2026-11-06-nouna-tidies-up/images/page-07.jpg",
      "audio": "assets/stories/2026-11-06-nouna-tidies-up/audio/p07.mp3",
      "text": "وبعدين نونة رفعت البطانية ولقت الكورة الصفرا مستخبية تحتها! فرحت أوي وضحكت."
    },
    {
      "img": "assets/stories/2026-11-06-nouna-tidies-up/images/page-08.jpg",
      "audio": "assets/stories/2026-11-06-nouna-tidies-up/audio/p08.mp3",
      "text": "ماما حضنت نونة في الأوضة النضيفة وقالت: «برافو عليكي!» نونة قالت: «ألعب، وبعدين أرجّع كل حاجة مكانها.»"
    }
  ]
},
{
  "id": "battout-puzzle",
  "title": "بَطّوط البطة بيخلّص حاجة حاجة",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/battout-puzzle/images/page-01.jpg",
  "pages": [
    {
      "img": "assets/stories/battout-puzzle/images/page-01.jpg",
      "audio": "assets/stories/battout-puzzle/audio/p01.mp3",
      "text": "بطّوط البطة الصغيرة لقى بازل كبير بألوان حلوة على الترابيزة. فرح أوي وقال: «هركّبه كله!»"
    },
    {
      "img": "assets/stories/battout-puzzle/images/page-02.jpg",
      "audio": "assets/stories/battout-puzzle/audio/p02.mp3",
      "text": "بطّوط بدأ يركّب. بس فراشة حلوة طارت جنب الشباك، وعينه راحت وراها."
    },
    {
      "img": "assets/stories/battout-puzzle/images/page-03.jpg",
      "audio": "assets/stories/battout-puzzle/audio/p03.mp3",
      "text": "ماما قعدت جنبه وقالت: «قطعة قطعة يا بطّوط.» بطّوط ركّب أول قطعة."
    },
    {
      "img": "assets/stories/battout-puzzle/images/page-04.jpg",
      "audio": "assets/stories/battout-puzzle/audio/p04.mp3",
      "text": "بطّوط وقف شوية، هز جناحيه وخد نفس كبير، وبعدين رجع قعد تاني."
    },
    {
      "img": "assets/stories/battout-puzzle/images/page-05.jpg",
      "audio": "assets/stories/battout-puzzle/audio/p05.mp3",
      "text": "بطّوط ركّز وركّب قطعة ورا قطعة. الصورة بدأت تبين شوية بشوية."
    },
    {
      "img": "assets/stories/battout-puzzle/images/page-06.jpg",
      "audio": "assets/stories/battout-puzzle/audio/p06.mp3",
      "text": "البازل خلص! ماما حضنته وقالت: «برافو عليك!» بطّوط قال: «بخلّص حاجة حاجة، وبعدها ألعب.»"
    }
  ]
},
{
  "id": "qanfood-not-mine",
  "title": "قنفود القنفذ واللي مش بتاعه",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/qanfood-not-mine/images/page-01.jpg",
  "pages": [
    {
      "img": "assets/stories/qanfood-not-mine/images/page-01.jpg",
      "audio": "assets/stories/qanfood-not-mine/audio/p01.mp3",
      "text": "قنفود القنفذ الصغير بيلعب في الحضانة مع صحابه فوفو الفأر وضفضع الضفدع."
    },
    {
      "img": "assets/stories/qanfood-not-mine/images/page-02.jpg",
      "audio": "assets/stories/qanfood-not-mine/audio/p02.mp3",
      "text": "قنفود شاف طيارة لعبة حمرا لامعة على الترابيزة. عجبته أوي ومد إيده ناحيتها."
    },
    {
      "img": "assets/stories/qanfood-not-mine/images/page-03.jpg",
      "audio": "assets/stories/qanfood-not-mine/audio/p03.mp3",
      "text": "بس قنفود وقف. حط إيده على قلبه وخد نفس كبير وقال: «دي مش بتاعتي.» وساب الطيارة مكانها."
    },
    {
      "img": "assets/stories/qanfood-not-mine/images/page-04.jpg",
      "audio": "assets/stories/qanfood-not-mine/audio/p04.mp3",
      "text": "وبعدين، وقنفود ماشي مع ماما في الجنينة، لقى أرنب قماش صغير واقعة على العشب تحت الشجرة."
    },
    {
      "img": "assets/stories/qanfood-not-mine/images/page-05.jpg",
      "audio": "assets/stories/qanfood-not-mine/audio/p05.mp3",
      "text": "قنفود قال لماما: «دي مش بتاعتي. تعالي نرجّعها.» وسلّموها لبتّة صغيرة كانت بتدوّر عليها."
    },
    {
      "img": "assets/stories/qanfood-not-mine/images/page-06.jpg",
      "audio": "assets/stories/qanfood-not-mine/audio/p06.mp3",
      "text": "ماما حضنت قنفود وقالت: «برافو عليك!» قنفود قال: «اللي مش بتاعي، أسيبه لصاحبه.»"
    }
  ]
},
{
  "id": "kango-listens",
  "title": "كنجو الكنغر بيسمع الكلام",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/kango-listens/images/page-01.jpg",
  "pages": [
    {
      "img": "assets/stories/kango-listens/images/page-01.jpg",
      "audio": "assets/stories/kango-listens/audio/p01.mp3",
      "text": "كنجو الكنغر الصغير بيقفز في الجنينة. وماما ماشية وراه."
    },
    {
      "img": "assets/stories/kango-listens/images/page-02.jpg",
      "audio": "assets/stories/kango-listens/audio/p02.mp3",
      "text": "كنجو قفز بسرعة وبعيد، قرب البوابة. وماما نادت: «كنجو! استنى!»"
    },
    {
      "img": "assets/stories/kango-listens/images/page-03.jpg",
      "audio": "assets/stories/kango-listens/audio/p03.mp3",
      "text": "كنجو وقف. فتح ودانه وسمع صوت ماما. وخد نفس كبير."
    },
    {
      "img": "assets/stories/kango-listens/images/page-04.jpg",
      "audio": "assets/stories/kango-listens/audio/p04.mp3",
      "text": "كنجو رجع بسرعة ومسك إيد ماما. ماما ابتسمت وقالت: «برافو، سمعت الكلام!»"
    },
    {
      "img": "assets/stories/kango-listens/images/page-05.jpg",
      "audio": "assets/stories/kango-listens/audio/p05.mp3",
      "text": "قعدوا على الغطا، وماما إدّته حتة فاكهة وحضنته."
    },
    {
      "img": "assets/stories/kango-listens/images/page-06.jpg",
      "audio": "assets/stories/kango-listens/audio/p06.mp3",
      "text": "وبعدين مشيوا إيد في إيد ناحية البحيرة. كنجو بيقول: «لما ماما تندهني، أقف وأسمع.»"
    }
  ]
},
{
  "id": "batboot-truth",
  "title": "بطبوط البطريق بيقول الحقيقة",
  "verse": "",
  "verse_ref": "",
  "cover": "assets/stories/batboot-truth/images/page-01.jpg",
  "pages": [
    {
      "img": "assets/stories/batboot-truth/images/page-01.jpg",
      "audio": "assets/stories/batboot-truth/audio/p01.mp3",
      "text": "بطبوط البطريق بيلعب بالكورة في الجنينة. وماما بتسقي الورد."
    },
    {
      "img": "assets/stories/batboot-truth/images/page-02.jpg",
      "audio": "assets/stories/batboot-truth/audio/p02.mp3",
      "text": "الكورة خبطت الكوباية الزرقا بتاعة ماما. الكوباية وقعت واتكسرت!"
    },
    {
      "img": "assets/stories/batboot-truth/images/page-03.jpg",
      "audio": "assets/stories/batboot-truth/audio/p03.mp3",
      "text": "بطبوط وقف وقلبه دق دق. فكّر: «أعمل إيه؟ أستخبى؟»"
    },
    {
      "img": "assets/stories/batboot-truth/images/page-04.jpg",
      "audio": "assets/stories/batboot-truth/audio/p04.mp3",
      "text": "بطبوط خد نفس كبير، وحط إيده على قلبه، ومشي لماما."
    },
    {
      "img": "assets/stories/batboot-truth/images/page-05.jpg",
      "audio": "assets/stories/batboot-truth/audio/p05.mp3",
      "text": "قال: «يا ماما، أنا كسرت الكوباية بالغلط. أنا آسف.» ماما حضنته وقالت: «شكرًا إنك قلت الحقيقة.»"
    },
    {
      "img": "assets/stories/batboot-truth/images/page-06.jpg",
      "audio": "assets/stories/batboot-truth/audio/p06.mp3",
      "text": "ماما لمّت الإزاز لوحدها، وبطبوط وقف بعيد. وبعدين جاب لماما كوباية بلاستيك جديدة. لو عملت حاجة غلط بالغلط، أقول الحقيقة."
    }
  ]
},
{
  "id": "dabdoub-forgive",
  "title": "دَبْدوب الدب: أنا مسامحك",
  "verse": "مُحْتَمِلِينَ بَعْضُكُمْ بَعْضًا وَمُسَامِحِينَ بَعْضُكُمْ",
  "verse_ref": "كولوسي 3: 13",
  "cover": "assets/stories/dabdoub-forgive/images/page-01.jpg",
  "pages": [
    {
      "img": "assets/stories/dabdoub-forgive/images/page-01.jpg",
      "audio": "assets/stories/dabdoub-forgive/audio/p01.mp3",
      "text": "الصبح، دَبْدوب الدب لبس جزمته الصفرا وطلع يلعب بعربيته الحمرا في الجنينة. قول معاه: تعالى نلعب!"
    },
    {
      "img": "assets/stories/dabdoub-forgive/images/page-02.jpg",
      "audio": "assets/stories/dabdoub-forgive/audio/p02.mp3",
      "text": "بُنْدُق الفأر الصغير جري ورا العربية، ووقع فوقها، والعجلة اتكسرت."
    },
    {
      "img": "assets/stories/dabdoub-forgive/images/page-03.jpg",
      "audio": "assets/stories/dabdoub-forgive/audio/p03.mp3",
      "text": "دَبْدوب زعق: ليه كسرتها! وبُنْدُق خاف وسكت وخبّى وشه."
    },
    {
      "img": "assets/stories/dabdoub-forgive/images/page-04.jpg",
      "audio": "assets/stories/dabdoub-forgive/audio/p04.mp3",
      "text": "دَبْدوب قعد لوحده شوية، وبص على وش بُنْدُق، وحسّ إن قلبه بقى تقيل."
    },
    {
      "img": "assets/stories/dabdoub-forgive/images/page-05.jpg",
      "audio": "assets/stories/dabdoub-forgive/audio/p05.mp3",
      "text": "دَبْدوب راح له وحطّ إيده على كتفه وقال: أنا آسف إني زعقت، وأنا مسامحك. قول معاه: أنا مسامحك."
    },
    {
      "img": "assets/stories/dabdoub-forgive/images/page-06.jpg",
      "audio": "assets/stories/dabdoub-forgive/audio/p06.mp3",
      "text": "بُنْدُق طلّع شريط لزق من جيبه، وصلّحوا العجلة سوا، وبقت شكلها مضحك."
    },
    {
      "img": "assets/stories/dabdoub-forgive/images/page-07.jpg",
      "audio": "assets/stories/dabdoub-forgive/audio/p07.mp3",
      "text": "لعبوا سوا بالعربية اللي فيها بقعة لزق، وكل شوية يضحكوا لما يشوفوا البقعة."
    },
    {
      "img": "assets/stories/dabdoub-forgive/images/page-08.jpg",
      "audio": "assets/stories/dabdoub-forgive/audio/p08.mp3",
      "text": "وبالليل دَبْدوب حكى لماما: زعلت، بس سامحت. وماما قالت: محتملين بعضكم بعضًا ومسامحين بعضكم. قول معاه: أنا بسامح صاحبي."
    },
    {
      "img": "assets/stories/dabdoub-forgive/images/page-09.jpg",
      "audio": "assets/stories/dabdoub-forgive/audio/p09.mp3",
      "text": "مُحْتَمِلِينَ بَعْضُكُمْ بَعْضًا وَمُسَامِحِينَ بَعْضُكُمْ — كولوسي 3: 13",
      "verse": true
    }
  ]
}

];

const AR_DIGITS = ['\u0660', '\u0661', '\u0662', '\u0663', '\u0664', '\u0665', '\u0666', '\u0667', '\u0668', '\u0669'];
function arNum(n) { return String(n).replace(/[0-9]/g, d => AR_DIGITS[+d]); }

const HUB_ART = {
  pray:  '<span class="hub-ic i-pray"><svg class="ic" aria-hidden="true"><use href="#ic-cross"/></svg></span>',
  game:  '<span class="hub-ic i-game"><svg class="ic" aria-hidden="true"><use href="#ic-tiles"/></svg></span>',
  story: '<span class="hub-ic i-story"><svg class="ic" aria-hidden="true"><use href="#ic-book"/></svg></span>',
  extra: '<span class="hub-ic i-extra"><svg class="ic" aria-hidden="true"><use href="#ic-heart"/></svg></span>',
  color: '<span class="hub-ic i-color"><svg class="ic" aria-hidden="true"><use href="#ic-pencil"/></svg></span>'
};
const HUB_ITEMS = [
  { k: 'pray',  lbl: 'أصَلّي', line: 'ui-hub-pray',  go: () => startNightPrayer() },
  { k: 'game',  lbl: 'رتّب',  line: 'ui-hub-game',  go: () => go('order') },
  { k: 'story', lbl: 'قصة',   line: 'ui-hub-story', go: () => go('stories') },
  { k: 'extra', lbl: 'صلوات', line: 'ui-hub-extra', go: () => go('extra') },
  { k: 'color', lbl: 'ألوان', line: 'ui-hub-color', go: () => toast('هنجهزلك الرسم قريب') }
];

/* الدايرة اللي في النص كبيرة واللي على الجناب أصغر */
let hubAt = 0;
function hubGoTo(i) {
  const car = $('#hubCar');
  if (!car) return;
  const el = car.children[Math.max(0, Math.min(car.children.length - 1, i))];
  if (!el) return;
  const left = el.offsetLeft + el.offsetWidth / 2 - car.clientWidth / 2;
  try { car.scrollTo({ left: left, behavior: 'smooth' }); } catch (e) { car.scrollLeft = left; }
}
function hubScale() {
  const car = $('#hubCar'), dots = $('#hubDots');
  if (!car || !car.children.length) return;
  const mid = car.scrollLeft + car.clientWidth / 2;
  let best = 0, bestD = 1e9;
  Array.prototype.forEach.call(car.children, (el, i) => {
    const c = el.offsetLeft + el.offsetWidth / 2;
    const d = Math.abs(c - mid);
    const t = Math.max(0, 1 - d / 150);
    el.style.transform = 'scale(' + (0.62 + 0.38 * t).toFixed(3) + ')';
    el.style.opacity = (0.55 + 0.45 * t).toFixed(3);
    if (d < bestD) { bestD = d; best = i; }
  });
  if (dots) Array.prototype.forEach.call(dots.children, (d, i) => d.classList.toggle('on', i === best));
  hubAt = best;
  const n = car.children.length;
  const pv = $('#hubPrev'), nx = $('#hubNext');
  if (pv) pv.disabled = best <= 0;
  if (nx) nx.disabled = best >= n - 1;
}

function renderHub() {
  show('s-hub');
  hideHand();
  setTeach(null);
  setTrail(1);
  $('#hubHello').textContent = 'إيه اللي تحب نعمله النهاردة؟';
  const car = $('#hubCar'), dots = $('#hubDots');
  car.innerHTML = ''; dots.innerHTML = '';
  HUB_ITEMS.forEach((it, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'hub-circle';
    b.setAttribute('aria-label', it.lbl);
    b.innerHTML = HUB_ART[it.k] + '<span class="hub-lbl">' + it.lbl + '</span>';
    b.onclick = () => {
      hideHand();
      /* الدايرة بتفضل بتتنفس طول ما جملتها بتتقال، وبعدها الشاشة بتفتح */
      b.classList.add('speaking');
      const stopSpeak = () => b.classList.remove('speaking');
      speakThen(it.line, () => { stopSpeak(); it.go(); }, 6500);
      setTimeout(stopSpeak, 7000);
    };
    car.appendChild(b);
    const d = document.createElement('i');
    d.className = 'hub-dot' + (i === 0 ? ' on' : '');
    dots.appendChild(d);
  });
  car.onscroll = hubScale;
  setTimeout(hubScale, 40);
  $('#hubTrophy').onclick = () => { hideHand(); go('trophy'); };
  const nx = $('#hubNext'), pv = $('#hubPrev');
  if (nx) nx.onclick = () => { hideHand(); hubGoTo(hubAt + 1); };
  if (pv) pv.onclick = () => { hideHand(); hubGoTo(hubAt - 1); };
  speakPrefer('ui-hub-q2', 'ui-hub-q');
  /* بوابة الأب: ضغطة مطوّلة ٣ ثواني على السؤال — مش زرار ظاهر */
  const nm = $('#hubHello');
  let holdT = null;
  const cancelHold = () => { if (holdT) { clearTimeout(holdT); holdT = null; } };
  nm.onpointerdown = e => { if (e && e.preventDefault) e.preventDefault(); cancelHold(); holdT = setTimeout(() => { holdT = null; go('gate'); }, 3000); };
  nm.onpointerup = cancelHold;
  nm.onpointerleave = cancelHold;
  nm.onpointercancel = cancelHold;
}

function storyById(id) {
  for (let i = 0; i < STORIES.length; i++) if (STORIES[i].id === id) return STORIES[i];
  return STORIES[0];
}

function renderStories() {
  show('s-stories');
  hideHand();
  setTeach(null);
  const box = $('#storyList');
  box.innerHTML = '';
  STORIES.forEach(s => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'story-card';
    b.innerHTML = '<img src="' + s.cover + '" alt="">' +
      '<span class="st-t">' + s.title + '</span>' +
      '<span class="st-s">' + arNum(s.pages.length) + ' صفحات · بصوت</span>';
    b.onclick = () => { hideHand(); speakThen('ui-story-open', () => go('story/' + s.id + '/1'), 3500); };
    box.appendChild(b);
  });
  speak('ui-stories-q');
}

let storyId = null, storyPage = 1, storyAudio = null;
function stopStoryAudio() {
  if (storyAudio) {
    try {
      storyAudio.onended = null;
      storyAudio.pause(); storyAudio.removeAttribute('src'); storyAudio.load();
    } catch (e) {}
    storyAudio = null;
  }
}
function playStoryPage(pg) {
  stopStoryAudio();
  if (!pg) return;
  const atPage = storyPage, atId = storyId;
  const advance = () => {
    if (storyPage !== atPage || storyId !== atId) return;
    const s = storyById(atId);
    if (atPage < s.pages.length) go('story/' + atId + '/' + (atPage + 1));
  };
  if (!pg.audio) { if (pg.text) tts(pg.text, advance); return; }
  const a = new Audio(pg.audio);
  storyAudio = a;
  a.preload = 'auto';
  a.onerror = () => { if (storyAudio === a && pg.text) tts(pg.text, advance); };
  /* لما الصوت يخلص: نقلب لوحدنا للصفحة اللي بعدها (إلا لو دي آخر صفحة) */
  a.onended = () => {
    if (storyAudio !== a) return;
    if (storyPage !== atPage || storyId !== atId) return;
    const s = storyById(atId);
    if (atPage < s.pages.length) go('story/' + atId + '/' + (atPage + 1));
  };
  let p;
  try { p = a.play(); } catch (e) { return; }
  if (p && p.catch) p.catch(() => {});
}

function renderStory(id, n) {
  const s = storyById(id);
  storyId = s.id;
  let page = parseInt(n, 10) || 1;
  if (page < 1) page = 1;
  if (page > s.pages.length) page = s.pages.length;
  storyPage = page;
  const pg = s.pages[page - 1];

  show('s-reader');
  hideHand();
  setTeach(null);
  $('#readerTitle').textContent = s.title;
  const img = $('#readerImg');
  img.src = pg.img;
  img.alt = '';
  $('#readerCount').textContent = arNum(page) + ' من ' + arNum(s.pages.length);
  $('#readerPrev').disabled = page <= 1;
  $('#readerNext').disabled = page >= s.pages.length;
  const rep = $('#readerReplay');
  rep.hidden = !pg.audio;

  try {
    const p = today();
    if (!Array.isArray(p.stories)) p.stories = [];
    if (p.stories.indexOf(s.id) < 0) { p.stories.push(s.id); saveDB(); }
  } catch (e) {}
  $('#readerPrev').onclick = () => { if (page > 1) go('story/' + s.id + '/' + (page - 1)); };
  $('#readerNext').onclick = () => { if (page < s.pages.length) go('story/' + s.id + '/' + (page + 1)); };
  rep.onclick = () => playStoryPage(pg);

  /* نجهّز صورة الصفحة اللي بعدها عشان تظهر بسرعة */
  const nx = s.pages[page];
  if (nx) { const pre = new Image(); pre.src = nx.img; }

  playStoryPage(pg);
}

/* ---------- رشم الصليب ---------- */
const DOT_POS = [
  { top: '17%', left: '50%' },
  { top: '50%', left: '50%' },
  { top: '40%', left: '62%' },
  { top: '40%', left: '38%' }
];
/* ترتيب الرشم زي تقليد الكنيسة (الأنبا تكلا): الجبهة ثم الصدر ثم الكتف الأيسر ثم الكتف الأيمن */
const CROSS_STEPS = [
  { dot: 0, word: 0, clip: 'cross-01' },
  { dot: 1, word: 1, clip: 'cross-02' },
  { dot: 2, word: 2, clip: 'cross-03' },
  { dot: 3, word: 2, clip: null },
  { dot: 3, word: 3, clip: 'cross-04' },
  { dot: 3, word: 4, clip: 'cross-05' }
];
const WORD_CLIP = ['cross-01', 'cross-02', 'cross-03', 'cross-04', 'cross-05'];
const WORD_DOT = [0, 1, 2, 3, 3];
let crossTok = 0;

function renderCross(second) {
  show('s-cross');
  /* نلغي أي مؤقت تلميح قديم من الشاشة اللي قبلها، وإلا بيقطع تسلسل الصليب */
  hideHand();
  setTeach('cross');
  $('#crossTitle').textContent = second ? 'نرشم الصليب تاني' : 'نرشم الصليب';
  const call = $('#crossCall');
  call.textContent = who() + (second ? 'يلا نرشم الصليب تاني مع بعض' : 'يلا بينا نرشم الصليب');

  const dots = [...document.querySelectorAll('.dot')];
  const wrds = [...document.querySelectorAll('#crossLine span')];
  const hand = $('#hand');
  const doneBtn = $('#crossDone');
  const fullBtn = $('#crossFull');
  const hint = $('#crossHint');

  const myTok = ++crossTok;
  let runTok = 0;
  const alive = () => myTok === crossTok && $('#s-cross').classList.contains('active');

  dots.forEach(d => d.classList.remove('on'));
  wrds.forEach(w => w.classList.remove('on'));
  hand.classList.remove('show');
  doneBtn.hidden = true;
  doneBtn.onclick = () => advance();
  if (hint) hint.hidden = true;

  const setHand = i => {
    hand.style.top = DOT_POS[i].top;
    hand.style.left = DOT_POS[i].left;
    hand.classList.add('show');
    dots[i].classList.add('on');
  };
  const lightWord = i => wrds.forEach((w, k) => w.classList.toggle('on', k === i));

  const finish = () => {
    if (!alive()) return;
    dots.forEach(d => d.classList.add('on'));
    wrds.forEach(w => w.classList.add('on'));
    hand.classList.remove('show');
    doneBtn.hidden = false;
  };

  const step = (i, my) => {
    if (!alive() || my !== runTok) return;
    if (i >= CROSS_STEPS.length) { setTimeout(finish, 420); return; }
    const s = CROSS_STEPS[i];
    setHand(s.dot);
    lightWord(s.word);
    if (s.clip) speak(s.clip, () => setTimeout(() => step(i + 1, my), 200));
    else setTimeout(() => step(i + 1, my), 700);
  };

  /* دوس على أي كلمة تسمعها لوحدها */
  wrds.forEach((w, i) => {
    w.onclick = () => {
      if (!alive()) return;
      runTok++;
      stopAll();
      setHand(WORD_DOT[i]);
      lightWord(i);
      speak(WORD_CLIP[i]);
    };
  });

  /* اسمع الجملة كاملة: بيمشي نفس الحركة — اليد بتتنقل مع كل كلمة، مش بيعلّم الكل مرة واحدة */
  if (fullBtn) {
    fullBtn.onclick = () => {
      if (!alive()) return;
      const my = ++runTok;
      stopAll();
      dots.forEach(d => d.classList.remove('on'));
      wrds.forEach(w => w.classList.remove('on'));
      setHand(CROSS_STEPS[0].dot);
      lightWord(CROSS_STEPS[0].word);
      step(0, my);
    };
  }

  if (STILL) { finish(); return; }
  if (hint) hint.hidden = false;
  hand.style.top = DOT_POS[0].top;
  hand.style.left = DOT_POS[0].left;
  hand.classList.add('show');
  const introRun = ++runTok;
  speak('ent-cross-k', () => {
    if (!alive() || runTok !== introRun) return;
    if (hint) hint.hidden = true;
    step(0, introRun);
  });
}

/* ---------- مقدمة صلاة ---------- */
function renderIntro(gKey) {
  show('s-intro');
  setTeach(gKey);
  const g = GROUP_BY_KEY[gKey];
  const selNow = pickOrder.map(k => GROUP_BY_KEY[k]).filter(Boolean);
  const at = pickOrder.indexOf(gKey);
  $('#introBadge').innerHTML = selNow.map((x, k) => '<i class="' + (k === at ? 'on' : '') + '"></i>').join('');
  $('#introTitle').textContent = g.title;
  const memorized = g.ids.every(id => DB.memorized[id]);
  $('#introSub').textContent = memorized ? 'إنت حفظتها قبل كده' : g.sub;
  const call = $('#introCall');
  call.textContent = memorized
    ? who() + 'إنت حفظت ' + g.title + ' قبل كده، يلا نقولها سوا'
    : who() + 'يلا بينا نقول مع بعض ' + g.title;
  if (!STILL) sayWithName('ent-pray-explain-k', () => {});
  $('#introStart').onclick = () => { hideHand(); go('step/' + (stepIndex + 1)); };
  setModeUI();
}

/* ---------- الصلاة ---------- */
function setDots(total, index) {
  const d = document.getElementById('dots');
  if (!d) return;
  if (d.children.length !== total) {
    d.innerHTML = '';
    for (let i = 0; i < total; i++) d.appendChild(document.createElement('i'));
  }
  Array.prototype.forEach.call(d.children, (el, i) => {
    el.className = i < index ? 'done' : (i === index ? 'now' : '');
  });
}

let prayPos = { gKey: 'lord', idx: 0 };
let prayTick = null, prayLeft = 0;

function renderPray(gKey, idx) {
  show('s-pray');
  setTeach(gKey);
  const g = GROUP_BY_KEY[gKey];
  const line = BY_ID[g.ids[idx]];
  prayPos = { gKey, idx };
  setDots(g.ids.length, idx);

  $('#prayName').textContent = who() + 'قول معايا';
  applyRate();

  const el = $('#prayText');
  el.textContent = line.text;
  el.style.animation = 'none';
  void el.offsetWidth;
  el.style.animation = '';

  const ch = $('#prayCheer');
  ch.hidden = true;
  ch.textContent = '';
  clearTimers();
  playLine();
}

function setPlayIcon(playing) {
  const s = $('#playIcon');
  s.innerHTML = playing
    ? '<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>'
    : '<path d="M8 5l11 7-11 7z"/>';
}

function clearTimers() {
  if (prayTick) { clearInterval(prayTick); prayTick = null; }
  const ring = $('#ctlRing');
  if (ring) ring.style.setProperty('--p', '0%');
}

function startAuto(sec) {
  const ring = $('#ctlRing');
  prayLeft = sec;
  const upd = () => { if (ring) ring.style.setProperty('--p', (100 * (1 - prayLeft / sec)).toFixed(0) + '%'); };
  upd();
  clearInterval(prayTick);
  prayTick = setInterval(() => {
    prayLeft -= 0.25;
    if (prayLeft <= 0) { clearTimers(); nextLine(); return; }
    upd();
  }, 250);
}

function autoSec() { return Math.max(6, Math.round(10 / rateNow())); }

function setModeUI() {
  const auto = !!DB.auto;
  const ic = $('#modeIcon'), tx = $('#modeTxt'), b = $('#modeBtn');
  if (ic) ic.innerHTML = '<svg class="ic" aria-hidden="true"><use href="#' + (auto ? 'ic-replay' : 'ic-hand') + '"/></svg>';
  if (tx) tx.textContent = auto ? 'بتمشي لوحدها' : 'أنا هدوس';
  if (b) b.classList.toggle('auto', auto);
}

function playLine() {
  const { gKey, idx } = prayPos;
  const g = GROUP_BY_KEY[gKey];
  const line = BY_ID[g.ids[idx]];
  clearTimers();
  setPlayIcon(true);
  setModeUI();
  speak(line.id, () => {
    if (STILL) return;
    setPlayIcon(false);
    /* مفيش أي تشجيع أو مقاطعة بين جملة وجملة — الصلاة بتمشي ورا بعضها */
    const ch = $('#prayCheer');
    if (ch) { ch.hidden = true; ch.textContent = ''; }
    if (DB.auto) startAuto(autoSec());
    else entPrompt('ent-pray-go', $('#ctlNext'), 500);
  });
}

function togglePlay() {
  const g = GROUP_BY_KEY[prayPos.gKey];
  const line = g ? BY_ID[g.ids[prayPos.idx]] : null;
  if (!curAudio || !line || curAudioId !== line.id) { playLine(); return; }
  if (curAudio.paused) {
    try { if (curAudio.ended) curAudio.currentTime = 0; } catch (e) {}
    curAudio.play(); setPlayIcon(true); clearTimers();
  }
  else { curAudio.pause(); setPlayIcon(false); clearTimers(); }
}

function nextLine() {
  const { gKey, idx } = prayPos;
  const g = GROUP_BY_KEY[gKey];
  const line = BY_ID[g.ids[idx]];
  DB.memorized[line.id] = dayKey();
  DB.lastLine = line.id;
  saveDB();
  clearTimers();
  if (idx + 1 < g.ids.length) renderPray(gKey, idx + 1);
  else { markDone(gKey); go('step/' + (stepIndex + 1)); }
}

function prevLine() {
  const { gKey, idx } = prayPos;
  clearTimers();
  if (idx > 0) renderPray(gKey, idx - 1);
  else go('step/' + (stepIndex - 1));
}

function buildFlow() {
  const PRAY_ORDER = ['lord', 'thanks', 'mercy'];
  const sel = PRAY_ORDER.filter(k => pickOrder.indexOf(k) >= 0).map(k => GROUP_BY_KEY[k]).filter(Boolean);
  const list = [{ t: 'cross' }];
  sel.forEach(g => {
    list.push({ t: 'intro', g: g.key });
    list.push({ t: 'pray', g: g.key });
    list.push({ t: 'after', g: g.key });
  });
  list.push({ t: 'cross', second: true });
  list.push({ t: 'spont', id: 'before-play' });
  list.push({ t: 'games' });
  list.push({ t: 'surprise' });
  return list;
}
function indexOfStep(type, second) {
  for (let i = 0; i < flow.length; i++) {
    const st = flow[i];
    if (st.t === type && (second === undefined || !!st.second === !!second)) return i;
  }
  return flow.length - 1;
}
function sessionCheer() {
  return CHEERS[(dayNumber() + stepIndex) % CHEERS.length];
}

function setStep(i) {
  stepIndex = i;
  if (i >= flow.length) { go('surprise'); return; }
  const st = flow[i];
  if (st.t === 'cross') return renderCross(!!st.second);
  if (st.t === 'intro') return renderIntro(st.g);
  if (st.t === 'pray') return renderPray(st.g, 0);
  if (st.t === 'after') return renderAfter(st.g);
  if (st.t === 'spont') return renderSpont(st.id);
  if (st.t === 'games') { show('s-games'); setTeach('games'); return; }
  if (st.t === 'surprise') return renderSurprise();
  if (st.t === 'nomlist') return renderNom();
}
function advance() { go('step/' + (stepIndex + 1)); }

/* ---------- التقدم ---------- */
function markDone(gKey) {
  const p = today();
  p[gKey] = true;
  if (!p.times) p.times = {};
  p.times[gKey] = Date.now();
  DB.lastDay = dayKey();
  saveDB();
}
function markGame(n) {
  const p = today();
  if (!p.games) p.games = [];
  if (p.games.indexOf(n) < 0) p.games.push(n);
  saveDB();
}

/* ---------- خلصنا الصلاة؟ ---------- */
function renderAfter(gKey) {
  show('s-after');
  setTeach(gKey);
  const g = GROUP_BY_KEY[gKey];
  $('#afterMsg').textContent = who() + 'خلصنا ' + g.title + '؟';
  const pc = prayCheer();
  $('#afterCheer').textContent = pc.text;
  if (!STILL) speak(pc.id);
  $('#afterDone').onclick = () => go('step/' + indexOfStep('cross', true));
  $('#afterMore').onclick = () => go('step/' + (stepIndex + 1));
}

/* ---------- صحّحلي ---------- */
const FIX_ROUNDS = [
  { wrong: 'ليتقدس كلامك.', right: 'ليتقدس اسمك.', other: 'ليتقدس ملكوتك.' },
  { wrong: 'خبزنا الذي للغد أعطنا بكرة.', right: 'خبزنا الذي للغد أعطنا اليوم.', other: 'خبزنا الذي للغد أعطنا امبارح.' }
];
let fixRound = 0;

function renderFix() {
  show('s-fix');
  setTeach('games');
  fixRound = 0;
  drawFix();
}

function drawFix() {
  const r = FIX_ROUNDS[fixRound];
  $('#fixBubble').textContent = 'صحّحلي يا ' + kidName() + ' — أنا غلطت';
  $('#fixWrong').textContent = r.wrong;
  $('#fixChips').innerHTML = '';
  shuffle([r.right, r.other]).forEach(o => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = o;
    b.onclick = () => {
      if (o === r.right) {
        b.classList.add('ok');
        $('#fixWrong').textContent = r.right;
        setTimeout(() => {
          if (fixRound + 1 < FIX_ROUNDS.length) { fixRound++; drawFix(); }
          else go('step/' + indexOfStep('games'));
        }, 1300);
      } else {
        b.classList.add('no');
        setTimeout(() => b.classList.remove('no'), 420);
      }
    };
    $('#fixChips').appendChild(b);
  });
}

/* ---------- إنجازي ---------- */
function streakDays() {
  let n = 0;
  for (let i = 0; i < 400; i++) {
    const k = dayKey(new Date(Date.now() - i * 86400000));
    const pr = DB.progress[k];
    const prayed = pr && GROUPS.some(g => pr[g.key]);
    if (prayed) n++;
    else if (i === 0) continue;
    else break;
  }
  return n;
}

const WIN_CHEERS = [
  'إنت بطل! ربنا مبسوط إنك بتصلي.',
  'كل يوم صلاة صغيرة بتفرق كتير.',
  'أنا فخور إني بصلي معاك.',
  'شوف النجوم اللي جمعتها!',
  'لما تكمل أسبوع، هتاخد نجمة كبيرة.'
];

function fmtTime(ts) {
  if (!ts) return '';
  try {
    return new Date(ts).toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit' });
  } catch (e) { return ''; }
}

function renderWin() {
  show('s-win');
  setTeach(null);
  setTrail(3);
  const n = streakDays();
  DB.badges = Math.max(Number(DB.badges) || 0, Math.floor(n / 7));
  saveDB();

  $('#winStreak').textContent = n === 0
    ? 'لسه ما صليناش النهاردة'
    : (n === 1 ? 'يوم واحد ورا بعض' : n + ' أيام ورا بعض');

  const box = $('#winStars');
  box.innerHTML = '';
  for (let i = 6; i >= 0; i--) {
    const k = dayKey(new Date(Date.now() - i * 86400000));
    const pr = DB.progress[k];
    const on = pr && GROUPS.some(g => pr[g.key]);
    const el = document.createElement('i');
    el.className = 'wstar' + (on ? ' on' : '');
    box.appendChild(el);
  }

  const b = $('#winBadge');
  if (DB.badges >= 1) { b.hidden = false; b.textContent = 'أسبوع كامل \u2b50 \u00d7' + DB.badges; }
  else b.hidden = true;

  const pr = DB.progress[dayKey()] || {};
  const done = GROUPS.filter(g => pr[g.key]);
  const box2 = $('#winToday');
  if (!done.length) {
    box2.textContent = 'لسه مفيش صلاة النهاردة';
  } else {
    box2.innerHTML = '<span class="wt-lead">النهاردة صليت:</span>' + done.map(g =>
      '<span class="wt-row"><span>' + g.title + '</span><b>' + fmtTime(pr.times && pr.times[g.key]) + '</b></span>'
    ).join('');
  }
  $('#winCheer').textContent = WIN_CHEERS[(dayNumber() + n) % WIN_CHEERS.length];

  if (n > 0) confetti();
  sayNameThenPrompt('ent-win-k', $('#winDone'));
}

/* ---------- صلوات صغيرة ---------- */
const EXTRAS = [
  { id: 'morning',     ic: 'ic-sparkle', t: 'بعد ما أصحى' },
  { id: 'before-eat',  ic: 'ic-heart',   t: 'قبل الأكل' },
  { id: 'after-eat',   ic: 'ic-check',   t: 'بعد الأكل' },
  { id: 'before-play', ic: 'ic-play',    t: 'قبل اللعب' },
  { id: 'night',       ic: 'ic-star',    t: 'قبل النوم' }
];
const EXTRA_BY = {};
EXTRAS.forEach(e => { EXTRA_BY[e.id] = e; });

function renderExtra() {
  show('s-extra');
  setTeach(null);
  setTrail(3);
  speak('ent-extra-q-k');
  const box = $('#extraCards');
  box.innerHTML = '';
  EXTRAS.forEach(e => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'extra-row';
    b.innerHTML = '<span class="ico"><svg class="ic" aria-hidden="true"><use href="#' + e.ic + '"/></svg></span>' +
                  '<span class="t">' + e.t + '</span>' +
                  '<span class="sp"><svg class="ic" aria-hidden="true"><use href="#ic-speaker"/></svg></span>';
    b.onclick = () => {
      hideHand();
      Array.prototype.forEach.call(box.children, c => c.classList.toggle('on', c === b));
      speak('extra-' + e.id, () => {});
    };
    box.appendChild(b);
  });
  entPrompt(null, box.children[0]);
}

function renderSpont(id) {
  const e = EXTRA_BY[id];
  if (!e) { advance(); return; }
  show('s-spont');
  setTeach(null);
  setTrail(3);
  $('#spontIcon').textContent = e.icon;
  $('#spontTitle').textContent = e.t;
  $('#spontText').textContent = ENT_BY_ID['extra-' + id] ? ENT_BY_ID['extra-' + id].text : '';
  speak('extra-' + id, () => { entPrompt(null, $('#spontDone'), 700); });
}

/* ================= v70 — لعبة «رتّب الآية» ================= */
/* رسومات فلات بحد أبيض، inline في المشروع (مش صور ومش إيموجي) */
const ART = {
  light: "<svg viewBox=\"0 0 120 120\" aria-hidden=\"true\"><rect width=\"120\" height=\"120\" fill=\"#FFF8E2\"/><ellipse cx=\"60\" cy=\"106\" rx=\"42\" ry=\"7\" fill=\"#F3E7C6\"/><g stroke=\"#FFFFFF\" stroke-width=\"9\" fill=\"#FFFFFF\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><circle cx=\"60\" cy=\"40\" r=\"30\" fill=\"#FFE9A8\" opacity=\".55\"/><circle cx=\"60\" cy=\"40\" r=\"19\" fill=\"#F7C64B\"/><g stroke=\"#F3B84C\" stroke-width=\"4\" stroke-linecap=\"round\"><path d=\"M60 8v8M60 64v8M28 40h8M84 40h8M37 17l6 6M83 17l-6 6M37 63l6-6M83 63l-6-6\"/></g><g transform=\"translate(60,52) scale(1.0)\"><circle cx=\"0\" cy=\"15\" r=\"13\" fill=\"#F3C79B\"/><path d=\"M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z\" fill=\"#6B4A32\"/><path d=\"M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z\" fill=\"#8FC4E8\"/><path d=\"M-12 33h24l1 6h-26Z\" fill=\"#77AED6\"/><path d=\"M-8 55v7M8 55v7\" fill=\"none\" stroke=\"#C9A26B\" stroke-width=\"7\" stroke-linecap=\"round\"/><ellipse cx=\"-8\" cy=\"63\" rx=\"6\" ry=\"3.2\" fill=\"#8A6A4E\"/><ellipse cx=\"8\" cy=\"63\" rx=\"6\" ry=\"3.2\" fill=\"#8A6A4E\"/></g><g transform=\"translate(60,52) scale(1.0)\"><circle cx=\"-4.6\" cy=\"15\" r=\"2.1\" fill=\"#3B2E24\"/><circle cx=\"4.6\" cy=\"15\" r=\"2.1\" fill=\"#3B2E24\"/><path d=\"M-4 21c2.6 2.8 5.4 2.8 8 0\" fill=\"none\" stroke=\"#3B2E24\" stroke-width=\"2.1\" stroke-linecap=\"round\"/><circle cx=\"-9.4\" cy=\"19\" r=\"2.3\" fill=\"#F2A9A0\" opacity=\".7\"/><circle cx=\"9.4\" cy=\"19\" r=\"2.3\" fill=\"#F2A9A0\" opacity=\".7\"/></g><path d=\"M74 76c4 2 6 5 6 9\" fill=\"none\" stroke=\"#F3C79B\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M78 84h12l-1.6 14H79.6Z\" fill=\"#FFF3C9\" stroke=\"#D9A22E\" stroke-width=\"2\"/><path d=\"M80 82h8v3h-8Z\" fill=\"#C99A5E\"/></g><g stroke-linejoin=\"round\" stroke-linecap=\"round\"><circle cx=\"60\" cy=\"40\" r=\"30\" fill=\"#FFE9A8\" opacity=\".55\"/><circle cx=\"60\" cy=\"40\" r=\"19\" fill=\"#F7C64B\"/><g stroke=\"#F3B84C\" stroke-width=\"4\" stroke-linecap=\"round\"><path d=\"M60 8v8M60 64v8M28 40h8M84 40h8M37 17l6 6M83 17l-6 6M37 63l6-6M83 63l-6-6\"/></g><g transform=\"translate(60,52) scale(1.0)\"><circle cx=\"0\" cy=\"15\" r=\"13\" fill=\"#F3C79B\"/><path d=\"M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z\" fill=\"#6B4A32\"/><path d=\"M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z\" fill=\"#8FC4E8\"/><path d=\"M-12 33h24l1 6h-26Z\" fill=\"#77AED6\"/><path d=\"M-8 55v7M8 55v7\" fill=\"none\" stroke=\"#C9A26B\" stroke-width=\"7\" stroke-linecap=\"round\"/><ellipse cx=\"-8\" cy=\"63\" rx=\"6\" ry=\"3.2\" fill=\"#8A6A4E\"/><ellipse cx=\"8\" cy=\"63\" rx=\"6\" ry=\"3.2\" fill=\"#8A6A4E\"/></g><g transform=\"translate(60,52) scale(1.0)\"><circle cx=\"-4.6\" cy=\"15\" r=\"2.1\" fill=\"#3B2E24\"/><circle cx=\"4.6\" cy=\"15\" r=\"2.1\" fill=\"#3B2E24\"/><path d=\"M-4 21c2.6 2.8 5.4 2.8 8 0\" fill=\"none\" stroke=\"#3B2E24\" stroke-width=\"2.1\" stroke-linecap=\"round\"/><circle cx=\"-9.4\" cy=\"19\" r=\"2.3\" fill=\"#F2A9A0\" opacity=\".7\"/><circle cx=\"9.4\" cy=\"19\" r=\"2.3\" fill=\"#F2A9A0\" opacity=\".7\"/></g><path d=\"M74 76c4 2 6 5 6 9\" fill=\"none\" stroke=\"#F3C79B\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M78 84h12l-1.6 14H79.6Z\" fill=\"#FFF3C9\" stroke=\"#D9A22E\" stroke-width=\"2\"/><path d=\"M80 82h8v3h-8Z\" fill=\"#C99A5E\"/></g></svg>",
  save: "<svg viewBox=\"0 0 120 120\" aria-hidden=\"true\"><rect width=\"120\" height=\"120\" fill=\"#EFF4FB\"/><ellipse cx=\"60\" cy=\"106\" rx=\"42\" ry=\"7\" fill=\"#DDE6F3\"/><g stroke=\"#FFFFFF\" stroke-width=\"9\" fill=\"#FFFFFF\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><circle cx=\"60\" cy=\"46\" r=\"30\" fill=\"#FFFFFF\" opacity=\".65\"/><path d=\"M60 4v30\" stroke=\"#F3C79B\" stroke-width=\"15\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M60 40c-9 0-14 5-14 12 0 8 6 13 14 13s14-5 14-13c0-7-5-12-14-12Z\" fill=\"#F3C79B\"/><path d=\"M52 52c2-3 6-4 8-4s6 1 8 4\" fill=\"none\" stroke=\"#E0AE7C\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><g transform=\"translate(58,66) scale(0.95)\"><circle cx=\"0\" cy=\"15\" r=\"13\" fill=\"#F3C79B\"/><path d=\"M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z\" fill=\"#6B4A32\"/><path d=\"M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z\" fill=\"#F6D98E\"/><path d=\"M-12 33h24l1 6h-26Z\" fill=\"#E4BE72\"/><path d=\"M-8 55v7M8 55v7\" fill=\"none\" stroke=\"#C9A26B\" stroke-width=\"7\" stroke-linecap=\"round\"/><ellipse cx=\"-8\" cy=\"63\" rx=\"6\" ry=\"3.2\" fill=\"#8A6A4E\"/><ellipse cx=\"8\" cy=\"63\" rx=\"6\" ry=\"3.2\" fill=\"#8A6A4E\"/></g><g transform=\"translate(58,66) scale(0.95)\"><circle cx=\"-4.6\" cy=\"15\" r=\"2.1\" fill=\"#3B2E24\"/><circle cx=\"4.6\" cy=\"15\" r=\"2.1\" fill=\"#3B2E24\"/><path d=\"M-4 21c2.6 2.8 5.4 2.8 8 0\" fill=\"none\" stroke=\"#3B2E24\" stroke-width=\"2.1\" stroke-linecap=\"round\"/><circle cx=\"-9.4\" cy=\"19\" r=\"2.3\" fill=\"#F2A9A0\" opacity=\".7\"/><circle cx=\"9.4\" cy=\"19\" r=\"2.3\" fill=\"#F2A9A0\" opacity=\".7\"/></g><path d=\"M70 88c2-7 5-11 8-13\" fill=\"none\" stroke=\"#F3C79B\" stroke-width=\"8\" stroke-linecap=\"round\"/><circle cx=\"79\" cy=\"73\" r=\"5\" fill=\"#F3C79B\"/></g><g stroke-linejoin=\"round\" stroke-linecap=\"round\"><circle cx=\"60\" cy=\"46\" r=\"30\" fill=\"#FFFFFF\" opacity=\".65\"/><path d=\"M60 4v30\" stroke=\"#F3C79B\" stroke-width=\"15\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M60 40c-9 0-14 5-14 12 0 8 6 13 14 13s14-5 14-13c0-7-5-12-14-12Z\" fill=\"#F3C79B\"/><path d=\"M52 52c2-3 6-4 8-4s6 1 8 4\" fill=\"none\" stroke=\"#E0AE7C\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><g transform=\"translate(58,66) scale(0.95)\"><circle cx=\"0\" cy=\"15\" r=\"13\" fill=\"#F3C79B\"/><path d=\"M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z\" fill=\"#6B4A32\"/><path d=\"M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z\" fill=\"#F6D98E\"/><path d=\"M-12 33h24l1 6h-26Z\" fill=\"#E4BE72\"/><path d=\"M-8 55v7M8 55v7\" fill=\"none\" stroke=\"#C9A26B\" stroke-width=\"7\" stroke-linecap=\"round\"/><ellipse cx=\"-8\" cy=\"63\" rx=\"6\" ry=\"3.2\" fill=\"#8A6A4E\"/><ellipse cx=\"8\" cy=\"63\" rx=\"6\" ry=\"3.2\" fill=\"#8A6A4E\"/></g><g transform=\"translate(58,66) scale(0.95)\"><circle cx=\"-4.6\" cy=\"15\" r=\"2.1\" fill=\"#3B2E24\"/><circle cx=\"4.6\" cy=\"15\" r=\"2.1\" fill=\"#3B2E24\"/><path d=\"M-4 21c2.6 2.8 5.4 2.8 8 0\" fill=\"none\" stroke=\"#3B2E24\" stroke-width=\"2.1\" stroke-linecap=\"round\"/><circle cx=\"-9.4\" cy=\"19\" r=\"2.3\" fill=\"#F2A9A0\" opacity=\".7\"/><circle cx=\"9.4\" cy=\"19\" r=\"2.3\" fill=\"#F2A9A0\" opacity=\".7\"/></g><path d=\"M70 88c2-7 5-11 8-13\" fill=\"none\" stroke=\"#F3C79B\" stroke-width=\"8\" stroke-linecap=\"round\"/><circle cx=\"79\" cy=\"73\" r=\"5\" fill=\"#F3C79B\"/></g></svg>",
  shepherd: '<svg viewBox="0 0 120 120" aria-hidden="true">' +
    '<rect width="120" height="120" fill="#FBEFD9"/>' +
    '<ellipse cx="60" cy="106" rx="40" ry="7" fill="#F0DFBE"/>' +
    '<g stroke="#FFFFFF" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M88 104V46c0-9 7-15 15-15" stroke-width="13"/>' +
      '<path d="M74 60c8 4 11 12 9 20" stroke-width="16"/>' +
    '</g>' +
    '<g stroke="#FFFFFF" stroke-width="9" fill="#FFFFFF" stroke-linejoin="round">' +
      '<path d="M60 52c-8 0-13 6-15 14l-5 28c-.8 4 1.6 6.5 5.6 6.5h28.8c4 0 6.4-2.5 5.6-6.5l-5-28c-2-8-7-14-15-14Z"/>' +
      '<circle cx="85" cy="83" r="6.5"/>' +
      '<circle cx="60" cy="36" r="17"/>' +
      '<path d="M43 33c1-10 8-16 17-16s16 6 17 16c-5-4-10-6-17-6s-12 2-17 6Z"/>' +
    '</g>' +
    '<path d="M88 104V46c0-9 7-15 15-15" fill="none" stroke="#B0803F" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="M60 52c-8 0-13 6-15 14l-5 28c-.8 4 1.6 6.5 5.6 6.5h28.8c4 0 6.4-2.5 5.6-6.5l-5-28c-2-8-7-14-15-14Z" fill="#EFE3C8"/>' +
    '<path d="M43 74h34l1.8 9H41.2Z" fill="#8C9A5B"/>' +
    '<path d="M74 60c8 4 11 12 9 20" fill="none" stroke="#EFE3C8" stroke-width="10" stroke-linecap="round"/>' +
    '<circle cx="85" cy="83" r="6" fill="#F3C79B"/>' +
    '<circle cx="60" cy="36" r="17" fill="#F3C79B"/>' +
    '<path d="M43 33c1-10 8-16 17-16s16 6 17 16c-5-4-10-6-17-6s-12 2-17 6Z" fill="#6B4A32"/>' +
    '<circle cx="54" cy="39" r="2.2" fill="#3B2E24"/><circle cx="66" cy="39" r="2.2" fill="#3B2E24"/>' +
    '<path d="M55 46c3 3 7 3 10 0" fill="none" stroke="#3B2E24" stroke-width="2.2" stroke-linecap="round"/>' +
    '</svg>',
  sheep: '<svg viewBox="0 0 120 120" aria-hidden="true">' +
    '<rect width="120" height="120" fill="#EDF6E6"/>' +
    '<ellipse cx="60" cy="103" rx="38" ry="8" fill="#DCEBD1"/>' +
    '<g stroke="#FFFFFF" fill="none" stroke-linecap="round">' +
      '<path d="M48 84v15M72 84v15" stroke-width="12"/>' +
    '</g>' +
    '<g stroke="#FFFFFF" stroke-width="10" fill="#FFFFFF" stroke-linejoin="round">' +
      '<circle cx="47" cy="62" r="17"/><circle cx="64" cy="54" r="16"/><circle cx="74" cy="68" r="14"/><circle cx="57" cy="75" r="15"/>' +
      '<ellipse cx="80" cy="55" rx="7.5" ry="5" transform="rotate(-24 80 55)"/>' +
      '<circle cx="85" cy="62" r="12.5"/>' +
    '</g>' +
    '<path d="M48 84v15M72 84v15" fill="none" stroke="#8A6A4E" stroke-width="5" stroke-linecap="round"/>' +
    '<g fill="#FFFDF6">' +
      '<circle cx="47" cy="62" r="17"/><circle cx="64" cy="54" r="16"/><circle cx="74" cy="68" r="14"/><circle cx="57" cy="75" r="15"/>' +
    '</g>' +
    '<path d="M40 56c4-4 10-4 14 0M56 46c5-3 11-1 13 3M66 62c4-2 9 0 11 3M50 70c4-3 9-2 12 1" fill="none" stroke="#EFE3CB" stroke-width="2.4" stroke-linecap="round"/>' +
    '<ellipse cx="80" cy="55" rx="7" ry="4.6" fill="#E7D3B7" transform="rotate(-24 80 55)"/>' +
    '<circle cx="85" cy="62" r="12" fill="#E7D3B7"/>' +
    '<circle cx="88" cy="59" r="2" fill="#3B2E24"/>' +
    '<path d="M88 66c1.8 1.6 4 1.6 5.4 0" fill="none" stroke="#3B2E24" stroke-width="1.7" stroke-linecap="round"/>' +
    '</svg>',
  pasture: '<svg viewBox="0 0 120 120" aria-hidden="true">' +
    '<rect width="120" height="120" fill="#E7F2FB"/>' +
    '<circle cx="99" cy="21" r="10" fill="#F6D9A0" stroke="#FFFFFF" stroke-width="6"/>' +
    '<path d="M0 70c14-9 30-8 44-2 16 6 34 4 46-2 10-5 20-4 30 2v54H0Z" fill="#A8C97F" stroke="#FFFFFF" stroke-width="7" stroke-linejoin="round"/>' +
    '<path d="M27 62v20" fill="none" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round"/>' +
    '<path d="M27 62v20" fill="none" stroke="#A9772F" stroke-width="6" stroke-linecap="round"/>' +
    '<circle cx="27" cy="51" r="15" fill="#7FB05E" stroke="#FFFFFF" stroke-width="6"/>' +
    '<circle cx="20" cy="56" r="9" fill="#8FBF6E" stroke="#FFFFFF" stroke-width="4"/>' +
    '<ellipse cx="66" cy="95" rx="27" ry="11" fill="#8FB8DE" stroke="#FFFFFF" stroke-width="6"/>' +
    '<path d="M52 93c5-2 9 2 14 0M68 98c4-1.4 8 1.2 11 0" fill="none" stroke="#DCEBF7" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M97 97c-2-8 0-14 3-18M104 98c-1-7 1-12 4-15" fill="none" stroke="#6B7F4F" stroke-width="3" stroke-linecap="round"/>' +
    '<circle cx="107" cy="85" r="4" fill="#E8A0A0" stroke="#FFFFFF" stroke-width="3"/>' +
    '<circle cx="90" cy="83" r="3.4" fill="#E8C86A" stroke="#FFFFFF" stroke-width="3"/>' +
    '</svg>',
  god: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#FDF3E3"/><ellipse cx="60" cy="106" rx="42" ry="7" fill="#EFE0C4"/><g stroke="#FFFFFF" stroke-width="9" fill="#FFFFFF" stroke-linejoin="round" stroke-linecap="round"><g transform="translate(72,30) scale(1.0)"><circle cx="0" cy="-7" r="16.5" fill="none" stroke="#F0C24B" stroke-width="4"/><circle cx="0" cy="16" r="13.5" fill="#F3C79B"/><path d="M-13.5 16c0-8.6 6-15 13.5-15s13.5 6.4 13.5 15c0 3-.6 5.6-1.6 8-2-5-6-7-11.9-7s-9.9 2-11.9 7c-1-2.4-1.6-5-1.6-8Z" fill="#6B4A32"/><path d="M-9 22c1.5 6 5 9.5 9 9.5s7.5-3.5 9-9.5c-3 2.5-5.6 3.5-9 3.5s-6-1-9-3.5Z" fill="#6B4A32"/><path d="M-12 33h24l6 32c.6 3.4-1.8 5.6-5 5.6h-26c-3.2 0-5.6-2.2-5-5.6Z" fill="#FFFDF8"/><path d="M-6 33c2 12 4 22 6 37 2-15 4-25 6-37Z" fill="#2F63B0"/><ellipse cx="-8" cy="70" rx="7" ry="3.4" fill="#8A6A4E"/><ellipse cx="8" cy="70" rx="7" ry="3.4" fill="#8A6A4E"/></g><g transform="translate(34,46) scale(0.95)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#6B4A32"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#F6D98E"/><path d="M-12 33h24l1 6h-26Z" fill="#E4BE72"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(34,46) scale(0.95)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g><g transform="translate(72,30) scale(1.0)"><circle cx="-4.8" cy="16" r="2.2" fill="#3B2E24"/><circle cx="4.8" cy="16" r="2.2" fill="#3B2E24"/><path d="M-4.5 23c2.8 3 6.2 3 9 0" fill="none" stroke="#3B2E24" stroke-width="2.2" stroke-linecap="round"/></g><path d="M52 66h10" stroke="#F3C79B" stroke-width="5" stroke-linecap="round" fill="none"/></g><g stroke-linejoin="round" stroke-linecap="round"><g transform="translate(72,30) scale(1.0)"><circle cx="0" cy="-7" r="16.5" fill="none" stroke="#F0C24B" stroke-width="4"/><circle cx="0" cy="16" r="13.5" fill="#F3C79B"/><path d="M-13.5 16c0-8.6 6-15 13.5-15s13.5 6.4 13.5 15c0 3-.6 5.6-1.6 8-2-5-6-7-11.9-7s-9.9 2-11.9 7c-1-2.4-1.6-5-1.6-8Z" fill="#6B4A32"/><path d="M-9 22c1.5 6 5 9.5 9 9.5s7.5-3.5 9-9.5c-3 2.5-5.6 3.5-9 3.5s-6-1-9-3.5Z" fill="#6B4A32"/><path d="M-12 33h24l6 32c.6 3.4-1.8 5.6-5 5.6h-26c-3.2 0-5.6-2.2-5-5.6Z" fill="#FFFDF8"/><path d="M-6 33c2 12 4 22 6 37 2-15 4-25 6-37Z" fill="#2F63B0"/><ellipse cx="-8" cy="70" rx="7" ry="3.4" fill="#8A6A4E"/><ellipse cx="8" cy="70" rx="7" ry="3.4" fill="#8A6A4E"/></g><g transform="translate(34,46) scale(0.95)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#6B4A32"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#F6D98E"/><path d="M-12 33h24l1 6h-26Z" fill="#E4BE72"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(34,46) scale(0.95)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g><g transform="translate(72,30) scale(1.0)"><circle cx="-4.8" cy="16" r="2.2" fill="#3B2E24"/><circle cx="4.8" cy="16" r="2.2" fill="#3B2E24"/><path d="M-4.5 23c2.8 3 6.2 3 9 0" fill="none" stroke="#3B2E24" stroke-width="2.2" stroke-linecap="round"/></g><path d="M52 66h10" stroke="#F3C79B" stroke-width="5" stroke-linecap="round" fill="none"/></g></svg>',
  love: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#FDEEF0"/><ellipse cx="60" cy="106" rx="42" ry="7" fill="#F3DCDD"/><g stroke="#FFFFFF" stroke-width="9" fill="#FFFFFF" stroke-linejoin="round" stroke-linecap="round"><g transform="translate(40,40) scale(1.0)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#6B4A32"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#EFA7B6"/><path d="M-12 33h24l1 6h-26Z" fill="#E08C9E"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(40,40) scale(1.0)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g><g transform="translate(80,40) scale(1.0)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#4A3222"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#8FC4E8"/><path d="M-12 33h24l1 6h-26Z" fill="#77AED6"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#6E93B8" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(80,40) scale(1.0)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g><path d="M54 62c-6 4-6 10 0 14M66 62c6 4 6 10 0 14" fill="none" stroke="#F3C79B" stroke-width="6" stroke-linecap="round"/></g><g stroke-linejoin="round" stroke-linecap="round"><g transform="translate(40,40) scale(1.0)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#6B4A32"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#EFA7B6"/><path d="M-12 33h24l1 6h-26Z" fill="#E08C9E"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(40,40) scale(1.0)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g><g transform="translate(80,40) scale(1.0)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#4A3222"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#8FC4E8"/><path d="M-12 33h24l1 6h-26Z" fill="#77AED6"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#6E93B8" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(80,40) scale(1.0)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g><path d="M54 62c-6 4-6 10 0 14M66 62c6 4 6 10 0 14" fill="none" stroke="#F3C79B" stroke-width="6" stroke-linecap="round"/></g></svg>',
  me: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#EDF4FF"/><ellipse cx="60" cy="106" rx="42" ry="7" fill="#DCE6F6"/><g stroke="#FFFFFF" stroke-width="9" fill="#FFFFFF" stroke-linejoin="round" stroke-linecap="round"><g transform="translate(60,32) scale(1.15)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#6B4A32"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#F6D98E"/><path d="M-12 33h24l1 6h-26Z" fill="#E4BE72"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(60,32) scale(1.15)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g><path d="M70 52c-3 5-7 8-11 9" fill="none" stroke="#F3C79B" stroke-width="7" stroke-linecap="round"/><circle cx="57" cy="61" r="4.6" fill="#F3C79B"/></g><g stroke-linejoin="round" stroke-linecap="round"><g transform="translate(60,32) scale(1.15)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#6B4A32"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#F6D98E"/><path d="M-12 33h24l1 6h-26Z" fill="#E4BE72"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(60,32) scale(1.15)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g><path d="M70 52c-3 5-7 8-11 9" fill="none" stroke="#F3C79B" stroke-width="7" stroke-linecap="round"/><circle cx="57" cy="61" r="4.6" fill="#F3C79B"/></g></svg>',
  withyou: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#EFF6EA"/><ellipse cx="60" cy="106" rx="42" ry="7" fill="#DDEAD4"/><g stroke="#FFFFFF" stroke-width="9" fill="#FFFFFF" stroke-linejoin="round" stroke-linecap="round"><g transform="translate(60,32) scale(1.0)"><circle cx="0" cy="-7" r="16.5" fill="none" stroke="#F0C24B" stroke-width="4"/><circle cx="0" cy="16" r="13.5" fill="#F3C79B"/><path d="M-13.5 16c0-8.6 6-15 13.5-15s13.5 6.4 13.5 15c0 3-.6 5.6-1.6 8-2-5-6-7-11.9-7s-9.9 2-11.9 7c-1-2.4-1.6-5-1.6-8Z" fill="#6B4A32"/><path d="M-9 22c1.5 6 5 9.5 9 9.5s7.5-3.5 9-9.5c-3 2.5-5.6 3.5-9 3.5s-6-1-9-3.5Z" fill="#6B4A32"/><path d="M-12 33h24l6 32c.6 3.4-1.8 5.6-5 5.6h-26c-3.2 0-5.6-2.2-5-5.6Z" fill="#FFFDF8"/><path d="M-6 33c2 12 4 22 6 37 2-15 4-25 6-37Z" fill="#2F63B0"/><ellipse cx="-8" cy="70" rx="7" ry="3.4" fill="#8A6A4E"/><ellipse cx="8" cy="70" rx="7" ry="3.4" fill="#8A6A4E"/></g><g transform="translate(60,32) scale(1.0)"><circle cx="-4.8" cy="16" r="2.2" fill="#3B2E24"/><circle cx="4.8" cy="16" r="2.2" fill="#3B2E24"/><path d="M-4.5 23c2.8 3 6.2 3 9 0" fill="none" stroke="#3B2E24" stroke-width="2.2" stroke-linecap="round"/></g><g transform="translate(22,48) scale(0.9)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#6B4A32"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#EFA7B6"/><path d="M-12 33h24l1 6h-26Z" fill="#E08C9E"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(22,48) scale(0.9)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g><g transform="translate(98,48) scale(0.9)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#4A3222"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#9ED08C"/><path d="M-12 33h24l1 6h-26Z" fill="#86BC74"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(98,48) scale(0.9)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g></g><g stroke-linejoin="round" stroke-linecap="round"><g transform="translate(60,32) scale(1.0)"><circle cx="0" cy="-7" r="16.5" fill="none" stroke="#F0C24B" stroke-width="4"/><circle cx="0" cy="16" r="13.5" fill="#F3C79B"/><path d="M-13.5 16c0-8.6 6-15 13.5-15s13.5 6.4 13.5 15c0 3-.6 5.6-1.6 8-2-5-6-7-11.9-7s-9.9 2-11.9 7c-1-2.4-1.6-5-1.6-8Z" fill="#6B4A32"/><path d="M-9 22c1.5 6 5 9.5 9 9.5s7.5-3.5 9-9.5c-3 2.5-5.6 3.5-9 3.5s-6-1-9-3.5Z" fill="#6B4A32"/><path d="M-12 33h24l6 32c.6 3.4-1.8 5.6-5 5.6h-26c-3.2 0-5.6-2.2-5-5.6Z" fill="#FFFDF8"/><path d="M-6 33c2 12 4 22 6 37 2-15 4-25 6-37Z" fill="#2F63B0"/><ellipse cx="-8" cy="70" rx="7" ry="3.4" fill="#8A6A4E"/><ellipse cx="8" cy="70" rx="7" ry="3.4" fill="#8A6A4E"/></g><g transform="translate(60,32) scale(1.0)"><circle cx="-4.8" cy="16" r="2.2" fill="#3B2E24"/><circle cx="4.8" cy="16" r="2.2" fill="#3B2E24"/><path d="M-4.5 23c2.8 3 6.2 3 9 0" fill="none" stroke="#3B2E24" stroke-width="2.2" stroke-linecap="round"/></g><g transform="translate(22,48) scale(0.9)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#6B4A32"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#EFA7B6"/><path d="M-12 33h24l1 6h-26Z" fill="#E08C9E"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(22,48) scale(0.9)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g><g transform="translate(98,48) scale(0.9)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#4A3222"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#9ED08C"/><path d="M-12 33h24l1 6h-26Z" fill="#86BC74"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(98,48) scale(0.9)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g></g></svg>',
  all: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#FFF6E6"/><ellipse cx="60" cy="106" rx="42" ry="7" fill="#F0E3C8"/><g stroke="#FFFFFF" stroke-width="9" fill="#FFFFFF" stroke-linejoin="round" stroke-linecap="round"><g transform="translate(26,46) scale(0.88)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#6B4A32"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#EFA7B6"/><path d="M-12 33h24l1 6h-26Z" fill="#E08C9E"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(26,46) scale(0.88)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g><g transform="translate(60,40) scale(1.0)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#6B4A32"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#F6D98E"/><path d="M-12 33h24l1 6h-26Z" fill="#E4BE72"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(60,40) scale(1.0)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g><g transform="translate(94,46) scale(0.88)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#4A3222"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#9ED08C"/><path d="M-12 33h24l1 6h-26Z" fill="#86BC74"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(94,46) scale(0.88)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g></g><g stroke-linejoin="round" stroke-linecap="round"><g transform="translate(26,46) scale(0.88)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#6B4A32"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#EFA7B6"/><path d="M-12 33h24l1 6h-26Z" fill="#E08C9E"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(26,46) scale(0.88)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g><g transform="translate(60,40) scale(1.0)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#6B4A32"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#F6D98E"/><path d="M-12 33h24l1 6h-26Z" fill="#E4BE72"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(60,40) scale(1.0)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g><g transform="translate(94,46) scale(0.88)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#4A3222"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#9ED08C"/><path d="M-12 33h24l1 6h-26Z" fill="#86BC74"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(94,46) scale(0.88)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g></g></svg>',
  days: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#E9F3FF"/><ellipse cx="60" cy="106" rx="42" ry="7" fill="#D8E4F2"/><g stroke="#FFFFFF" stroke-width="9" fill="#FFFFFF" stroke-linejoin="round" stroke-linecap="round"><rect x="52" y="16" width="58" height="62" rx="6" fill="#CFE6FB"/><rect x="52" y="16" width="58" height="62" rx="6" fill="none" stroke="#E3C79A" stroke-width="6"/><path d="M81 16v62M52 47h58" stroke="#E3C79A" stroke-width="4"/><circle cx="66" cy="33" r="9" fill="#F7C64B"/><path d="M95 27a8 8 0 1 0 6 13 10 10 0 0 1-6-13Z" fill="#FDF6E3" stroke="#E8D7B4" stroke-width="2"/><g transform="translate(28,44) scale(1.0)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#6B4A32"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#8FC4E8"/><path d="M-12 33h24l1 6h-26Z" fill="#77AED6"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(28,44) scale(1.0)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g><circle cx="41" cy="59" r="4.5" fill="#F3C79B"/></g><g stroke-linejoin="round" stroke-linecap="round"><rect x="52" y="16" width="58" height="62" rx="6" fill="#CFE6FB"/><rect x="52" y="16" width="58" height="62" rx="6" fill="none" stroke="#E3C79A" stroke-width="6"/><path d="M81 16v62M52 47h58" stroke="#E3C79A" stroke-width="4"/><circle cx="66" cy="33" r="9" fill="#F7C64B"/><path d="M95 27a8 8 0 1 0 6 13 10 10 0 0 1-6-13Z" fill="#FDF6E3" stroke="#E8D7B4" stroke-width="2"/><g transform="translate(28,44) scale(1.0)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#6B4A32"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#8FC4E8"/><path d="M-12 33h24l1 6h-26Z" fill="#77AED6"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(28,44) scale(1.0)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g><circle cx="41" cy="59" r="4.5" fill="#F3C79B"/></g></svg>',
  lord: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#F2F7E9"/><ellipse cx="60" cy="106" rx="42" ry="7" fill="#E0EBD2"/><g stroke="#FFFFFF" stroke-width="9" fill="#FFFFFF" stroke-linejoin="round" stroke-linecap="round"><g transform="translate(70,28) scale(1.0)"><circle cx="0" cy="-7" r="16.5" fill="none" stroke="#F0C24B" stroke-width="4"/><circle cx="0" cy="16" r="13.5" fill="#F3C79B"/><path d="M-13.5 16c0-8.6 6-15 13.5-15s13.5 6.4 13.5 15c0 3-.6 5.6-1.6 8-2-5-6-7-11.9-7s-9.9 2-11.9 7c-1-2.4-1.6-5-1.6-8Z" fill="#6B4A32"/><path d="M-9 22c1.5 6 5 9.5 9 9.5s7.5-3.5 9-9.5c-3 2.5-5.6 3.5-9 3.5s-6-1-9-3.5Z" fill="#6B4A32"/><path d="M-12 33h24l6 32c.6 3.4-1.8 5.6-5 5.6h-26c-3.2 0-5.6-2.2-5-5.6Z" fill="#FFFDF8"/><path d="M-6 33c2 12 4 22 6 37 2-15 4-25 6-37Z" fill="#8C9A5B"/><ellipse cx="-8" cy="70" rx="7" ry="3.4" fill="#8A6A4E"/><ellipse cx="8" cy="70" rx="7" ry="3.4" fill="#8A6A4E"/></g><g transform="translate(70,28) scale(1.0)"><circle cx="-4.8" cy="16" r="2.2" fill="#3B2E24"/><circle cx="4.8" cy="16" r="2.2" fill="#3B2E24"/><path d="M-4.5 23c2.8 3 6.2 3 9 0" fill="none" stroke="#3B2E24" stroke-width="2.2" stroke-linecap="round"/></g><path d="M88 54c5 2 8 6 9 11" fill="none" stroke="#F3C79B" stroke-width="7" stroke-linecap="round"/><path d="M99 74V42c0-8 4-13 9-14" fill="none" stroke="#B0803F" stroke-width="5" stroke-linecap="round"/><ellipse cx="40" cy="86" rx="17" ry="12.5" fill="#FFFDF6" stroke="#DCCDB0" stroke-width="2.5"/><circle cx="30" cy="76" r="8.5" fill="#FFFDF6" stroke="#DCCDB0" stroke-width="2.5"/><ellipse cx="22" cy="74" rx="4" ry="2.6" fill="#E8DCC4" stroke="#DCCDB0" stroke-width="1.6"/><circle cx="27" cy="75" r="1.7" fill="#3B2E24"/><circle cx="34" cy="75" r="1.7" fill="#3B2E24"/><path d="M28 80c1.8 1.8 3.6 1.8 5.4 0" fill="none" stroke="#3B2E24" stroke-width="1.7" stroke-linecap="round"/><path d="M34 97v6M47 97v6" stroke="#B08B62" stroke-width="4.5" stroke-linecap="round" fill="none"/></g><g stroke-linejoin="round" stroke-linecap="round"><g transform="translate(70,28) scale(1.0)"><circle cx="0" cy="-7" r="16.5" fill="none" stroke="#F0C24B" stroke-width="4"/><circle cx="0" cy="16" r="13.5" fill="#F3C79B"/><path d="M-13.5 16c0-8.6 6-15 13.5-15s13.5 6.4 13.5 15c0 3-.6 5.6-1.6 8-2-5-6-7-11.9-7s-9.9 2-11.9 7c-1-2.4-1.6-5-1.6-8Z" fill="#6B4A32"/><path d="M-9 22c1.5 6 5 9.5 9 9.5s7.5-3.5 9-9.5c-3 2.5-5.6 3.5-9 3.5s-6-1-9-3.5Z" fill="#6B4A32"/><path d="M-12 33h24l6 32c.6 3.4-1.8 5.6-5 5.6h-26c-3.2 0-5.6-2.2-5-5.6Z" fill="#FFFDF8"/><path d="M-6 33c2 12 4 22 6 37 2-15 4-25 6-37Z" fill="#8C9A5B"/><ellipse cx="-8" cy="70" rx="7" ry="3.4" fill="#8A6A4E"/><ellipse cx="8" cy="70" rx="7" ry="3.4" fill="#8A6A4E"/></g><g transform="translate(70,28) scale(1.0)"><circle cx="-4.8" cy="16" r="2.2" fill="#3B2E24"/><circle cx="4.8" cy="16" r="2.2" fill="#3B2E24"/><path d="M-4.5 23c2.8 3 6.2 3 9 0" fill="none" stroke="#3B2E24" stroke-width="2.2" stroke-linecap="round"/></g><path d="M88 54c5 2 8 6 9 11" fill="none" stroke="#F3C79B" stroke-width="7" stroke-linecap="round"/><path d="M99 74V42c0-8 4-13 9-14" fill="none" stroke="#B0803F" stroke-width="5" stroke-linecap="round"/><ellipse cx="40" cy="86" rx="17" ry="12.5" fill="#FFFDF6" stroke="#DCCDB0" stroke-width="2.5"/><circle cx="30" cy="76" r="8.5" fill="#FFFDF6" stroke="#DCCDB0" stroke-width="2.5"/><ellipse cx="22" cy="74" rx="4" ry="2.6" fill="#E8DCC4" stroke="#DCCDB0" stroke-width="1.6"/><circle cx="27" cy="75" r="1.7" fill="#3B2E24"/><circle cx="34" cy="75" r="1.7" fill="#3B2E24"/><path d="M28 80c1.8 1.8 3.6 1.8 5.4 0" fill="none" stroke="#3B2E24" stroke-width="1.7" stroke-linecap="round"/><path d="M34 97v6M47 97v6" stroke="#B08B62" stroke-width="4.5" stroke-linecap="round" fill="none"/></g></svg>',
  so: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#FBF1E4"/><ellipse cx="60" cy="106" rx="42" ry="7" fill="#EFDFC7"/><g stroke="#FFFFFF" stroke-width="9" fill="#FFFFFF" stroke-linejoin="round" stroke-linecap="round"><g transform="translate(60,26) scale(1.05)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#6B4A32"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#F6D98E"/><path d="M-12 33h24l1 6h-26Z" fill="#E4BE72"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(60,26) scale(1.05)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g><path d="M44 60c-4 8-2 14 4 18M76 60c4 8 2 14-4 18" fill="none" stroke="#F3C79B" stroke-width="7" stroke-linecap="round"/><circle cx="49" cy="78" r="7.5" fill="#F0C98A"/><circle cx="60" cy="75" r="8.5" fill="#F5D69B"/><circle cx="71" cy="78" r="7" fill="#F0C98A"/><path d="M40 84h40l-5 18c-.6 2.4-2.6 4-5 4H50c-2.4 0-4.4-1.6-5-4Z" fill="#C99A5E" stroke="#A9762F" stroke-width="2"/><path d="M40 84h40l-1.4 5H41.4Z" fill="#B0803F"/></g><g stroke-linejoin="round" stroke-linecap="round"><g transform="translate(60,26) scale(1.05)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#6B4A32"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#F6D98E"/><path d="M-12 33h24l1 6h-26Z" fill="#E4BE72"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(60,26) scale(1.05)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g><path d="M44 60c-4 8-2 14 4 18M76 60c4 8 2 14-4 18" fill="none" stroke="#F3C79B" stroke-width="7" stroke-linecap="round"/><circle cx="49" cy="78" r="7.5" fill="#F0C98A"/><circle cx="60" cy="75" r="8.5" fill="#F5D69B"/><circle cx="71" cy="78" r="7" fill="#F0C98A"/><path d="M40 84h40l-5 18c-.6 2.4-2.6 4-5 4H50c-2.4 0-4.4-1.6-5-4Z" fill="#C99A5E" stroke="#A9762F" stroke-width="2"/><path d="M40 84h40l-1.4 5H41.4Z" fill="#B0803F"/></g></svg>',
  fear: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#DEE8F7"/><ellipse cx="60" cy="106" rx="42" ry="7" fill="#CBD8EC"/><g stroke="#FFFFFF" stroke-width="9" fill="#FFFFFF" stroke-linejoin="round" stroke-linecap="round"><circle cx="96" cy="26" r="11" fill="#FDF6E3" stroke="#E8D7B4" stroke-width="2"/><path d="M80 30a8 8 0 1 0 6 12 10 10 0 0 1-6-12Z" fill="#F2EAD6"/><circle cx="24" cy="30" r="2" fill="#F7C64B"/><circle cx="40" cy="20" r="1.6" fill="#F7C64B"/><g transform="translate(52,38) scale(1.0)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#6B4A32"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#8FC4E8"/><path d="M-12 33h24l1 6h-26Z" fill="#77AED6"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(52,38) scale(1.0)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g><path d="M66 62c4 2 6 6 6 10" fill="none" stroke="#F3C79B" stroke-width="7" stroke-linecap="round"/><path d="M70 70h14l-2 18H72Z" fill="#F7C64B" stroke="#D9A22E" stroke-width="2"/><path d="M72 68h10v4H72Z" fill="#C99A5E"/><circle cx="77" cy="80" r="5" fill="#FFF3C9"/></g><g stroke-linejoin="round" stroke-linecap="round"><circle cx="96" cy="26" r="11" fill="#FDF6E3" stroke="#E8D7B4" stroke-width="2"/><path d="M80 30a8 8 0 1 0 6 12 10 10 0 0 1-6-12Z" fill="#F2EAD6"/><circle cx="24" cy="30" r="2" fill="#F7C64B"/><circle cx="40" cy="20" r="1.6" fill="#F7C64B"/><g transform="translate(52,38) scale(1.0)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#6B4A32"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#8FC4E8"/><path d="M-12 33h24l1 6h-26Z" fill="#77AED6"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(52,38) scale(1.0)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g><path d="M66 62c4 2 6 6 6 10" fill="none" stroke="#F3C79B" stroke-width="7" stroke-linecap="round"/><path d="M70 70h14l-2 18H72Z" fill="#F7C64B" stroke="#D9A22E" stroke-width="2"/><path d="M72 68h10v4H72Z" fill="#C99A5E"/><circle cx="77" cy="80" r="5" fill="#FFF3C9"/></g></svg>',
  with: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#F4F1E6"/><ellipse cx="60" cy="106" rx="42" ry="7" fill="#E5DFC9"/><g stroke="#FFFFFF" stroke-width="9" fill="#FFFFFF" stroke-linejoin="round" stroke-linecap="round"><g transform="translate(76,28) scale(1.0)"><circle cx="0" cy="-7" r="16.5" fill="none" stroke="#F0C24B" stroke-width="4"/><circle cx="0" cy="16" r="13.5" fill="#F3C79B"/><path d="M-13.5 16c0-8.6 6-15 13.5-15s13.5 6.4 13.5 15c0 3-.6 5.6-1.6 8-2-5-6-7-11.9-7s-9.9 2-11.9 7c-1-2.4-1.6-5-1.6-8Z" fill="#6B4A32"/><path d="M-9 22c1.5 6 5 9.5 9 9.5s7.5-3.5 9-9.5c-3 2.5-5.6 3.5-9 3.5s-6-1-9-3.5Z" fill="#6B4A32"/><path d="M-12 33h24l6 32c.6 3.4-1.8 5.6-5 5.6h-26c-3.2 0-5.6-2.2-5-5.6Z" fill="#FFFDF8"/><path d="M-6 33c2 12 4 22 6 37 2-15 4-25 6-37Z" fill="#2F63B0"/><ellipse cx="-8" cy="70" rx="7" ry="3.4" fill="#8A6A4E"/><ellipse cx="8" cy="70" rx="7" ry="3.4" fill="#8A6A4E"/></g><g transform="translate(76,28) scale(1.0)"><circle cx="-4.8" cy="16" r="2.2" fill="#3B2E24"/><circle cx="4.8" cy="16" r="2.2" fill="#3B2E24"/><path d="M-4.5 23c2.8 3 6.2 3 9 0" fill="none" stroke="#3B2E24" stroke-width="2.2" stroke-linecap="round"/></g><g transform="translate(38,46) scale(0.95)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#6B4A32"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#F6D98E"/><path d="M-12 33h24l1 6h-26Z" fill="#E4BE72"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(38,46) scale(0.95)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g><path d="M56 60c6 2 10 6 12 11" fill="none" stroke="#F3C79B" stroke-width="7" stroke-linecap="round"/><circle cx="70" cy="74" r="4.6" fill="#F3C79B"/></g><g stroke-linejoin="round" stroke-linecap="round"><g transform="translate(76,28) scale(1.0)"><circle cx="0" cy="-7" r="16.5" fill="none" stroke="#F0C24B" stroke-width="4"/><circle cx="0" cy="16" r="13.5" fill="#F3C79B"/><path d="M-13.5 16c0-8.6 6-15 13.5-15s13.5 6.4 13.5 15c0 3-.6 5.6-1.6 8-2-5-6-7-11.9-7s-9.9 2-11.9 7c-1-2.4-1.6-5-1.6-8Z" fill="#6B4A32"/><path d="M-9 22c1.5 6 5 9.5 9 9.5s7.5-3.5 9-9.5c-3 2.5-5.6 3.5-9 3.5s-6-1-9-3.5Z" fill="#6B4A32"/><path d="M-12 33h24l6 32c.6 3.4-1.8 5.6-5 5.6h-26c-3.2 0-5.6-2.2-5-5.6Z" fill="#FFFDF8"/><path d="M-6 33c2 12 4 22 6 37 2-15 4-25 6-37Z" fill="#2F63B0"/><ellipse cx="-8" cy="70" rx="7" ry="3.4" fill="#8A6A4E"/><ellipse cx="8" cy="70" rx="7" ry="3.4" fill="#8A6A4E"/></g><g transform="translate(76,28) scale(1.0)"><circle cx="-4.8" cy="16" r="2.2" fill="#3B2E24"/><circle cx="4.8" cy="16" r="2.2" fill="#3B2E24"/><path d="M-4.5 23c2.8 3 6.2 3 9 0" fill="none" stroke="#3B2E24" stroke-width="2.2" stroke-linecap="round"/></g><g transform="translate(38,46) scale(0.95)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#6B4A32"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#F6D98E"/><path d="M-12 33h24l1 6h-26Z" fill="#E4BE72"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(38,46) scale(0.95)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g><path d="M56 60c6 2 10 6 12 11" fill="none" stroke="#F3C79B" stroke-width="7" stroke-linecap="round"/><circle cx="70" cy="74" r="4.6" fill="#F3C79B"/></g></svg>',
  no: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#FBEFE4"/><ellipse cx="60" cy="106" rx="42" ry="7" fill="#EFDCC8"/><g stroke="#FFFFFF" stroke-width="9" fill="#FFFFFF" stroke-linejoin="round" stroke-linecap="round"><g transform="translate(60,34) scale(1.15)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#6B4A32"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#EFA7B6"/><path d="M-12 33h24l1 6h-26Z" fill="#E08C9E"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(60,34) scale(1.15)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g><path d="M72 56c5 3 7 8 6 13" fill="none" stroke="#F3C79B" stroke-width="7" stroke-linecap="round"/><circle cx="79" cy="74" r="5" fill="#F3C79B"/><path d="M92 44c4 4 4 10 0 14M99 40c6 6 6 16 0 22" fill="none" stroke="#C9A26B" stroke-width="3" stroke-linecap="round"/></g><g stroke-linejoin="round" stroke-linecap="round"><g transform="translate(60,34) scale(1.15)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#6B4A32"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#EFA7B6"/><path d="M-12 33h24l1 6h-26Z" fill="#E08C9E"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(60,34) scale(1.15)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g><path d="M72 56c5 3 7 8 6 13" fill="none" stroke="#F3C79B" stroke-width="7" stroke-linecap="round"/><circle cx="79" cy="74" r="5" fill="#F3C79B"/><path d="M92 44c4 4 4 10 0 14M99 40c6 6 6 16 0 22" fill="none" stroke="#C9A26B" stroke-width="3" stroke-linecap="round"/></g></svg>',
  fall: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#F1F6E7"/><ellipse cx="60" cy="106" rx="42" ry="7" fill="#DFEAD0"/><g stroke="#FFFFFF" stroke-width="9" fill="#FFFFFF" stroke-linejoin="round" stroke-linecap="round"><path d="M24 18h34" stroke="#8C9A5B" stroke-width="5" stroke-linecap="round"/><path d="M40 18c-2 12 4 20 14 22" fill="none" stroke="#8C9A5B" stroke-width="4" stroke-linecap="round"/><path d="M70 44c8-6 16-2 18 6s-4 14-12 12-12-12-6-18Z" fill="#9ED08C" stroke="#7BAE69" stroke-width="2"/><path d="M72 58l14-10" stroke="#7BAE69" stroke-width="2.4" stroke-linecap="round"/><g transform="translate(40,54) scale(0.95)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#6B4A32"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#8FC4E8"/><path d="M-12 33h24l1 6h-26Z" fill="#77AED6"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(40,54) scale(0.95)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g><path d="M52 74c4 4 8 4 12 0" fill="none" stroke="#F3C79B" stroke-width="7" stroke-linecap="round"/></g><g stroke-linejoin="round" stroke-linecap="round"><path d="M24 18h34" stroke="#8C9A5B" stroke-width="5" stroke-linecap="round"/><path d="M40 18c-2 12 4 20 14 22" fill="none" stroke="#8C9A5B" stroke-width="4" stroke-linecap="round"/><path d="M70 44c8-6 16-2 18 6s-4 14-12 12-12-12-6-18Z" fill="#9ED08C" stroke="#7BAE69" stroke-width="2"/><path d="M72 58l14-10" stroke="#7BAE69" stroke-width="2.4" stroke-linecap="round"/><g transform="translate(40,54) scale(0.95)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#6B4A32"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#8FC4E8"/><path d="M-12 33h24l1 6h-26Z" fill="#77AED6"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(40,54) scale(0.95)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g><path d="M52 74c4 4 8 4 12 0" fill="none" stroke="#F3C79B" stroke-width="7" stroke-linecap="round"/></g></svg>',
  forever: '<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#FFF6E4"/><ellipse cx="60" cy="106" rx="42" ry="7" fill="#EFE0C2"/><g stroke="#FFFFFF" stroke-width="9" fill="#FFFFFF" stroke-linejoin="round" stroke-linecap="round"><circle cx="60" cy="30" r="13" fill="#F7C64B"/><path d="M8 78c14-10 30-14 52-14s38 4 52 14Z" fill="#DCE6C8"/><path d="M14 88c16-8 30-11 46-11s30 3 46 11Z" fill="#CBD9B4"/><path d="M56 74h8l6 16h-20Z" fill="#E8D9B6"/><g transform="translate(60,40) scale(1.0)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#6B4A32"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#EFA7B6"/><path d="M-12 33h24l1 6h-26Z" fill="#E08C9E"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(60,40) scale(1.0)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g></g><g stroke-linejoin="round" stroke-linecap="round"><circle cx="60" cy="30" r="13" fill="#F7C64B"/><path d="M8 78c14-10 30-14 52-14s38 4 52 14Z" fill="#DCE6C8"/><path d="M14 88c16-8 30-11 46-11s30 3 46 11Z" fill="#CBD9B4"/><path d="M56 74h8l6 16h-20Z" fill="#E8D9B6"/><g transform="translate(60,40) scale(1.0)"><circle cx="0" cy="15" r="13" fill="#F3C79B"/><path d="M-13 14c0-8 6-14 13-14s13 6 13 14c-4-4-8-5-13-5s-9 1-13 5Z" fill="#6B4A32"/><path d="M-12 27h24l3 23c.4 3-1.6 5-4.6 5h-20.8c-3 0-5-2-4.6-5Z" fill="#EFA7B6"/><path d="M-12 33h24l1 6h-26Z" fill="#E08C9E"/><path d="M-8 55v7M8 55v7" fill="none" stroke="#C9A26B" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/><ellipse cx="8" cy="63" rx="6" ry="3.2" fill="#8A6A4E"/></g><g transform="translate(60,40) scale(1.0)"><circle cx="-4.6" cy="15" r="2.1" fill="#3B2E24"/><circle cx="4.6" cy="15" r="2.1" fill="#3B2E24"/><path d="M-4 21c2.6 2.8 5.4 2.8 8 0" fill="none" stroke="#3B2E24" stroke-width="2.1" stroke-linecap="round"/><circle cx="-9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/><circle cx="9.4" cy="19" r="2.3" fill="#F2A9A0" opacity=".7"/></g></g></svg>',
};

/* صلاة النوم كاملة — نص حرفي من الأجبية (st-takla.org)، ٢٧ قسم */
const NOM = [
 {
  "h": "مقدمة كل ساعة",
  "p": [
   "باسم الآب والابن والروح القدس",
   "الإله الواحد آمين.",
   "يا رب ارحم. يا رب ارحم. يا رب بارك. آمين.",
   "المجد للآب والابن والروح القدس الآن وكل أوان وإلى دهر الدهور آمين."
  ]
 },
 {
  "h": "الصلاة الربانية",
  "p": [
   "اللهم اجعلنا مستحقين أن نقول بشكر:",
   "أبانا الذي في السموات. ليتقدس اسمك. ليأت ملكوتك. لتكن مشيئتك. كما في السماء كذلك على الأرض. خبزنا الذي للغد أعطنا اليوم. وأغفر لنا ذنوبنا كما نغفر نحن أيضا للمذنبين إلينا. ولا تدخلنا في تجربة. لكن نجنا من الشرير. بالمسيح يسوع ربنا لأن لك الملك والقوة والمجد إلى الأبد. آمين."
  ]
 },
 {
  "h": "صلاة الشكر",
  "p": [
   "فلنشكر صانع الخيرات الرحوم الله، أبا ربنا وإلهنا ومخلصنا يسوع المسيح، لأنه سترنا وأعاننا، وحفظنا، وقبلنا إليه وأشفق علينا وعضدنا، وأتى بنا إلى هذه الساعة. هو أيضا فلنسأله أن يحفظنا في هذا اليوم المقدس وكل أيام حياتنا بكل سلام. الضابط الكل الرب إلهنا.",
   "أيها السيد الإله ضابط الكل أبو ربنا وإلهنا ومخلصنا يسوع المسيح، نشكرك على كل حال ومن أجل كل حال، وفى كل حال، لأنك سترتنا، وأعنتنا، وحفظتنا، وقبلتنا إليك، وأشفقت علينا، وعضدتنا، وأتيت بنا إلى هذه الساعة.",
   "من أجل هذا نسأل ونطلب من صلاحك يا محب البشر، امنحنا أن نكمل هذا اليوم المقدس وكل أيام حياتنا بكل سلام مع خوفك. كل حسد، وكل تجربة وكل فعل الشيطان ومؤامرة الناس الأشرار، وقيام الأعداء الخفيين والظاهريين، انزعها عنا وعن سائر شعبك، وعن موضعك المقدس هذا. أما الصالحات والنافعات فارزقنا إياها. لأنك أنت الذي أعطيتنا السلطان أن ندوس الحيات والعقارب وكل قوة العدو. ولا تدخلنا في تجربة، لكن نجنا من الشرير.",
   "بالنعمة والرأفات ومحبة البشر اللواتي لابنك الوحيد ربنا وإلهنا ومخلصنا يسوع المسيح. هذا الذي من قبله المجد والإكرام والعزة والسجود تليق بك معه مع الروح القدس المحيي المساوي لك الآن وكل أوان وإلى دهر الدهور آمين."
  ]
 },
 {
  "h": "المزمور الخمسون",
  "p": [
   "ارحمني يا الله كعظيم رحمتك، ومثل كثرة رأفتك تمحو إثمي. اغسلني كثيرا من إثمي ومن خطيتي طهرني، لأني أنا عارف بإثمي وخطيتي أمامي في كل حين. لك وحدك أخطأت، والشر قدامك صنعت. لكي تتبرر في أقوالك. وتغلب إذا حوكمتُ. لأني هاأنذا بالإثم حبل بي، وبالخطايا ولدتني أمي. لأنك هكذا قد أحببت الحق، إذ أوضحت لي غوامض حكمتك ومستوراتها. تنضح على بزوفاك فأطهر، تغسلني فأبيض أكثر من الثلج. تسمعني سرورا وفرحا، فتبتهج عظامي المنسحقة. اصرف وجهك عن خطاياي، وامح كل آثامي. قلبا نقيا اخلق في يا الله، وروحا مستقيما جدده في أحشائي. لا تطرحني من قدام وجهك وروحك القدوس لا تنزعه منى. امنحني بهجة خلاصك، وبروح رئاسي عضدني فأعلم الأثمة طرقك والمنافقون إليك يرجعون، نجني من الدماء يا الله إله خلاصي، فيبتهج لساني بعدلك. يا رب افتح شفتي، فيخبر فمي بتسبيحك. لأنك لو آثرت الذبيحة لكنت الآن أعطي، ولكنك لا تسر بالمحرقات، فالذبيحة لله روح منسحق. القلب المنكسر والمتواضع لا يرذله الله، أنعم يا رب بمسرتك على صهيون، ولتبن أسوار أورشليم. حينئذ تسر بذبائح البر قربانا ومحرقات ويقربون على مذابحك العجول. هلليلويا."
  ]
 },
 {
  "h": "بدء الصلاة",
  "p": [
   "تسبحة النوم من هذا اليوم المبارك أقدمها للمسيح ملكي والهي وأرجوه أن يغفر لي خطاياي."
  ]
 },
 {
  "h": "(1) المزمور المائة والتاسع والعشرون",
  "p": [
   "من الأعماق صرخت إليك يا رب، يا رب استمع صوتي. لتكن أذناك مصغيتين إلى صوت تضرعي. إن كنت للآثام راصدا يا رب، يا رب من يثبت لأن من عندك المغفرة. من أجل اسمك صبرْتُ لك يا رب، صبرَتْ نفسي لناموسك. انتظرت نفسي الرب من محرس الصبح إلى الليل. من محرس الصبح فلينتظر إسرائيل الرب. لأن الرحمة من عند الرب. عظيم هو خلاصه وهو يفتدي إسرائيل من كل آثامه هلليلويا."
  ]
 },
 {
  "h": "(2) المزمور المائة والثلاثون",
  "p": [
   "يا رب لم يرتفع قلبي، ولم تستعلِ عيناي، ولم أسلك في العظائم ولا في العجائب التي هي أعلى مني. فان كنت لم أتضع لكن رفعت صوتي مثل الفطيم من اللبن على أمه، كذلك المجازاة على نفسي. فليتكل إسرائيل على الرب من الآن والى الأبد هلليلويا."
  ]
 },
 {
  "h": "(3) المزمور المائة والحادي والثلاثون",
  "p": [
   "اذكر يا رب داود وكل دعته، كيف أقسم للرب ونذر لإله يعقوب: إني لا أدخل إلى مسكن بيتي، ولا أصعد على سرير فراشي، ولا أعطى لعيني نوما، ولا لأجفاني نعاسا، ولا راحة لصدغيَّ، إلى أن أجد موضعا للرب ومسكنا لإله يعقوبَ. ها قد سمعنا به في افراته ووجدناه في موضع الغابة. فلندخل إلى مساكنه ونسجد في الموضع الذي فيه استقرت قدماه.",
   "قم يا رب إلى راحتك أنت وتابوت موضع قدسك. كهنتك يلبسون البر وأبرارك يبتهجون. من أجل داود عبدك لا ترد وجهك عن مسيحك. حلف الرب لداود حقا ولا يخلف: لأجعَلنَّ من ثمرة بطنك على كرسيك. إن حفظ بنوك عهدي وشهاداتي التي أعلمهم إياها، فبنوهم أيضا يجلسون إلى الأبد على كرسيك. لأن الرب اختار صهيون ورضيها مسكنًا له. هذا هو موضع راحتي إلى أبد الأبد، ههنا أسكن لأني أردته. لصيدها أبارك بركة، لمساكينها أشبع خبزا، لكهنتها ألبس الخلاص وأبرارها يبتهجون ابتهاجا. هناك أقيم قرنا لداود. هيأتُ سراجا لمسيحي. لأعدائه ألبس الخزي وعليه يزهر قدسي هلليلويا."
  ]
 },
 {
  "h": "(4) المزمور المائة والثاني والثلاثون",
  "p": [
   "هوذا ما أحسن وما أحلي أن يسكن الاخوة معا. كالطيب الكائن على الرأس الذي ينزل على اللحية، لحية هارون النازلة على جيب قميصه. ومثل ندى حرمون المنحدر على جبل صهيون. لأن هناك أمر الرب بالبركة والحياة إلى الأبد هلليلويا."
  ]
 },
 {
  "h": "(5) المزمور المائة والثالث والثلاثون",
  "p": [
   "ها باركوا الربَّ يا عبيدَ الرب، القائمين في بيت الرب في ديار إلهنا. في الليالي ارفعوا أيديكم إلى القدس وباركوا الرب. يبارككم الرب من صهيون الذي خلق السماء والأرض هلليلويا."
  ]
 },
 {
  "h": "(6) المزمور المائة والسادس والثلاثون",
  "p": [
   "على أنهار بابل هناك جلسنا، فبكينا عندما تذكرنا صهيون. على الصفصاف في وسطها علقنا قيثاراتنا، لأنه هناك سألنا الذين سبونا أقوالَ التسبيح. والذين استاقونا إلى هناك قالوا: سبحوا لنا تسبحة من تسابيح صهيون.",
   "كيف نسبِّح تسبحة الرب في أرض غريبة. إن نسيتك يا أورشليم أنسَ يميني، ويلتصق لساني بحنكي إن لم أذكرك، إن لم أفضل أورشليم في ابتداء فرحي.",
   "اذكر يا رب بني أدوم في يوم أورشليم القائلين: انقضوا انقضوا حتى الأساس منها. يا بنت بابل الشقية طوبى لمن يكافئك مكافأتك التي جازيتينا. طوبى لمن يمسك أطفالك ويدفنهم عند الصخرة هلليلويا."
  ]
 },
 {
  "h": "(7) المزمور المائة والسابع والثلاثون",
  "p": [
   "أعترف لك يا رب من كل قلبي لأنك استمعت كل كلمات فمي. أمام الملائكة أرتل لك وأسجد قدام هيكلك المقدس، وأعترف لاسمك على رحمتك وحقك، لأنك قد عظمت اسمك القدوس على الكل. اليوم الذي أدعوك فيه أجبني بسرعة. تكثر التطلع على نفسي بقوة.",
   "فليعترف لك يا رب كل ملوك الأرض. لأنهم قد سمعوا سائر كلمات فمك وليسبحوا في طرق الرب. لأن مجد الرب عظيم لأن الرب عال ويعاين المتواضعات والكائنات يعرفها من بعد. إن سلكت في وسط الشدة فإنك تحييني. على رجز الأعداء مددت يدك وخلصتني يمينك. الرب يجازي عني، يا رب رحمتك دائمة إلى الأبد. أعمال يديك يا رب لا تتركها هلليلويا."
  ]
 },
 {
  "h": "(8) المزمور المائة والأربعون",
  "p": [
   "يا رب إليك صرخت فاستمع لي. أنصت إلى صوت تضرعي، إذا ما صرختُ إليك. لتستقم صلاتي كالبخور قدامك. وليكن رفع يدي كذبيحة مسائية. ضع يا رب حافظا لفمي، وبابا حصينا لشفتي. ولا تمل قلبي إلى كلام الشر، فيتعلل بعلل في الخطايا مع أناس فاعلي الإثم، ولا أتفق مع مختاريهم. فليؤدبني الصديق برحمة ويوبخني. أما زيت الخاطئ فلا يدهن رأسي، لأن صلاتي أيضا بمسرة. قد ابتُلِع أقوياؤهم عند الصخرة، يسمعون كلماتي لأنهم استلذوا. مثل شحم الأرض انشقوا على الأرض. تبددت عظامهم عند الجحيم، لأن عيوننا إليك يا رب، يا رب عليك توكلت فلا تقتل نفسي. احفظني من الفخ الذي قد نصبوه لي. ومن شكوك فاعلي الإثم. يسقط الخطاة في شبكتهم، وأكون أنا وحدي حتى يجوزَ الإثم هلليلويا"
  ]
 },
 {
  "h": "(9) المزمور المائة والحادي والأربعون",
  "p": [
   "بصوتي إلى الرب صرختُ، بصوتي إلى الرب تضرعتُ. أسكب أمامه توسلي. أبث لديه ضيقي، عند فناء روحي مني وأنت علمتَ سبلي. في الطريق التي أسلك أخفوا لي فخا، تأملت عن اليمين وأبصرت فلم يكن من يعرفني. ضاع المهرب مني وليس من يسأل عن نفسي. فصرختُ إليك يا رب وقلت: أنت هو رجائي وحظي في أرض الأحياء. أنصت إلى طلبتي فإنني قد تذللتُ جدا. نجني من الذين يضطهدونني لأنهم قد اعتزوا أكثر مني. أخرج من الحبس نفسي، لكي أشكر اسمك يا رب. إياي ينتظر الصديقون حتى تجازيني هلليلويا."
  ]
 },
 {
  "h": "(10) المزمور المائة والخامس والأربعون",
  "p": [
   "سبحي يا نفسي الربَّ، أسبح الرب في حياتي وأرتل لإلهي ما دمت موجودا. لا تتكلوا على الرؤساء ولا على بني البشر الذين ليس عندهم خلاص. تخرج روحهم فيعودون إلى ترابهم. في ذلك اليوم تهلك كافة أفكارهم.",
   "طوبى لمن إله يعقوب معينه. واتكاله على الرب إلهه، الذي صنع السماء والأرض والبحر وكل ما فيها. الحافظ العدل إلى الدهر، الصانع الحكم للمظلومين المعطي الطعام للجياع. الرب يحل المربوطين الرب يقيم الساقطين. الرب يُحَكِّم العميان. الرب يحب الصديقين. الرب يحفظ الغرباء، ويعضد اليتيم والأرملة. ويبيد طرق الخطاة. يملك الرب إلى الدهر، وإلهك يا صهيون من جيل إلى جيل هلليلويا ."
  ]
 },
 {
  "h": "(11) المزمور المائة والسادس والأربعون",
  "p": [
   "سبحوا الرب فان المزمور جيد، ولإلهنا يلذ التسبيح. الرب يبني أورشليم. الرب يجمع متفرقي إسرائيل. الرب يشفي المنكسري القلوب، ويجبر جميع كسرهم. المحصي كثرة الكواكب، ولكافتها يعطي أسماء. عظيم هو الرب وعظيمة هي قوته، ولا إحصاء لفهمه. الرب يرفع الودعاء ويذل الخطاة إلى الأرض.",
   "ابتدئوا للرب بالاعتراف، رتلوا لإلهنا بالقيثارة. الذي يجلل السماء بالغمام، الذي يهيئ للأرض المطر، الذي يُنبت العشب على الجبال، والخضرة لخدمة البشر، ويعطي البهائم طعامها، ولفراخ الغربان التي تدعوه. لا يؤْثر قوة الفرس ولا يسر بساقي الرجل، بل يسر الرب بخائفيه وبالراجين رحمته هلليلويا."
  ]
 },
 {
  "h": "(12) المزمور المائة والسابع والأربعون",
  "p": [
   "سبحي الرب يا أورشليم، سبحي إلهك يا صهيون. لأنه قد قوى مغاليق أبوابك وبارك بنيك فيك. الذي جعل تخومَك في سلام، ويملأك من شحم الحنطة. الذي يرسل كلمته إلى الأرض فيسرع قوله عاجلا جدا. المعطي الثلج كالصوف، المذري الضباب كالرماد، ويلقي الجليد مثل الفتات. قدام وجه برْدِه من يقوم. يرسل كلمته فتذيبه، تهب ريحه فتسيل المياه. المخبر كلمته ليعقوب وفرائضه وأحكامه لإسرائيل. لم يصنع هكذا بكل الأمم، وأحكامُه لم يوضحها لهم هلليلويا."
  ]
 },
 {
  "h": "(إنجيل لوقا 2: 25-32)",
  "p": [
   "وإذا إنسان كان بأورشليم اسمه سمعان، وهذا الإنسان كان بارا تقيا متوقعا تعزية إسرائيل، والروح القدس كان عليه. وكان قد أعلم بوحي من الروح القدس أنه لا يرى الموت قبل أن يعاين المسيح الرب. فأقبل بالروح إلى الهيكل. ولما دخل بالطفل يسوع أبواه ليصنعا عنه كما يجب في الناموس، حمله سمعان على ذراعيه وبارك الله قائلا: الآن يا سيدي تطلق عبدك بسلام حسب قولك، لأن عيني قد أبصرتا خلاصك الذي أعددته قدام جميع الشعوب. نورا تجلى للأمم، ومجدا لشعبك إسرائيل. (والمجد لله دائما)"
  ]
 },
 {
  "h": "القطع",
  "p": [
   "¨ هوذا أنا عتيد أن أقف أمام الديان العادل، مرعوبا ومرتعبا من كثرة ذنوبي، لأن العمر المنقضي في الملاهي يستوجب الدينونة. لكن توبي يا نفسي مادمتِ في الأرض ساكنة، لأن التراب في القبر لا يسبح. وليس في الموتى من يذكر، ولا في الجحيم من يشكر. بل انهضي من رقاد الكسل وتضرعي إلى المخلص بالتوبة قائلة: اللهم ارحمني وخلصني. (ذوكصابتري كيه إيو كي آجيو ابنيفماتي Doxa Patri ke Uiw ke \\`agiw \\`Pneumati -",
   "المجد للآب والابن والروح القدس).",
   "¨ لو كان العمر ثابتا وهذا العالم مؤبدا، لكان لك يا نفسي حجة واضحة، لكن إذا انكشفت أفعالك الرديئة وشرورك القبيحة أمام الديان العادل، فأيَّ جواب تجيبين وأنت على سرير الخطايا منطرحة، وفى إخضاع الجسد متهاونة؟ أيها المسيح إلهنا لكرسي حكمك المرهوب أفزع، ولمجلس دينونتك أخشع، ولنور شعاع لاهوتك أجزع، أنا الشقي المتدنس، الراقد على فراشي المتهاون في حياتي. لكنى أتخذ صورة العشار قارعا صدري، قائلا: اللهم اغفر لي فإني خاطى. (كي نين، كي آ إي، كي ايستوس إي أوناس تون إي أونون آمين Ke nun ke \\`a\\`i ke ic touc \\`e\\`wnac twn \\`e\\`wnwn \\`amyn - الآن وكل أوان وإلى دهر الداهرين آمين).",
   "¨ أيتها العذراء الطاهرة أسبلي ظلك السريع المعونة على عبدك. وأبعدي أمواج الأفكار الرديئة عنى. وأنهضي نفسي المريضة للصلاة والسهر، لأنها استغرقت في سُبات عميق. فإنك أم قادرة رحيمة معينة، والدة ينبوع الحياة، ملكي والهي، يسوع المسيح رجائي."
  ]
 },
 {
  "h": "تفضل يا رب",
  "p": [
   "تفضل يا رب أن تحفظنا في هذا اليوم بغير خطية. مبارك أنت أيها الرب إله آبائنا ومتزايد بركة، واسمك القدوس مملوء مجدا إلى الأبد.أمين. فلتكن رحمتك علينا يا رب كمثل اتكالنا عليك، لأن أعين الكل تترجاك، لأنك أنت الذي تعطيهم طعامهم في حينه. اسمعنا يا الله مخلصنا يا رجاء أقطار الأرض كلها. وأنت يا رب تحفظنا وتنجينا من هذا الجيل وإلى الأبد.أمين.",
   "مبارك أنت يا رب، علمني عدلك، مبارك أنت يا رب، فهمني حقوقك. مبارك أنت يا رب، أنر لي برك. يا رب رحمتك دائمة إلى الأبد. أعمال يديك يا رب لا ترفضها، لأنك صرت لي ملجأ من جيل إلى جيل.",
   "أنا طلبت الرب وقلت: ارحمني وخلص نفسي، فإني أخطأت إليك. يا رب التجأت إليك فخلصني، وعلمني أن أصنع مشيئتك. لأنك أنت هو إلهي، وعندك ينبوع الحياة، وبنورك يا رب نعاين النور. فلتأت رحمتك للذين يعرفونك، وبرك للمستقيمي القلوب. لك تجب البركة. لك يحق التسبيح. لك ينبغي التمجيد، أيها الآب والابن والروح القدس، الكائن منذ البدء والآن وإلى الأبد.آمين. جيد هو الاعتراف للرب، والترتيل لاسمك أيها العلي. أن يخبر برحمتك في الغدوات، وحقك في كل ليلة."
  ]
 },
 {
  "h": "الثلاث تقديسات",
  "p": [
   "قدوس الله، قدوس القوى، قدوس الحي الذي لا يموت، الذي ولد من العذراء، ارحمنا. قدوس الله، قدوس القوى، قدوس الحي الذي لا يموت، الذي صلب عنا، ارحمنا. قدوس الله، قدوس القوى، قدوس الحي الذي لا يموت، الذي قام من الأموات وصعد إلى السموات، ارحمنا. المجد للآب والابن والروح القدس، الآن وكل أوان وإلى دهر الدهور. أمين. أيها الثالوث القدوس ارحمنا. أيها الثالوث القدوس ارحمنا. أيها الثالوث القدوس ارحمنا.",
   "يا رب اغفر لنا خطايانا. يا رب اغفر لنا آثامنا. يا رب اغفر لنا زلاتنا. يا رب افتقد مرضى شعبك، اشفهم من أجل اسمك القدوس. آباؤنا وإخوتنا الذين رقدوا، يا رب نيح نفوسهم. يا من هو بلا خطية، يا رب ارحمنا. يا من بلا خطية، يا رب أعنا، واقبل طلباتنا إليك. لأن لك المجد والعزة والتقديس المثلث. يا رب ارحم. يا رب ارحم يا رب بارك. أمين.",
   "واجعلنا مستحقين أن نقول بشكر: أبانا الذي في السموات...."
  ]
 },
 {
  "h": "السلام لك",
  "p": [
   "السلام لك. نسألك أيتها القديسة الممتلئة مجدا العذراء كل حين، والدة الإله أم المسيح، أصعدي صلواتنا إلى ابنك الحبيب ليغفر لنا خطايانا.",
   "السلام للتي ولدت لنا النور الحقيقي المسيح إلهنا، العذراء القديسة، اسألي الرب عنا، ليصنع رحمة مع نفوسنا، ويغفر لنا خطايانا.",
   "أيتها العذراء مريم والدة الإله، القديسة الشفيعة الأمينة لجنس البشرية، اشفعي فينا أمام المسيح الذي ولدته لكي ينعم علينا بغفران خطايانا.",
   "السلام لك أيتها العذراء الملكة الحقيقية، السلام لفخر جنسنا، ولدت لنا عمانوئيل. نسألك: اذكرينا، أيتها الشفيعة المؤتمنة، أمام ربنا يسوع المسيح، ليغفر لنا خطايانا."
  ]
 },
 {
  "h": "بدء قانون الإيمان",
  "p": [
   "نعظمك يا أم النور الحقيقي، ونمجدك أيتها العذراء القديسة، والدة الإله، لأنك ولدت لنا مخلص العالم، أتى وخلص نفوسنا.",
   "المجد لكَ يا سيدنا وملكنا المسيح، فخر الرسل، إكليل الشهداء تهليل الصديقين، ثبات الكنائس، غفران الخطايا.",
   "نبشر بالثالوث القدوس، لاهوت واحد، نسجد له ونمجده. يا رب ارحم. يا رب ارحم. يا رب بارك. أمين."
  ]
 },
 {
  "h": "قانون الإيمان المقدس الأرثوذكسي",
  "p": [
   "بالحقيقة نؤمن بإله واحد، الله الآب، ضابط الكل، خالق السماء والأرض، ما يُرَى وما لا يرى.",
   "نؤمن برب واحد يسوع المسيح، ابن الله الوحيد، المولود من الآب قبل كل الدهور، نور من نور، إله حق من إله حق، مولود غير مخلوق، مساو للآب في الجوهر، الذي به كان كل شيء. هذا الذي من أجلنا نحن البشر، ومن أجل خلاصنا، نزل من السماء، وتجسد من الروح القدس ومن مريم العذراء، وتأنس. وصلب عنا على عهد بيلاطس البنطي. وتألم وقبر وقام من بين الأموات في اليوم الثالث كما في الكتب، وصعد إلى السموات، وجلس عن يمين أبيه، وأيضا يأتي في مجده ليدين الأحياء والأموات، الذي ليس لملكه انقضاء.",
   "نعم نؤمن بالروح القدس، الرب المحيى المنبثق من الآب. نسجد له ونمجده مع الآب والابن، الناطق في الأنبياء.",
   "وبكنيسة واحدة مقدسة جامعة رسولية.",
   "ونعترف بمعمودية واحدة لمغفرة الخطايا.",
   "وننتظر قيامة الأموات وحياة الدهر الآتي. أمين.",
   "كيرياليسون (يا رب ارحم) 41 مرة"
  ]
 },
 {
  "h": "قدوس قدوس قدوس",
  "p": [
   "قدوس، قدوس، قدوس، رب الصباؤوت. السماء والأرض مملوءتان من مجدك وكرامتك. ارحمنا يا الله الآب ضابط الكل. أيها الثالوث القدوس ارحمنا. أيها الرب إله القوات كن معنا، لأنه ليس لنا معين في شدائدنا وضيقاتنا سواك.",
   "حل واغفر واصفح لنا يا الله عن سيئاتنا، التي صنعناها بإرادتنا والتي صنعناها بغير إرادتنا، التي فعلناها بمعرفة والتي فعلناها بغير معرفة، الخفية والظاهرة. يا رب اغفرها لنا، من أجل اسمك القدوس الذي دعي علينا. كرحمتك يا رب وليس كخطايانا.",
   "واجعلنا مستحقين أن نقول بشكر: أبانا الذي في السموات.."
  ]
 },
 {
  "h": "التحليل",
  "p": [
   "يا رب جميع ما أخطأنا به إليك في هذا اليوم، إن كان بالفعل أو بالقول أو بالفكر أو بجميع الحواس، فاصفح واغفر لنا من أجل اسمك القدوس، كصالح ومحب للبشر. وأنعم علينا اللهم بليلة سالمة، وبهذا النوم طاهرا من كل قلق. وأرسل لنا ملاك السلامة ليحرسنا من كل شر، ومن كل ضربة، ومن كل تجربة العدو. بالنعمة والرأفات ومحبة البشر اللواتي لابنك الوحيد ربنا وإلهنا ومخلصنا يسوع المسيح.هذا الذي من قبله يليق بك معه المجد والإكرام والعزة. مع الروح القدس المحيي المساوي لك، الآن وكل أوان وإلى دهر الدهور. آمين."
  ]
 },
 {
  "h": "طلبة تصلى آخر كل ساعة",
  "p": [
   "ارحمنا يا الله ثم ارحمنا. يا من في كل وقت وكل ساعة، في السماء وعلى الأرض، مسجود له وممجد. المسيح إلهنا الصالح، الطويل الروح، الكثير الرحمة، الجزيل التحنن، الذي يحب الصديقين ويرحم الخطاة الذين أولهم أنا. الذي لا يشاء موت الخاطئ مثل ما يرجع ويحيا. الداعي الكل إلى الخلاص لأجل الموعد بالخيرات المنتظرة.",
   "يا رب اقبل منا في هذه الساعة وكل ساعة طلباتنا. سهل حياتنا، وأرشدنا إلى العمل بوصاياك. قدس أرواحنا. طهر أجسامنا. قوم أفكارنا. نق نياتنا. اشف أمراضنا واغفر خطايانا. ونجنا من كل حزن رديء ووجع قلب. أحطنا بملائكتك القديسين، لكي نكون بمعسكرهم محفوظين ومرشدين، لنصل إلى اتحاد الإيمان وإلى معرفة مجدك غير المحسوس وغير المحدود، فإنك مبارك إلى الأبد. أمين.",
   "اللهم اجعلنا مستحقين أن نقول بشكر: أبانا الذي في السموات..."
  ]
 }
];

const VERSES = [
  { id:'v2', aud:'v2', text:'الله محبة', ref:'١ يوحنا ٤:٨',
    parts:[ {t:'الله', art:'god'}, {t:'محبة', art:'love'} ] },
  { id:'v4', aud:'v4', text:'لا تخف أنا معك', ref:'إشعياء ٤١:١٠',
    parts:[ {t:'لا تخف', art:'fear'}, {t:'أنا', art:'me'}, {t:'معك', art:'with'} ] },
  { id:'v1a', aud:'v1', text:'الرب راعيَّ فلا يعوزني شيء', ref:'مزمور ٢٣:١',
    parts:[ {t:'الرب راعيَّ', art:'shepherd'}, {t:'فلا يعوزني', art:'sheep'}, {t:'شيء', art:'pasture'} ] },
  { id:'v3', aud:'v3', text:'أنا معكم كل الأيام', ref:'متى ٢٨:٢٠',
    parts:[ {t:'أنا', art:'me'}, {t:'معكم', art:'withyou'}, {t:'كل', art:'all'}, {t:'الأيام', art:'days'} ] },
  { id:'v5', aud:'v5', text:'المحبة لا تسقط أبدًا', ref:'١ كورنثوس ١٣:٨',
    parts:[ {t:'المحبة', art:'love'}, {t:'لا', art:'no'}, {t:'تسقط', art:'fall'}, {t:'أبدًا', art:'forever'} ] },
  { id:'v6', aud:'v6', text:'الرَّبُّ نُورِي وَخَلَاصِي', ref:'مزمور ٢٧:١',
    parts:[ {t:'الرب', art:'lord'}, {t:'نوري', art:'light'}, {t:'خلاصي', art:'save'} ] },
  { id:'v1b', aud:'v1', text:'الرب راعيَّ فلا يعوزني شيء', ref:'مزمور ٢٣:١',
    parts:[ {t:'الرب', art:'lord'}, {t:'راعيَّ', art:'shepherd'}, {t:'فلا', art:'so'}, {t:'يعوزني', art:'sheep'}, {t:'شيء', art:'pasture'} ] }
];
const VERSE_BY = {};
VERSES.forEach(v => { VERSE_BY[v.id] = v; });

/* نص السطر لأي ملف آية — لو التسجيل لسه ناقص، جهاز الطفل يقول الكلمة */
function verseLineText(id) {
  const s = String(id || '');
  if (s.indexOf('verse-') !== 0) return '';
  const m = /^verse-(.+)-p(\d+)$/.exec(s);
  if (m) {
    const v = VERSE_BY[m[1]];
    const i = parseInt(m[2], 10) - 1;
    return v && v.parts[i] ? v.parts[i].t : '';
  }
  const key = s.slice(6);
  const v2 = VERSES.filter(x => x.aud === key || x.id === key)[0];
  return v2 ? v2.text : '';
}

const ORD_LEVELS = [
  { lv:0, ids:['v2'] },
  { lv:1, ids:['v4'] },
  { lv:2, ids:['v1a'] },
  { lv:3, ids:['v3'] },
  { lv:4, ids:['v5'] },
  { lv:5, ids:['v6'] }
];

let ord = { lv:1, v:null, placed:0, phase:'show', tok:0, t1:null, t2:null };

function ordAudio(v, i) { return 'verse-' + v.id + '-p' + (i + 1); }
function ordFull(v) { return 'verse-' + v.aud; }

function ordBeep(kind) {
  if (STILL) return;
  try {
    if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
    const t = actx.currentTime;
    const o = actx.createOscillator(), g = actx.createGain();
    o.connect(g); g.connect(actx.destination);
    if (kind === 'ok') { o.type = 'sine'; o.frequency.setValueAtTime(880, t); o.frequency.exponentialRampToValueAtTime(1320, t + 0.12); }
    else { o.type = 'sine'; o.frequency.setValueAtTime(300, t); o.frequency.exponentialRampToValueAtTime(210, t + 0.18); }
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(kind === 'ok' ? 0.10 : 0.07, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
    o.start(t); o.stop(t + 0.38);
  } catch (e) {}
}

function ordArtBox(p) {
  if (p.art && ART[p.art]) return '<span class="ord-art">' + ART[p.art] + '</span>';
  return '<span class="ord-art ord-art-ic"><svg class="ic" aria-hidden="true"><use href="#' + (p.ic || 'ic-star') + '"/></svg></span>';
}

function drawOrdPool(order) {
  const pool = $('#ordPool');
  pool.innerHTML = '';
  order.forEach(i => {
    const p = ord.v.parts[i];
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ord-card';
    b.dataset.i = i;
    b.innerHTML = ordArtBox(p) + '<span class="ord-t">' + p.t + '</span>';
    b.onclick = () => ordTap(b, i);
    pool.appendChild(b);
  });
}

function ordScatter() {
  if (ord.phase !== 'show') return;
  ord.phase = 'scatter';
  const pool = $('#ordPool');
  pool.style.opacity = '0';
  setTimeout(() => {
    let idx = ord.v.parts.map((p, i) => i);
    for (let k = 0; k < 6; k++) {
      shuffle(idx);
      if (idx.join() !== ord.v.parts.map((p, i) => i).join()) break;
    }
    drawOrdPool(idx);
    pool.style.opacity = '1';
    ord.phase = 'play';
    $('#ordHint').textContent = 'رتّب الكروت — دوس على الكارت يسمّعك';
  }, 220);
}

function speakVerse(v) {
  const tok = ord.tok;
  let ended = false, min = false;
  const goNow = () => { if (ended && min && ord.tok === tok && ord.phase === 'show') ordScatter(); };
  speak(ordFull(v), () => { ended = true; goNow(); });
  ord.t1 = setTimeout(() => { min = true; goNow(); }, 5000);
  ord.t2 = setTimeout(() => { if (ord.tok === tok && ord.phase === 'show') ordScatter(); }, 14000);
}

function ordNextLevel() {
  const n = (typeof DB.ordLv === 'number' && !isNaN(DB.ordLv)) ? DB.ordLv : 0;
  return Math.max(0, Math.min(ORD_LEVELS.length - 1, n));
}

function startOrder(lv) {
  if (typeof lv !== 'number' || isNaN(lv)) lv = ordNextLevel();
  lv = Math.max(0, Math.min(ORD_LEVELS.length - 1, lv));
  const L = ORD_LEVELS.filter(x => x.lv === lv)[0] || ORD_LEVELS[0];
  const v = VERSE_BY[L.ids[0]];
  /* لو الطفل رجع للعبة والاستيكر لسه ظاهر من مستوى سابق، نقفله */
  if (typeof hideOrdSticker === 'function') hideOrdSticker();
  ord = { lv: L.lv, v: v, placed: 0, phase: 'show', tok: ord.tok + 1 };
  show('s-order');
  setTeach('games');
  hideHand();
  $('#ordBadge').textContent = 'المستوى ' + arNum(L.lv + 1);
  $('#ordVerse').textContent = '«' + v.text + '»';
  $('#ordRef').textContent = v.ref;
  $('#ordHint').textContent = 'اسمع الآية…';
  const slots = $('#ordSlots');
  slots.innerHTML = '';
  v.parts.forEach((p, i) => {
    const d = document.createElement('div');
    d.className = 'ord-slot';
    d.innerHTML = '<span class="ord-n">' + arNum(i + 1) + '</span>';
    slots.appendChild(d);
  });
  const pool = $('#ordPool');
  pool.style.opacity = '1';
  pool.className = 'ord-pool' + (v.parts.length === 3 ? ' trio' : (v.parts.length >= 5 ? ' five' : ''));
  drawOrdPool(v.parts.map((p, i) => i));
  speakVerse(v);
}

function ordTap(el, i) {
  if (ord.phase !== 'play') return;
  speak(ordAudio(ord.v, i));
  if (i === ord.placed) {
    ordBeep('ok');
    el.classList.add('ok');
    setTimeout(() => {
      const slot = $('#ordSlots').children[ord.placed];
      const p = ord.v.parts[i];
      if (slot) {
        slot.classList.add('on');
        slot.innerHTML = p.ic ? '<svg class="ic" aria-hidden="true"><use href="#' + p.ic + '"/></svg>'
                              : '<svg class="ic" aria-hidden="true"><use href="#ic-check"/></svg>';
      }
      el.remove();
      ord.placed++;
      if (ord.placed >= ord.v.parts.length) ordFinish();
      else $('#ordHint').textContent = 'تمام! كمّل';
    }, 200);
  } else {
    el.classList.add('nope');
    setTimeout(() => el.classList.remove('nope'), 460);
    const slot = $('#ordSlots').children[ord.placed];
    if (slot) {
      slot.classList.add('cue');
      setTimeout(() => slot.classList.remove('cue'), 950);
    }
    const right = ord.v.parts[ord.placed];
    speak(ordAudio(ord.v, ord.placed));
    $('#ordHint').textContent = 'مش دي اللي بعدها — اسمع: ' + (right ? right.t : '');
  }
}

function ordFinish() {
  ord.phase = 'done';
  $('#ordHint').textContent = 'الترتيب صح!';
  markGame(1);
  /* نحفظ التقدّم هنا فورًا، مش بعد ما الاستيكر يظهر — الطفل ممكن يخرج بدري */
  DB.ordLv = Math.max(typeof DB.ordLv === 'number' ? DB.ordLv : 0,
                      Math.min(ORD_LEVELS.length - 1, ord.lv + 1));
  saveDB();
  if (!STILL) confetti();
  let shown = false;
  const pop = () => { if (!shown) { shown = true; showOrdSticker(ord.v); } };
  clearOrdPop();
  ordPopTimers.push(setTimeout(() => { speak(ordFull(ord.v), pop); }, 400));
  ordPopTimers.push(setTimeout(pop, 9000));
}

function showOrdSticker(v) {
  if (!Array.isArray(DB.stickers)) DB.stickers = [];
  if (DB.stickers.indexOf(v.id) < 0) DB.stickers.push(v.id);
  DB.ordLv = Math.max(typeof DB.ordLv === 'number' ? DB.ordLv : 0,
                      Math.min(ORD_LEVELS.length - 1, ord.lv + 1));
  saveDB();
  /* لو الطفل ساب شاشة اللعبة: نسجّل الاستيكر في الألبوم بس ما بنعرضوش */
  const cur = document.querySelector('.screen.active');
  if (!cur || cur.id !== 's-order') return;
  const box = $('#ordSticker');
  const art = v.parts[0];
  $('#ordStickArt').innerHTML = art.art ? ART[art.art] : '<svg class="ic" aria-hidden="true"><use href="#' + (art.ic || 'ic-star') + '"/></svg>';
  $('#ordStickText').textContent = '«' + v.text + '»';
  box.classList.add('on');
  box.setAttribute('aria-hidden', 'false');
}

function hideOrdSticker() {
  clearOrdPop();
  const box = $('#ordSticker');
  box.classList.remove('on');
  box.setAttribute('aria-hidden', 'true');
}


/* ---------- معرض البطولات ---------- */
const AR_MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function arDate(k) {
  const t = dayKey();
  const y = dayKey(new Date(Date.now() - 86400000));
  if (k === t) return 'النهاردة';
  if (k === y) return 'امبارح';
  const p = String(k).split('-');
  const m = parseInt(p[1], 10), d = parseInt(p[2], 10);
  if (!m || !d) return k;
  return arNum(d) + ' ' + AR_MONTHS[m - 1];
}

function renderTrophy() {
  show('s-trophy');
  setTeach(null);
  hideHand();
  const box = $('#trophyList');
  box.innerHTML = '';
  const all = DB.progress || {};
  const keys = Object.keys(all).sort().reverse();
  const rows = keys.filter(k => {
    const p = all[k];
    return p && (p.nom || (p.games && p.games.length) || (p.stories && p.stories.length));
  }).slice(0, 40);
  if (!rows.length) {
    box.innerHTML = '<p class="trophy-empty">لسه مفيش حاجة هنا.<br>أول ما تصلي، هنحط لك نجمة.</p>';
  }
  rows.forEach(k => {
    const p = all[k];
    let lines = '';
    if (p.nom) {
      lines += '<div class="trophy-line"><svg class="ic" aria-hidden="true"><use href="#ic-pray"/></svg>' +
               '<span>صلاة النوم — ' + arNum(p.nom) + ' ' + (p.nom === 1 ? 'قسم' : 'أقسام') + '</span></div>';
    }
    if (p.games && p.games.length) {
      lines += '<div class="trophy-line"><svg class="ic" aria-hidden="true"><use href="#ic-tiles"/></svg>' +
               '<span>لعبة رتّب الآية</span></div>';
    }
    if (p.stories && p.stories.length) {
      const t = p.stories.map(id => { const st = STORIES.filter(x => x.id === id)[0]; return st ? st.title : ''; })
                          .filter(Boolean).join('، ');
      if (t) lines += '<div class="trophy-line"><svg class="ic" aria-hidden="true"><use href="#ic-book"/></svg>' +
               '<span>قصة: ' + t + '</span></div>';
    }
    const row = document.createElement('div');
    row.className = 'trophy-row';
    row.innerHTML = '<div class="trophy-head"><span class="trophy-day">' + arDate(k) + '</span>' +
      (p.nom ? '<span class="trophy-star"><svg class="ic" aria-hidden="true"><use href="#ic-star"/></svg></span>' : '') +
      '</div>' + lines;
    box.appendChild(row);
  });
  $('#trophyBack').onclick = () => { hideHand(); go('hub'); };
}

function renderAlbum() {
  show('s-album');
  setTeach(null);
  hideHand();
  speak('ui-album-q');
  if (!Array.isArray(DB.stickers)) DB.stickers = [];
  const g = $('#albumGrid');
  g.innerHTML = '';
  if (!DB.stickers.length) {
    const p = document.createElement('p');
    p.className = 'album-empty';
    p.textContent = 'لسه مفيش استيكرات — العب «رتّب الآية» وخد أول استيكر.';
    g.appendChild(p);
    return;
  }
  DB.stickers.forEach(id => {
    const v = VERSE_BY[id];
    if (!v) return;
    const p0 = v.parts[0];
    const d = document.createElement('div');
    d.className = 'album-item';
    d.innerHTML = '<span class="album-disc">' + (p0.art ? ART[p0.art] : '<svg class="ic" aria-hidden="true"><use href="#' + (p0.ic || 'ic-star') + '"/></svg>') + '</span>' +
      '<span class="album-t">' + v.text + '</span>';
    g.appendChild(d);
  });
}

function bindOrder() {
  $('#ordBack').onclick = () => { hideHand(); go('hub'); };
  $('#ordAlbum').onclick = () => { hideHand(); go('album'); };
  $('#albumBack').onclick = () => { hideHand(); go('hub'); };
  $('#ordNext').onclick = () => {
    hideOrdSticker();
    const nxt = Math.min(ORD_LEVELS.length - 1, (ord.lv || 0) + 1);
    startOrder(nxt);
  };
  $('#ordAgain').onclick = () => { hideOrdSticker(); startOrder(ord.lv); };
  $('#ordHome').onclick = () => { hideOrdSticker(); go('hub'); };
}

/* تسجيل نصوص المقاطع لصوت المتصفح لو الملف الصوتي مش موجود */
VERSES.forEach(v => {
  BY_ID[ordFull(v)] = { id: ordFull(v), text: v.text };
  v.parts.forEach((p, i) => { BY_ID[ordAudio(v, i)] = { id: ordAudio(v, i), text: p.t }; });
});

function renderGame(n) { startOrder(n >= 1 && n <= ORD_LEVELS.length ? n - 1 : 0); }

/* ---------- المفاجأة ---------- */
function renderSurprise() {
  setTeach(null);
  show('s-surprise');
  dotsEl.innerHTML = '';
  const a = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
  $('#animalEmoji').innerHTML = '<svg class="ic ic-lg" aria-hidden="true"><use href="#' + a.e + '"/></svg>';
  $('#surpriseMsg').textContent = sessionCheer() + ' · شوف مين جه يسلم عليك: ' + a.n;
  DB.sessions = (DB.sessions || 0) + 1;
  saveDB();
}

/* ---------- بوابة الأب ---------- */
let holdRAF = null, holding = false;
function renderGate() {
  setTeach(null);
  show('s-gate');
  dotsEl.innerHTML = '';
  const btn = $('#holdBtn');
  const ring = btn.querySelector('.hold-ring');
  const setRing = deg => { ring.style.background = 'conic-gradient(var(--gold) ' + deg + 'deg, #F2E7D4 ' + deg + 'deg)'; };
  setRing(0);
  const start = e => {
    if (e && e.preventDefault) e.preventDefault();
    if (holding) return;
    holding = true;
    const t0 = Date.now();
    const tick = () => {
      if (!holding) return;
      const pct = Math.min(1, (Date.now() - t0) / 4000);
      setRing(pct * 360);
      if (pct >= 1) { holding = false; go('parent'); return; }
      holdRAF = requestAnimationFrame(tick);
    };
    tick();
  };
  const stop = () => { holding = false; if (holdRAF) cancelAnimationFrame(holdRAF); setRing(0); };
  btn.onpointerdown = start;
  btn.onpointerup = stop;
  btn.onpointerleave = stop;
  btn.onpointercancel = stop;
}

/* ---------- لوحة الأب ---------- */
function renderParent() {
  setTeach(null);
  show('s-parent');
  dotsEl.innerHTML = '';
  $('#kidName').value = DB.name || '';
  $('#rhythmToggle').checked = !!DB.rhythm;

  const list = $('#voiceList');
  list.innerHTML = '';
  const usedIds = [];
  GROUPS.forEach(g => g.ids.forEach(id => { if (usedIds.indexOf(id) < 0) usedIds.push(id); }));
  const crossIds = ['cross', 'cross-01', 'cross-02', 'cross-03', 'cross-04', 'cross-05']
    .filter(id => usedIds.indexOf(id) < 0);
  if (crossIds.length) usedIds.unshift.apply(usedIds, crossIds);
  usedIds.map(id => BY_ID[id]).filter(Boolean).forEach(line => {
    const row = document.createElement('div');
    row.className = 'vrow';
    const txt = document.createElement('div');
    txt.className = 'vtext';
    txt.textContent = line.text + (RECORDED.has(line.id) && !DB.voices[line.id] ? '  ·  صوت الطفل' : '');

    const rec = document.createElement('button');
    rec.type = 'button';
    rec.className = 'vbtn' + (DB.voices[line.id] ? ' has' : '');
    rec.innerHTML = '<svg class="ic" aria-hidden="true"><use href="#ic-mic"/></svg>';
    rec.onclick = () => recordFor(line.id, rec);

    const play = document.createElement('button');
    play.type = 'button';
    play.className = 'vbtn';
    play.innerHTML = '<svg class="ic" aria-hidden="true"><use href="#ic-play"/></svg>';
    play.onclick = () => { const a = new Audio(voiceSrc(line.id)); a.play().catch(() => toast('مفيش صوت')); };

    const reset = document.createElement('button');
    reset.type = 'button';
    reset.className = 'vbtn';
    reset.innerHTML = '<svg class="ic" aria-hidden="true"><use href="#ic-replay"/></svg>';
    reset.onclick = () => {
      delete DB.voices[line.id];
      saveDB();
      renderParent();
      toast('رجّعنا الصوت الأصلي');
    };

    row.appendChild(txt);
    row.appendChild(rec);
    row.appendChild(play);
    row.appendChild(reset);
    list.appendChild(row);
  });

  $('#dailyMsg').textContent = dailyMessage();
  $('#progressText').textContent = progressSummary();
  $('#srcList').innerHTML = SOURCES.map(s =>
    '<li><a href="' + s.url + '" target="_blank" rel="noopener">' + s.label + '</a></li>'
  ).join('');
}

let recTarget = null;
async function recordFor(id, btn) {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
    toast('التسجيل مش شغال على المتصفح ده');
    return;
  }
  if (recTarget && recTarget.btn === btn) {
    if (recTarget.rec.state !== 'inactive') recTarget.rec.stop();
    return;
  }
  if (recTarget) { try { if (recTarget.rec.state !== 'inactive') recTarget.rec.stop(); } catch (e) {} }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const chunks = [];
    const rec = new MediaRecorder(stream);
    recTarget = { id, btn, rec };
    rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
    rec.onstop = () => {
      stream.getTracks().forEach(t => t.stop());
      btn.classList.remove('rec');
      const blob = new Blob(chunks, { type: chunks[0] ? chunks[0].type : 'audio/webm' });
      const fr = new FileReader();
      fr.onload = () => {
        if (String(fr.result).length > 900000) { toast('التسجيل طويل أوي، جرّب أقصر'); return; }
        DB.voices[id] = fr.result;
        saveDB();
        btn.classList.add('has');
        toast('اتسجل');
        recTarget = null;
      };
      fr.readAsDataURL(blob);
    };
    rec.start();
    btn.classList.add('rec');
    toast('بتسجل... اضغط تاني لما تخلص');
  } catch (e) {
    toast('محتاج تسمح بالميكروفون');
  }
}

/* ---------- رسالة النهارده ---------- */
function dailyMessage() {
  const p = today();
  const name = (DB.name || '').trim() || 'الطفل';
  const done = [];
  if (p.lord) done.push('أبانا الذي');
  if (p.thanks) done.push('فلنشكر صانع الخيرات');
  if (p.mercy) done.push('ارحمني يا الله');
  const games = (p.games || []).length;

  let msg = 'النهارده ' + name + ' صلى معايا:\n';
  if (done.length) msg += '• ' + done.join('\n• ') + '\n';
  else msg += '• لسه مكمّلناش الصلاة النهارده\n';
  if (p.cross) msg += '• رشم الصليب\n';
  if (games) msg += '• لعب ' + games + (games === 1 ? ' لعبة' : ' ألعاب') + '\n';
  if (p.star) msg += '• خد مفاجأة\n';
  return msg.trim();
}

function progressSummary() {
  const p = today();
  const done = [p.lord && 'أبانا', p.thanks && 'الشكر', p.mercy && 'ارحمني'].filter(Boolean);
  return 'النهارده: ' + (done.length ? done.join(' + ') : 'لسه ما بدأش') +
    ' · ألعاب: ' + ((p.games || []).length) + '/3' +
    ' · جلسات: ' + (DB.sessions || 0) + ' · آخر يوم: ' + (DB.lastDay || '—');
}

/* ---------- توست ---------- */
let toastTimer = null;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 2400);
}

/* ---------- ربط الأزرار ---------- */
function bind() {
  $('#startGo').onclick = () => {
    hideHand();
    if ((DB.name || '').trim() && DB.nameSet) go('hub');
    else go('name');
  };
  $('#startEdit').onclick = () => { hideHand(); go('name/1'); };
  $('#helloNext').onclick = () => { hideHand(); go('hub'); };
  $('#charGo').onclick = () => { hideHand(); go('hello'); };
  const pickGoBtn = $('#pickGo');
  if (pickGoBtn) pickGoBtn.onclick = () => {
    hideHand();
    flow = buildFlow();
    stepIndex = 0;
    go('step/0');
  };
  const se = $('#startExtra'); if (se) se.onclick = () => { hideHand(); go('extra'); };
  const sw = $('#startWin'); if (sw) sw.onclick = () => { hideHand(); go('win'); };
  $('#winDone').onclick = () => { hideHand(); go('start'); };
  $('#winExtra').onclick = () => { hideHand(); go('extra'); };
  $('#extraBack').onclick = () => { hideHand(); go('start'); };
  $('#spontDone').onclick = () => { hideHand(); advance(); };
  $('#modeBtn').onclick = () => {
    DB.auto = !DB.auto;
    saveDB();
    setModeUI();
    clearTimers();
    hideHand();
    speak(DB.auto ? 'ent-mode-auto' : 'ent-mode-manual', () => {
      if (!DB.auto) entPrompt(null, $('#ctlNext'), 400);
      else startAuto(autoSec());
    });
  };
  const saveName = () => {
    const v = ($('#nameInput').value || '').trim();
    if (!v) {
      const inp = $('#nameInput');
      inp.classList.remove('nope');
      void inp.offsetWidth;
      inp.classList.add('nope');
      toast('اكتب اسمك الأول');
      placeHand(inp);
      speak('ent-name-q');
      return;
    }
    DB.name = v;
    DB.nameSet = true;
    saveDB();
    hideHand();
    go(nameEditing ? 'start' : (CHARS.length > 1 ? 'char' : 'hello'));
  };
  /* الزرار بيتحرك لما الكيبورد يتقفل، فالضغطة الأولى كانت بتضيع — بنسمع على pointerdown */
  let nameTapAt = 0;
  const nameTap = (e) => {
    const isClick = e && e.type === 'click';
    if (isClick && Date.now() - nameTapAt < 700) return;
    if (!isClick) nameTapAt = Date.now();
    saveName();
  };
  $('#nameDone').onpointerdown = nameTap;
  $('#nameDone').onclick = nameTap;
  $('#nameInput').addEventListener('keydown', e => { if (e.key === 'Enter') saveName(); });
  $('#nameInput').addEventListener('input', () => {
    const v = ($('#nameInput').value || '').trim();
    if (v && handTarget !== $('#nameDone')) {
      hideHand();
      entPrompt('ent-name-go', $('#nameDone'), 400);
    }
  });
  $('#nameInput').addEventListener('focus', () => $('#s-name').classList.add('kb'));
  $('#nameInput').addEventListener('blur', () => $('#s-name').classList.remove('kb'));
  document.addEventListener('pointerdown', () => { hideHand(); }, true);
  const pl = $('#parentLink'); if (pl) pl.onclick = () => go('gate');
  $('#crossDone').onclick = () => advance();
  $('#rateBtn').addEventListener('click', e => {
    e.stopPropagation();
    const cur = rateNow();
    const next = RATES[(RATES.indexOf(cur) + 1) % RATES.length];
    DB.rate = next;
    saveDB();
    clearTimers();
    applyRate();
    hideHand();
    const clip = next === 2 ? 'speed-faster' : (next === 1.5 ? 'speed-fast' : 'speed-normal');
    speak(clip, () => {
      if (DB.auto) startAuto(autoSec());
      else entPrompt(null, $('#ctlNext'), 300);
    });
  });
  $('#skipBtn').onclick = () => {
    const st = flow[stepIndex];
    if (st && st.t === 'pray') { markDone(st.g); go('step/' + (stepIndex + 1)); }
  };
  homeBtn.onclick = () => go('hub');

  $('#s-pray').addEventListener('click', e => {
    if (e.target.closest('.pray-ctl') || e.target.closest('#rateBtn')) return;
    const st = flow[stepIndex];
    if (!st || st.t !== 'pray') return;
    nextLine();
  });
  $('#ctlNext').onclick = e => { e.stopPropagation(); nextLine(); };
  $('#ctlBack').onclick = e => { e.stopPropagation(); prevLine(); };
  $('#ctlPlay').onclick = e => { e.stopPropagation(); togglePlay(); };
  $('#teachBtn').onclick = () => openTeach(teachKey);
  $('#teachPlay').onclick = e => { e.stopPropagation(); toggleTeachPlay(); };
  $('#teachClose').onclick = closeTeach;
  $('#teach').onclick = e => { if (e.target.id === 'teach') closeTeach(); };

  document.querySelectorAll('.game-tile').forEach(t => {
    t.onclick = () => { hideHand(); go(t.dataset.game === '1' ? 'order' : 'order'); };
  });


  $('#surpriseHome').onclick = () => go('home');
  $('#surpriseAgain').onclick = () => go('order');

  $('#kidName').addEventListener('input', e => {
    DB.name = e.target.value;
    saveDB();
    $('#dailyMsg').textContent = dailyMessage();
  });
  const setRecState = msg => {
    ['#recState', '#recState2'].forEach(sel => {
      const el = $(sel);
      if (!el) return;
      el.textContent = msg;
      if (sel === '#recState2') el.hidden = !msg;
    });
  };
  window.__recName = () => $('#recName');
  window.__recName2 = () => $('#recName2');

  /* الاسم بقى جزء من التسجيل، فالتسجيل المنفصل اتشال من الواجهة */
  ['#recName', '#recName2', '#playName', '#recState', '#recState2'].forEach(sel => {
    const el = $(sel); if (el) el.hidden = true;
  });

  const setRecLabel = txt => {
    ['#recName', '#recName2'].forEach(sel => {
      const b = $(sel);
      if (!b) return;
      const sp = b.querySelector('span');
      if (sp) sp.textContent = txt; else b.textContent = txt;
    });
  };

  const playNameBtn = $('#playName');
  if (playNameBtn) playNameBtn.onclick = () => {
    if (!hasNameAudio()) { setRecState('مفيش تسجيل للاسم لسه'); return; }
    sayName(() => {});
  };

  const recToggle = async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { setRecState('المتصفح مش بيدعم التسجيل'); return; }
    if (nameRec) { try { nameRec.stop(); } catch (e) {} return; }
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
    catch (e) { setRecState('محتاج إذن الميكروفون'); return; }
    const chunks = [];
    try { nameRec = new MediaRecorder(stream); } catch (e) { setRecState('المتصفح مش بيدعم التسجيل'); return; }
    nameRec.ondataavailable = ev => { if (ev.data && ev.data.size) chunks.push(ev.data); };
    nameRec.onstop = () => {
      stream.getTracks().forEach(t => t.stop());
      nameRec = null;
      setRecLabel('سجّل اسم الطفل');
      const blob = new Blob(chunks, { type: chunks[0] ? chunks[0].type : 'audio/webm' });
      if (!blob.size) { setRecState('مفيش صوت اتسجل'); return; }
      const fr = new FileReader();
      fr.onload = () => {
        DB.nameAudio = String(fr.result);
        saveDB();
        setRecState('اتسجل! هيتقال قبل كل جملة');
        sayName(() => {});
      };
      fr.readAsDataURL(blob);
    };
    nameRec.start();
    setRecLabel('وقّف التسجيل');
    setRecState('بتسجل… قول الاسم واقف');
    setTimeout(() => { if (nameRec) { try { nameRec.stop(); } catch (e) {} } }, 4000);
  };
  if ($('#recName')) $('#recName').onclick = recToggle;
  if ($('#recName2')) $('#recName2').onclick = recToggle;

  $('#rhythmToggle').addEventListener('change', e => {
    DB.rhythm = e.target.checked;
    saveDB();
  });

  $('#copyMsg').onclick = async () => {
    const msg = dailyMessage();
    try { await navigator.clipboard.writeText(msg); toast('اتنسخت'); }
    catch (e) {
      const ta = document.createElement('textarea');
      ta.value = msg;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); toast('اتنسخت'); } catch (e2) { toast('مش قادر أنسخ'); }
      ta.remove();
    }
  };
  $('#waMsg').onclick = async () => {
    const msg = dailyMessage();
    if (navigator.share) {
      try { await navigator.share({ text: msg }); return; } catch (e) {}
    }
    try { await navigator.clipboard.writeText(msg); toast('اتنسخت، الصقها في واتساب'); }
    catch (e) { toast('مش قادر أنسخ'); }
  };

  $('#resetBtn').onclick = () => {
    DB.progress = {};
    DB.sessions = 0;
    saveDB();
    renderParent();
    toast('مسحنا التقدم');
  };
  $('#parentBack').onclick = () => go('home');

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { stopAll(); stopPulse(); }
  });
}



/* عرض فقط: بنعزل النقل اللاتيني عشان يقرا صح جوه فقرة عربية، وبنشيل علامة الحاشية ¨.
   النص المخزّن نفسه ما بيتغيّرش ولا حرف. */
/* جُمل صلاة النوم — كل جملة ليها ملف صوت في assets/audio/<اسم الملف>.
   [رقم الفقرة, النص, اسم الملف] — الترتيب هو ترتيب القراءة. */
const NOM_SENT = [
 [
  [0, 'باسم الآب والابن والروح القدس', 'sec-01-s01.mp3'],
  [1, 'الإله الواحد آمين.', 'sec-01-s02.mp3'],
  [2, 'يا رب ارحم.', 'sec-01-s03.mp3'],
  [2, 'يا رب ارحم.', 'sec-01-s04.mp3'],
  [2, 'يا رب بارك.', 'sec-01-s05.mp3'],
  [2, 'آمين.', 'sec-01-s06.mp3'],
  [3, 'المجد للآب والابن والروح القدس الآن وكل أوان وإلى دهر الدهور آمين.', 'sec-01-s07.mp3'],
 ],
 [
  [0, 'اللهم اجعلنا مستحقين أن نقول بشكر:', 'sec-02-s01.mp3'],
  [1, 'أبانا الذي في السموات.', 'sec-02-s02.mp3'],
  [1, 'ليتقدس اسمك.', 'sec-02-s03.mp3'],
  [1, 'ليأت ملكوتك.', 'sec-02-s04.mp3'],
  [1, 'لتكن مشيئتك.', 'sec-02-s05.mp3'],
  [1, 'كما في السماء كذلك على الأرض.', 'sec-02-s06.mp3'],
  [1, 'خبزنا الذي للغد أعطنا اليوم.', 'sec-02-s07.mp3'],
  [1, 'وأغفر لنا ذنوبنا كما نغفر نحن أيضا للمذنبين إلينا.', 'sec-02-s08.mp3'],
  [1, 'ولا تدخلنا في تجربة.', 'sec-02-s09.mp3'],
  [1, 'لكن نجنا من الشرير.', 'sec-02-s10.mp3'],
  [1, 'بالمسيح يسوع ربنا لأن لك الملك والقوة والمجد إلى الأبد.', 'sec-02-s11.mp3'],
  [1, 'آمين.', 'sec-02-s12.mp3'],
 ],
 [
  [0, 'فلنشكر صانع الخيرات الرحوم الله، أبا ربنا وإلهنا ومخلصنا يسوع المسيح،', 'sec-03-s01.mp3'],
  [0, 'لأنه سترنا وأعاننا، وحفظنا، وقبلنا إليه وأشفق علينا وعضدنا،', 'sec-03-s02.mp3'],
  [0, 'وأتى بنا إلى هذه الساعة.', 'sec-03-s03.mp3'],
  [0, 'هو أيضا فلنسأله أن يحفظنا في هذا اليوم المقدس وكل أيام حياتنا بكل سلام.', 'sec-03-s04.mp3'],
  [0, 'الضابط الكل الرب إلهنا.', 'sec-03-s05.mp3'],
  [1, 'أيها السيد الإله ضابط الكل أبو ربنا وإلهنا ومخلصنا يسوع المسيح،', 'sec-03-s06.mp3'],
  [1, 'نشكرك على كل حال ومن أجل كل حال، وفى كل حال،', 'sec-03-s07.mp3'],
  [1, 'لأنك سترتنا، وأعنتنا، وحفظتنا، وقبلتنا إليك، وأشفقت علينا، وعضدتنا،', 'sec-03-s08.mp3'],
  [1, 'وأتيت بنا إلى هذه الساعة.', 'sec-03-s09.mp3'],
  [2, 'من أجل هذا نسأل ونطلب من صلاحك يا محب البشر،', 'sec-03-s10.mp3'],
  [2, 'امنحنا أن نكمل هذا اليوم المقدس وكل أيام حياتنا بكل سلام مع خوفك.', 'sec-03-s11.mp3'],
  [2, 'كل حسد، وكل تجربة وكل فعل الشيطان ومؤامرة الناس الأشرار،', 'sec-03-s12.mp3'],
  [2, 'وقيام الأعداء الخفيين والظاهريين، انزعها عنا وعن سائر شعبك،', 'sec-03-s13.mp3'],
  [2, 'وعن موضعك المقدس هذا.', 'sec-03-s14.mp3'],
  [2, 'أما الصالحات والنافعات فارزقنا إياها.', 'sec-03-s15.mp3'],
  [2, 'لأنك أنت الذي أعطيتنا السلطان أن ندوس الحيات والعقارب وكل قوة العدو.', 'sec-03-s16.mp3'],
  [2, 'ولا تدخلنا في تجربة، لكن نجنا من الشرير.', 'sec-03-s17.mp3'],
  [3, 'بالنعمة والرأفات ومحبة البشر اللواتي لابنك الوحيد ربنا وإلهنا ومخلصنا يسوع المسيح.', 'sec-03-s18.mp3'],
  [3, 'هذا الذي من قبله المجد والإكرام والعزة والسجود تليق بك معه مع الروح القدس المحيي المساوي لك الآن وكل أوان وإلى دهر الدهور آمين.', 'sec-03-s19.mp3'],
 ],
 [
  [0, 'ارحمني يا الله كعظيم رحمتك، ومثل كثرة رأفتك تمحو إثمي.', 'sec-04-s01.mp3'],
  [0, 'اغسلني كثيرا من إثمي ومن خطيتي طهرني،', 'sec-04-s02.mp3'],
  [0, 'لأني أنا عارف بإثمي وخطيتي أمامي في كل حين.', 'sec-04-s03.mp3'],
  [0, 'لك وحدك أخطأت، والشر قدامك صنعت.', 'sec-04-s04.mp3'],
  [0, 'لكي تتبرر في أقوالك.', 'sec-04-s05.mp3'],
  [0, 'وتغلب إذا حوكمتُ.', 'sec-04-s06.mp3'],
  [0, 'لأني هاأنذا بالإثم حبل بي، وبالخطايا ولدتني أمي.', 'sec-04-s07.mp3'],
  [0, 'لأنك هكذا قد أحببت الحق، إذ أوضحت لي غوامض حكمتك ومستوراتها.', 'sec-04-s08.mp3'],
  [0, 'تنضح على بزوفاك فأطهر، تغسلني فأبيض أكثر من الثلج.', 'sec-04-s09.mp3'],
  [0, 'تسمعني سرورا وفرحا، فتبتهج عظامي المنسحقة.', 'sec-04-s10.mp3'],
  [0, 'اصرف وجهك عن خطاياي، وامح كل آثامي.', 'sec-04-s11.mp3'],
  [0, 'قلبا نقيا اخلق في يا الله، وروحا مستقيما جدده في أحشائي.', 'sec-04-s12.mp3'],
  [0, 'لا تطرحني من قدام وجهك وروحك القدوس لا تنزعه منى.', 'sec-04-s13.mp3'],
  [0, 'امنحني بهجة خلاصك، وبروح رئاسي عضدني فأعلم الأثمة طرقك والمنافقون إليك يرجعون،', 'sec-04-s14.mp3'],
  [0, 'نجني من الدماء يا الله إله خلاصي، فيبتهج لساني بعدلك.', 'sec-04-s15.mp3'],
  [0, 'يا رب افتح شفتي، فيخبر فمي بتسبيحك.', 'sec-04-s16.mp3'],
  [0, 'لأنك لو آثرت الذبيحة لكنت الآن أعطي، ولكنك لا تسر بالمحرقات،', 'sec-04-s17.mp3'],
  [0, 'فالذبيحة لله روح منسحق.', 'sec-04-s18.mp3'],
  [0, 'القلب المنكسر والمتواضع لا يرذله الله، أنعم يا رب بمسرتك على صهيون،', 'sec-04-s19.mp3'],
  [0, 'ولتبن أسوار أورشليم.', 'sec-04-s20.mp3'],
  [0, 'حينئذ تسر بذبائح البر قربانا ومحرقات ويقربون على مذابحك العجول.', 'sec-04-s21.mp3'],
  [0, 'هلليلويا.', 'sec-04-s22.mp3'],
 ],
 [
  [0, 'تسبحة النوم من هذا اليوم المبارك أقدمها للمسيح ملكي والهي وأرجوه أن يغفر لي خطاياي.', 'sec-05-s01.mp3'],
 ],
 [
  [0, 'من الأعماق صرخت إليك يا رب، يا رب استمع صوتي.', 'sec-06-s01.mp3'],
  [0, 'لتكن أذناك مصغيتين إلى صوت تضرعي.', 'sec-06-s02.mp3'],
  [0, 'إن كنت للآثام راصدا يا رب، يا رب من يثبت لأن من عندك المغفرة.', 'sec-06-s03.mp3'],
  [0, 'من أجل اسمك صبرْتُ لك يا رب، صبرَتْ نفسي لناموسك.', 'sec-06-s04.mp3'],
  [0, 'انتظرت نفسي الرب من محرس الصبح إلى الليل.', 'sec-06-s05.mp3'],
  [0, 'من محرس الصبح فلينتظر إسرائيل الرب.', 'sec-06-s06.mp3'],
  [0, 'لأن الرحمة من عند الرب.', 'sec-06-s07.mp3'],
  [0, 'عظيم هو خلاصه وهو يفتدي إسرائيل من كل آثامه هلليلويا.', 'sec-06-s08.mp3'],
 ],
 [
  [0, 'يا رب لم يرتفع قلبي، ولم تستعلِ عيناي،', 'sec-07-s01.mp3'],
  [0, 'ولم أسلك في العظائم ولا في العجائب التي هي أعلى مني.', 'sec-07-s02.mp3'],
  [0, 'فان كنت لم أتضع لكن رفعت صوتي مثل الفطيم من اللبن على أمه،', 'sec-07-s03.mp3'],
  [0, 'كذلك المجازاة على نفسي.', 'sec-07-s04.mp3'],
  [0, 'فليتكل إسرائيل على الرب من الآن والى الأبد هلليلويا.', 'sec-07-s05.mp3'],
 ],
 [
  [0, 'اذكر يا رب داود وكل دعته، كيف أقسم للرب ونذر لإله يعقوب:', 'sec-08-s01.mp3'],
  [0, 'إني لا أدخل إلى مسكن بيتي، ولا أصعد على سرير فراشي،', 'sec-08-s02.mp3'],
  [0, 'ولا أعطى لعيني نوما، ولا لأجفاني نعاسا، ولا راحة لصدغيَّ،', 'sec-08-s03.mp3'],
  [0, 'إلى أن أجد موضعا للرب ومسكنا لإله يعقوبَ.', 'sec-08-s04.mp3'],
  [0, 'ها قد سمعنا به في افراته ووجدناه في موضع الغابة.', 'sec-08-s05.mp3'],
  [0, 'فلندخل إلى مساكنه ونسجد في الموضع الذي فيه استقرت قدماه.', 'sec-08-s06.mp3'],
  [1, 'قم يا رب إلى راحتك أنت وتابوت موضع قدسك.', 'sec-08-s07.mp3'],
  [1, 'كهنتك يلبسون البر وأبرارك يبتهجون.', 'sec-08-s08.mp3'],
  [1, 'من أجل داود عبدك لا ترد وجهك عن مسيحك.', 'sec-08-s09.mp3'],
  [1, 'حلف الرب لداود حقا ولا يخلف:', 'sec-08-s10.mp3'],
  [1, 'لأجعَلنَّ من ثمرة بطنك على كرسيك.', 'sec-08-s11.mp3'],
  [1, 'إن حفظ بنوك عهدي وشهاداتي التي أعلمهم إياها،', 'sec-08-s12.mp3'],
  [1, 'فبنوهم أيضا يجلسون إلى الأبد على كرسيك.', 'sec-08-s13.mp3'],
  [1, 'لأن الرب اختار صهيون ورضيها مسكنًا له.', 'sec-08-s14.mp3'],
  [1, 'هذا هو موضع راحتي إلى أبد الأبد، ههنا أسكن لأني أردته.', 'sec-08-s15.mp3'],
  [1, 'لصيدها أبارك بركة، لمساكينها أشبع خبزا، لكهنتها ألبس الخلاص وأبرارها يبتهجون ابتهاجا.', 'sec-08-s16.mp3'],
  [1, 'هناك أقيم قرنا لداود.', 'sec-08-s17.mp3'],
  [1, 'هيأتُ سراجا لمسيحي.', 'sec-08-s18.mp3'],
  [1, 'لأعدائه ألبس الخزي وعليه يزهر قدسي هلليلويا.', 'sec-08-s19.mp3'],
 ],
 [
  [0, 'هوذا ما أحسن وما أحلي أن يسكن الاخوة معا.', 'sec-09-s01.mp3'],
  [0, 'كالطيب الكائن على الرأس الذي ينزل على اللحية، لحية هارون النازلة على جيب قميصه.', 'sec-09-s02.mp3'],
  [0, 'ومثل ندى حرمون المنحدر على جبل صهيون.', 'sec-09-s03.mp3'],
  [0, 'لأن هناك أمر الرب بالبركة والحياة إلى الأبد هلليلويا.', 'sec-09-s04.mp3'],
 ],
 [
  [0, 'ها باركوا الربَّ يا عبيدَ الرب، القائمين في بيت الرب في ديار إلهنا.', 'sec-10-s01.mp3'],
  [0, 'في الليالي ارفعوا أيديكم إلى القدس وباركوا الرب.', 'sec-10-s02.mp3'],
  [0, 'يبارككم الرب من صهيون الذي خلق السماء والأرض هلليلويا.', 'sec-10-s03.mp3'],
 ],
 [
  [0, 'على أنهار بابل هناك جلسنا، فبكينا عندما تذكرنا صهيون.', 'sec-11-s01.mp3'],
  [0, 'على الصفصاف في وسطها علقنا قيثاراتنا، لأنه هناك سألنا الذين سبونا أقوالَ التسبيح.', 'sec-11-s02.mp3'],
  [0, 'والذين استاقونا إلى هناك قالوا:', 'sec-11-s03.mp3'],
  [0, 'سبحوا لنا تسبحة من تسابيح صهيون.', 'sec-11-s04.mp3'],
  [1, 'كيف نسبِّح تسبحة الرب في أرض غريبة.', 'sec-11-s05.mp3'],
  [1, 'إن نسيتك يا أورشليم أنسَ يميني، ويلتصق لساني بحنكي إن لم أذكرك،', 'sec-11-s06.mp3'],
  [1, 'إن لم أفضل أورشليم في ابتداء فرحي.', 'sec-11-s07.mp3'],
  [2, 'اذكر يا رب بني أدوم في يوم أورشليم القائلين:', 'sec-11-s08.mp3'],
  [2, 'انقضوا انقضوا حتى الأساس منها.', 'sec-11-s09.mp3'],
  [2, 'يا بنت بابل الشقية طوبى لمن يكافئك مكافأتك التي جازيتينا.', 'sec-11-s10.mp3'],
  [2, 'طوبى لمن يمسك أطفالك ويدفنهم عند الصخرة هلليلويا.', 'sec-11-s11.mp3'],
 ],
 [
  [0, 'أعترف لك يا رب من كل قلبي لأنك استمعت كل كلمات فمي.', 'sec-12-s01.mp3'],
  [0, 'أمام الملائكة أرتل لك وأسجد قدام هيكلك المقدس،', 'sec-12-s02.mp3'],
  [0, 'وأعترف لاسمك على رحمتك وحقك، لأنك قد عظمت اسمك القدوس على الكل.', 'sec-12-s03.mp3'],
  [0, 'اليوم الذي أدعوك فيه أجبني بسرعة.', 'sec-12-s04.mp3'],
  [0, 'تكثر التطلع على نفسي بقوة.', 'sec-12-s05.mp3'],
  [1, 'فليعترف لك يا رب كل ملوك الأرض.', 'sec-12-s06.mp3'],
  [1, 'لأنهم قد سمعوا سائر كلمات فمك وليسبحوا في طرق الرب.', 'sec-12-s07.mp3'],
  [1, 'لأن مجد الرب عظيم لأن الرب عال ويعاين المتواضعات والكائنات يعرفها من بعد.', 'sec-12-s08.mp3'],
  [1, 'إن سلكت في وسط الشدة فإنك تحييني.', 'sec-12-s09.mp3'],
  [1, 'على رجز الأعداء مددت يدك وخلصتني يمينك.', 'sec-12-s10.mp3'],
  [1, 'الرب يجازي عني، يا رب رحمتك دائمة إلى الأبد.', 'sec-12-s11.mp3'],
  [1, 'أعمال يديك يا رب لا تتركها هلليلويا.', 'sec-12-s12.mp3'],
 ],
 [
  [0, 'يا رب إليك صرخت فاستمع لي.', 'sec-13-s01.mp3'],
  [0, 'أنصت إلى صوت تضرعي، إذا ما صرختُ إليك.', 'sec-13-s02.mp3'],
  [0, 'لتستقم صلاتي كالبخور قدامك.', 'sec-13-s03.mp3'],
  [0, 'وليكن رفع يدي كذبيحة مسائية.', 'sec-13-s04.mp3'],
  [0, 'ضع يا رب حافظا لفمي، وبابا حصينا لشفتي.', 'sec-13-s05.mp3'],
  [0, 'ولا تمل قلبي إلى كلام الشر،', 'sec-13-s06.mp3'],
  [0, 'فيتعلل بعلل في الخطايا مع أناس فاعلي الإثم، ولا أتفق مع مختاريهم.', 'sec-13-s07.mp3'],
  [0, 'فليؤدبني الصديق برحمة ويوبخني.', 'sec-13-s08.mp3'],
  [0, 'أما زيت الخاطئ فلا يدهن رأسي، لأن صلاتي أيضا بمسرة.', 'sec-13-s09.mp3'],
  [0, 'قد ابتُلِع أقوياؤهم عند الصخرة، يسمعون كلماتي لأنهم استلذوا.', 'sec-13-s10.mp3'],
  [0, 'مثل شحم الأرض انشقوا على الأرض.', 'sec-13-s11.mp3'],
  [0, 'تبددت عظامهم عند الجحيم، لأن عيوننا إليك يا رب،', 'sec-13-s12.mp3'],
  [0, 'يا رب عليك توكلت فلا تقتل نفسي.', 'sec-13-s13.mp3'],
  [0, 'احفظني من الفخ الذي قد نصبوه لي.', 'sec-13-s14.mp3'],
  [0, 'ومن شكوك فاعلي الإثم.', 'sec-13-s15.mp3'],
  [0, 'يسقط الخطاة في شبكتهم، وأكون أنا وحدي حتى يجوزَ الإثم هلليلويا', 'sec-13-s16.mp3'],
 ],
 [
  [0, 'بصوتي إلى الرب صرختُ، بصوتي إلى الرب تضرعتُ.', 'sec-14-s01.mp3'],
  [0, 'أسكب أمامه توسلي.', 'sec-14-s02.mp3'],
  [0, 'أبث لديه ضيقي، عند فناء روحي مني وأنت علمتَ سبلي.', 'sec-14-s03.mp3'],
  [0, 'في الطريق التي أسلك أخفوا لي فخا،', 'sec-14-s04.mp3'],
  [0, 'تأملت عن اليمين وأبصرت فلم يكن من يعرفني.', 'sec-14-s05.mp3'],
  [0, 'ضاع المهرب مني وليس من يسأل عن نفسي.', 'sec-14-s06.mp3'],
  [0, 'فصرختُ إليك يا رب وقلت:', 'sec-14-s07.mp3'],
  [0, 'أنت هو رجائي وحظي في أرض الأحياء.', 'sec-14-s08.mp3'],
  [0, 'أنصت إلى طلبتي فإنني قد تذللتُ جدا.', 'sec-14-s09.mp3'],
  [0, 'نجني من الذين يضطهدونني لأنهم قد اعتزوا أكثر مني.', 'sec-14-s10.mp3'],
  [0, 'أخرج من الحبس نفسي، لكي أشكر اسمك يا رب.', 'sec-14-s11.mp3'],
  [0, 'إياي ينتظر الصديقون حتى تجازيني هلليلويا.', 'sec-14-s12.mp3'],
 ],
 [
  [0, 'سبحي يا نفسي الربَّ، أسبح الرب في حياتي وأرتل لإلهي ما دمت موجودا.', 'sec-15-s01.mp3'],
  [0, 'لا تتكلوا على الرؤساء ولا على بني البشر الذين ليس عندهم خلاص.', 'sec-15-s02.mp3'],
  [0, 'تخرج روحهم فيعودون إلى ترابهم.', 'sec-15-s03.mp3'],
  [0, 'في ذلك اليوم تهلك كافة أفكارهم.', 'sec-15-s04.mp3'],
  [1, 'طوبى لمن إله يعقوب معينه.', 'sec-15-s05.mp3'],
  [1, 'واتكاله على الرب إلهه، الذي صنع السماء والأرض والبحر وكل ما فيها.', 'sec-15-s06.mp3'],
  [1, 'الحافظ العدل إلى الدهر، الصانع الحكم للمظلومين المعطي الطعام للجياع.', 'sec-15-s07.mp3'],
  [1, 'الرب يحل المربوطين الرب يقيم الساقطين.', 'sec-15-s08.mp3'],
  [1, 'الرب يُحَكِّم العميان.', 'sec-15-s09.mp3'],
  [1, 'الرب يحب الصديقين.', 'sec-15-s10.mp3'],
  [1, 'الرب يحفظ الغرباء، ويعضد اليتيم والأرملة.', 'sec-15-s11.mp3'],
  [1, 'ويبيد طرق الخطاة.', 'sec-15-s12.mp3'],
  [1, 'يملك الرب إلى الدهر، وإلهك يا صهيون من جيل إلى جيل هلليلويا .', 'sec-15-s13.mp3'],
 ],
 [
  [0, 'سبحوا الرب فان المزمور جيد، ولإلهنا يلذ التسبيح.', 'sec-16-s01.mp3'],
  [0, 'الرب يبني أورشليم.', 'sec-16-s02.mp3'],
  [0, 'الرب يجمع متفرقي إسرائيل.', 'sec-16-s03.mp3'],
  [0, 'الرب يشفي المنكسري القلوب، ويجبر جميع كسرهم.', 'sec-16-s04.mp3'],
  [0, 'المحصي كثرة الكواكب، ولكافتها يعطي أسماء.', 'sec-16-s05.mp3'],
  [0, 'عظيم هو الرب وعظيمة هي قوته، ولا إحصاء لفهمه.', 'sec-16-s06.mp3'],
  [0, 'الرب يرفع الودعاء ويذل الخطاة إلى الأرض.', 'sec-16-s07.mp3'],
  [1, 'ابتدئوا للرب بالاعتراف، رتلوا لإلهنا بالقيثارة.', 'sec-16-s08.mp3'],
  [1, 'الذي يجلل السماء بالغمام، الذي يهيئ للأرض المطر،', 'sec-16-s09.mp3'],
  [1, 'الذي يُنبت العشب على الجبال، والخضرة لخدمة البشر، ويعطي البهائم طعامها،', 'sec-16-s10.mp3'],
  [1, 'ولفراخ الغربان التي تدعوه.', 'sec-16-s11.mp3'],
  [1, 'لا يؤْثر قوة الفرس ولا يسر بساقي الرجل،', 'sec-16-s12.mp3'],
  [1, 'بل يسر الرب بخائفيه وبالراجين رحمته هلليلويا.', 'sec-16-s13.mp3'],
 ],
 [
  [0, 'سبحي الرب يا أورشليم، سبحي إلهك يا صهيون.', 'sec-17-s01.mp3'],
  [0, 'لأنه قد قوى مغاليق أبوابك وبارك بنيك فيك.', 'sec-17-s02.mp3'],
  [0, 'الذي جعل تخومَك في سلام، ويملأك من شحم الحنطة.', 'sec-17-s03.mp3'],
  [0, 'الذي يرسل كلمته إلى الأرض فيسرع قوله عاجلا جدا.', 'sec-17-s04.mp3'],
  [0, 'المعطي الثلج كالصوف، المذري الضباب كالرماد، ويلقي الجليد مثل الفتات.', 'sec-17-s05.mp3'],
  [0, 'قدام وجه برْدِه من يقوم.', 'sec-17-s06.mp3'],
  [0, 'يرسل كلمته فتذيبه، تهب ريحه فتسيل المياه.', 'sec-17-s07.mp3'],
  [0, 'المخبر كلمته ليعقوب وفرائضه وأحكامه لإسرائيل.', 'sec-17-s08.mp3'],
  [0, 'لم يصنع هكذا بكل الأمم، وأحكامُه لم يوضحها لهم هلليلويا.', 'sec-17-s09.mp3'],
 ],
 [
  [0, 'وإذا إنسان كان بأورشليم اسمه سمعان،', 'sec-18-s01.mp3'],
  [0, 'وهذا الإنسان كان بارا تقيا متوقعا تعزية إسرائيل، والروح القدس كان عليه.', 'sec-18-s02.mp3'],
  [0, 'وكان قد أعلم بوحي من الروح القدس أنه لا يرى الموت قبل أن يعاين المسيح الرب.', 'sec-18-s03.mp3'],
  [0, 'فأقبل بالروح إلى الهيكل.', 'sec-18-s04.mp3'],
  [0, 'ولما دخل بالطفل يسوع أبواه ليصنعا عنه كما يجب في الناموس،', 'sec-18-s05.mp3'],
  [0, 'حمله سمعان على ذراعيه وبارك الله قائلا:', 'sec-18-s06.mp3'],
  [0, 'الآن يا سيدي تطلق عبدك بسلام حسب قولك،', 'sec-18-s07.mp3'],
  [0, 'لأن عيني قد أبصرتا خلاصك الذي أعددته قدام جميع الشعوب.', 'sec-18-s08.mp3'],
  [0, 'نورا تجلى للأمم، ومجدا لشعبك إسرائيل.', 'sec-18-s09.mp3'],
  [0, '(والمجد لله دائما)', 'sec-18-s10.mp3'],
 ],
 [
  [0, 'هوذا أنا عتيد أن أقف أمام الديان العادل،', 'sec-19-s01.mp3'],
  [0, 'مرعوبا ومرتعبا من كثرة ذنوبي، لأن العمر المنقضي في الملاهي يستوجب الدينونة.', 'sec-19-s02.mp3'],
  [0, 'لكن توبي يا نفسي مادمتِ في الأرض ساكنة، لأن التراب في القبر لا يسبح.', 'sec-19-s03.mp3'],
  [0, 'وليس في الموتى من يذكر، ولا في الجحيم من يشكر.', 'sec-19-s04.mp3'],
  [0, 'بل انهضي من رقاد الكسل وتضرعي إلى المخلص بالتوبة قائلة:', 'sec-19-s05.mp3'],
  [0, 'اللهم ارحمني وخلصني.', 'sec-19-s06.mp3'],
  [0, '(ذوكصابتري كيه إيو كي آجيو ابنيفماتي Doxa Patri ke Uiw ke \\`agiw \\`Pneumati -', 'sec-19-s07.mp3'],
  [1, 'المجد للآب والابن والروح القدس).', 'sec-19-s08.mp3'],
  [2, 'لو كان العمر ثابتا وهذا العالم مؤبدا،', 'sec-19-s09.mp3'],
  [2, 'لكان لك يا نفسي حجة واضحة،', 'sec-19-s10.mp3'],
  [2, 'لكن إذا انكشفت أفعالك الرديئة وشرورك القبيحة أمام الديان العادل،', 'sec-19-s11.mp3'],
  [2, 'فأيَّ جواب تجيبين وأنت على سرير الخطايا منطرحة، وفى إخضاع الجسد متهاونة؟', 'sec-19-s12.mp3'],
  [2, 'أيها المسيح إلهنا لكرسي حكمك المرهوب أفزع، ولمجلس دينونتك أخشع،', 'sec-19-s13.mp3'],
  [2, 'ولنور شعاع لاهوتك أجزع، أنا الشقي المتدنس،', 'sec-19-s14.mp3'],
  [2, 'الراقد على فراشي المتهاون في حياتي.', 'sec-19-s15.mp3'],
  [2, 'لكنى أتخذ صورة العشار قارعا صدري، قائلا:', 'sec-19-s16.mp3'],
  [2, 'اللهم اغفر لي فإني خاطى.', 'sec-19-s17.mp3'],
  [2, '(كي نين، كي آ إي،', 'sec-19-s18.mp3'],
  [2, 'كي ايستوس إي أوناس تون إي أونون آمين Ke nun ke \\`a\\`i ke ic touc \\`e\\`wnac twn \\`e\\`wnwn \\`amyn - الآن وكل أوان وإلى دهر الداهرين آمين).', 'sec-19-s19.mp3'],
  [3, 'أيتها العذراء الطاهرة أسبلي ظلك السريع المعونة على عبدك.', 'sec-19-s20.mp3'],
  [3, 'وأبعدي أمواج الأفكار الرديئة عنى.', 'sec-19-s21.mp3'],
  [3, 'وأنهضي نفسي المريضة للصلاة والسهر، لأنها استغرقت في سُبات عميق.', 'sec-19-s22.mp3'],
  [3, 'فإنك أم قادرة رحيمة معينة، والدة ينبوع الحياة، ملكي والهي، يسوع المسيح رجائي.', 'sec-19-s23.mp3'],
 ],
 [
  [0, 'تفضل يا رب أن تحفظنا في هذا اليوم بغير خطية.', 'sec-20-s01.mp3'],
  [0, 'مبارك أنت أيها الرب إله آبائنا ومتزايد بركة، واسمك القدوس مملوء مجدا إلى الأبد.', 'sec-20-s02.mp3'],
  [0, 'أمين.', 'sec-20-s03.mp3'],
  [0, 'فلتكن رحمتك علينا يا رب كمثل اتكالنا عليك، لأن أعين الكل تترجاك،', 'sec-20-s04.mp3'],
  [0, 'لأنك أنت الذي تعطيهم طعامهم في حينه.', 'sec-20-s05.mp3'],
  [0, 'اسمعنا يا الله مخلصنا يا رجاء أقطار الأرض كلها.', 'sec-20-s06.mp3'],
  [0, 'وأنت يا رب تحفظنا وتنجينا من هذا الجيل وإلى الأبد.', 'sec-20-s07.mp3'],
  [0, 'أمين.', 'sec-20-s08.mp3'],
  [1, 'مبارك أنت يا رب، علمني عدلك، مبارك أنت يا رب، فهمني حقوقك.', 'sec-20-s09.mp3'],
  [1, 'مبارك أنت يا رب، أنر لي برك.', 'sec-20-s10.mp3'],
  [1, 'يا رب رحمتك دائمة إلى الأبد.', 'sec-20-s11.mp3'],
  [1, 'أعمال يديك يا رب لا ترفضها، لأنك صرت لي ملجأ من جيل إلى جيل.', 'sec-20-s12.mp3'],
  [2, 'أنا طلبت الرب وقلت:', 'sec-20-s13.mp3'],
  [2, 'ارحمني وخلص نفسي، فإني أخطأت إليك.', 'sec-20-s14.mp3'],
  [2, 'يا رب التجأت إليك فخلصني، وعلمني أن أصنع مشيئتك.', 'sec-20-s15.mp3'],
  [2, 'لأنك أنت هو إلهي، وعندك ينبوع الحياة، وبنورك يا رب نعاين النور.', 'sec-20-s16.mp3'],
  [2, 'فلتأت رحمتك للذين يعرفونك، وبرك للمستقيمي القلوب.', 'sec-20-s17.mp3'],
  [2, 'لك تجب البركة.', 'sec-20-s18.mp3'],
  [2, 'لك يحق التسبيح.', 'sec-20-s19.mp3'],
  [2, 'لك ينبغي التمجيد، أيها الآب والابن والروح القدس، الكائن منذ البدء والآن وإلى الأبد.', 'sec-20-s20.mp3'],
  [2, 'آمين.', 'sec-20-s21.mp3'],
  [2, 'جيد هو الاعتراف للرب، والترتيل لاسمك أيها العلي.', 'sec-20-s22.mp3'],
  [2, 'أن يخبر برحمتك في الغدوات، وحقك في كل ليلة.', 'sec-20-s23.mp3'],
 ],
 [
  [0, 'قدوس الله، قدوس القوى، قدوس الحي الذي لا يموت، الذي ولد من العذراء، ارحمنا.', 'sec-21-s01.mp3'],
  [0, 'قدوس الله، قدوس القوى، قدوس الحي الذي لا يموت، الذي صلب عنا، ارحمنا.', 'sec-21-s02.mp3'],
  [0, 'قدوس الله، قدوس القوى، قدوس الحي الذي لا يموت،', 'sec-21-s03.mp3'],
  [0, 'الذي قام من الأموات وصعد إلى السموات، ارحمنا.', 'sec-21-s04.mp3'],
  [0, 'المجد للآب والابن والروح القدس، الآن وكل أوان وإلى دهر الدهور.', 'sec-21-s05.mp3'],
  [0, 'أمين.', 'sec-21-s06.mp3'],
  [0, 'أيها الثالوث القدوس ارحمنا.', 'sec-21-s07.mp3'],
  [0, 'أيها الثالوث القدوس ارحمنا.', 'sec-21-s08.mp3'],
  [0, 'أيها الثالوث القدوس ارحمنا.', 'sec-21-s09.mp3'],
  [1, 'يا رب اغفر لنا خطايانا.', 'sec-21-s10.mp3'],
  [1, 'يا رب اغفر لنا آثامنا.', 'sec-21-s11.mp3'],
  [1, 'يا رب اغفر لنا زلاتنا.', 'sec-21-s12.mp3'],
  [1, 'يا رب افتقد مرضى شعبك، اشفهم من أجل اسمك القدوس.', 'sec-21-s13.mp3'],
  [1, 'آباؤنا وإخوتنا الذين رقدوا، يا رب نيح نفوسهم.', 'sec-21-s14.mp3'],
  [1, 'يا من هو بلا خطية، يا رب ارحمنا.', 'sec-21-s15.mp3'],
  [1, 'يا من بلا خطية، يا رب أعنا، واقبل طلباتنا إليك.', 'sec-21-s16.mp3'],
  [1, 'لأن لك المجد والعزة والتقديس المثلث.', 'sec-21-s17.mp3'],
  [1, 'يا رب ارحم.', 'sec-21-s18.mp3'],
  [1, 'يا رب ارحم يا رب بارك.', 'sec-21-s19.mp3'],
  [1, 'أمين.', 'sec-21-s20.mp3'],
  [2, 'واجعلنا مستحقين أن نقول بشكر:', 'sec-21-s21.mp3'],
  [2, 'أبانا الذي في السموات.', 'sec-21-s22.mp3'],
  [2, '.', 'sec-21-s23.mp3'],
  [2, '.', 'sec-21-s24.mp3'],
  [2, '.', 'sec-21-s25.mp3'],
 ],
 [
  [0, 'السلام لك.', 'sec-22-s01.mp3'],
  [0, 'نسألك أيتها القديسة الممتلئة مجدا العذراء كل حين، والدة الإله أم المسيح،', 'sec-22-s02.mp3'],
  [0, 'أصعدي صلواتنا إلى ابنك الحبيب ليغفر لنا خطايانا.', 'sec-22-s03.mp3'],
  [1, 'السلام للتي ولدت لنا النور الحقيقي المسيح إلهنا، العذراء القديسة،', 'sec-22-s04.mp3'],
  [1, 'اسألي الرب عنا، ليصنع رحمة مع نفوسنا، ويغفر لنا خطايانا.', 'sec-22-s05.mp3'],
  [2, 'أيتها العذراء مريم والدة الإله، القديسة الشفيعة الأمينة لجنس البشرية،', 'sec-22-s06.mp3'],
  [2, 'اشفعي فينا أمام المسيح الذي ولدته لكي ينعم علينا بغفران خطايانا.', 'sec-22-s07.mp3'],
  [3, 'السلام لك أيتها العذراء الملكة الحقيقية، السلام لفخر جنسنا، ولدت لنا عمانوئيل.', 'sec-22-s08.mp3'],
  [3, 'نسألك:', 'sec-22-s09.mp3'],
  [3, 'اذكرينا، أيتها الشفيعة المؤتمنة، أمام ربنا يسوع المسيح، ليغفر لنا خطايانا.', 'sec-22-s10.mp3'],
 ],
 [
  [0, 'نعظمك يا أم النور الحقيقي، ونمجدك أيتها العذراء القديسة، والدة الإله،', 'sec-23-s01.mp3'],
  [0, 'لأنك ولدت لنا مخلص العالم، أتى وخلص نفوسنا.', 'sec-23-s02.mp3'],
  [1, 'المجد لكَ يا سيدنا وملكنا المسيح، فخر الرسل، إكليل الشهداء تهليل الصديقين،', 'sec-23-s03.mp3'],
  [1, 'ثبات الكنائس، غفران الخطايا.', 'sec-23-s04.mp3'],
  [2, 'نبشر بالثالوث القدوس، لاهوت واحد، نسجد له ونمجده.', 'sec-23-s05.mp3'],
  [2, 'يا رب ارحم.', 'sec-23-s06.mp3'],
  [2, 'يا رب ارحم.', 'sec-23-s07.mp3'],
  [2, 'يا رب بارك.', 'sec-23-s08.mp3'],
  [2, 'أمين.', 'sec-23-s09.mp3'],
 ],
 [
  [0, 'بالحقيقة نؤمن بإله واحد، الله الآب، ضابط الكل، خالق السماء والأرض،', 'sec-24-s01.mp3'],
  [0, 'ما يُرَى وما لا يرى.', 'sec-24-s02.mp3'],
  [1, 'نؤمن برب واحد يسوع المسيح، ابن الله الوحيد،', 'sec-24-s03.mp3'],
  [1, 'المولود من الآب قبل كل الدهور، نور من نور،', 'sec-24-s04.mp3'],
  [1, 'إله حق من إله حق، مولود غير مخلوق، مساو للآب في الجوهر،', 'sec-24-s05.mp3'],
  [1, 'الذي به كان كل شيء.', 'sec-24-s06.mp3'],
  [1, 'هذا الذي من أجلنا نحن البشر، ومن أجل خلاصنا، نزل من السماء،', 'sec-24-s07.mp3'],
  [1, 'وتجسد من الروح القدس ومن مريم العذراء، وتأنس.', 'sec-24-s08.mp3'],
  [1, 'وصلب عنا على عهد بيلاطس البنطي.', 'sec-24-s09.mp3'],
  [1, 'وتألم وقبر وقام من بين الأموات في اليوم الثالث كما في الكتب،', 'sec-24-s10.mp3'],
  [1, 'وصعد إلى السموات، وجلس عن يمين أبيه،', 'sec-24-s11.mp3'],
  [1, 'وأيضا يأتي في مجده ليدين الأحياء والأموات، الذي ليس لملكه انقضاء.', 'sec-24-s12.mp3'],
  [2, 'نعم نؤمن بالروح القدس، الرب المحيى المنبثق من الآب.', 'sec-24-s13.mp3'],
  [2, 'نسجد له ونمجده مع الآب والابن، الناطق في الأنبياء.', 'sec-24-s14.mp3'],
  [3, 'وبكنيسة واحدة مقدسة جامعة رسولية.', 'sec-24-s15.mp3'],
  [4, 'ونعترف بمعمودية واحدة لمغفرة الخطايا.', 'sec-24-s16.mp3'],
  [5, 'وننتظر قيامة الأموات وحياة الدهر الآتي.', 'sec-24-s17.mp3'],
  [5, 'أمين.', 'sec-24-s18.mp3'],
  [6, 'كيرياليسون (يا رب ارحم) 41 مرة', 'sec-24-s19.mp3'],
 ],
 [
  [0, 'قدوس، قدوس، قدوس، رب الصباؤوت.', 'sec-25-s01.mp3'],
  [0, 'السماء والأرض مملوءتان من مجدك وكرامتك.', 'sec-25-s02.mp3'],
  [0, 'ارحمنا يا الله الآب ضابط الكل.', 'sec-25-s03.mp3'],
  [0, 'أيها الثالوث القدوس ارحمنا.', 'sec-25-s04.mp3'],
  [0, 'أيها الرب إله القوات كن معنا، لأنه ليس لنا معين في شدائدنا وضيقاتنا سواك.', 'sec-25-s05.mp3'],
  [1, 'حل واغفر واصفح لنا يا الله عن سيئاتنا،', 'sec-25-s06.mp3'],
  [1, 'التي صنعناها بإرادتنا والتي صنعناها بغير إرادتنا،', 'sec-25-s07.mp3'],
  [1, 'التي فعلناها بمعرفة والتي فعلناها بغير معرفة، الخفية والظاهرة.', 'sec-25-s08.mp3'],
  [1, 'يا رب اغفرها لنا، من أجل اسمك القدوس الذي دعي علينا.', 'sec-25-s09.mp3'],
  [1, 'كرحمتك يا رب وليس كخطايانا.', 'sec-25-s10.mp3'],
  [2, 'واجعلنا مستحقين أن نقول بشكر:', 'sec-25-s11.mp3'],
  [2, 'أبانا الذي في السموات.', 'sec-25-s12.mp3'],
  [2, '.', 'sec-25-s13.mp3'],
 ],
 [
  [0, 'يا رب جميع ما أخطأنا به إليك في هذا اليوم،', 'sec-26-s01.mp3'],
  [0, 'إن كان بالفعل أو بالقول أو بالفكر أو بجميع الحواس،', 'sec-26-s02.mp3'],
  [0, 'فاصفح واغفر لنا من أجل اسمك القدوس، كصالح ومحب للبشر.', 'sec-26-s03.mp3'],
  [0, 'وأنعم علينا اللهم بليلة سالمة، وبهذا النوم طاهرا من كل قلق.', 'sec-26-s04.mp3'],
  [0, 'وأرسل لنا ملاك السلامة ليحرسنا من كل شر، ومن كل ضربة،', 'sec-26-s05.mp3'],
  [0, 'ومن كل تجربة العدو.', 'sec-26-s06.mp3'],
  [0, 'بالنعمة والرأفات ومحبة البشر اللواتي لابنك الوحيد ربنا وإلهنا ومخلصنا يسوع المسيح.', 'sec-26-s07.mp3'],
  [0, 'هذا الذي من قبله يليق بك معه المجد والإكرام والعزة.', 'sec-26-s08.mp3'],
  [0, 'مع الروح القدس المحيي المساوي لك، الآن وكل أوان وإلى دهر الدهور.', 'sec-26-s09.mp3'],
  [0, 'آمين.', 'sec-26-s10.mp3'],
 ],
 [
  [0, 'ارحمنا يا الله ثم ارحمنا.', 'sec-27-s01.mp3'],
  [0, 'يا من في كل وقت وكل ساعة، في السماء وعلى الأرض، مسجود له وممجد.', 'sec-27-s02.mp3'],
  [0, 'المسيح إلهنا الصالح، الطويل الروح، الكثير الرحمة، الجزيل التحنن،', 'sec-27-s03.mp3'],
  [0, 'الذي يحب الصديقين ويرحم الخطاة الذين أولهم أنا.', 'sec-27-s04.mp3'],
  [0, 'الذي لا يشاء موت الخاطئ مثل ما يرجع ويحيا.', 'sec-27-s05.mp3'],
  [0, 'الداعي الكل إلى الخلاص لأجل الموعد بالخيرات المنتظرة.', 'sec-27-s06.mp3'],
  [1, 'يا رب اقبل منا في هذه الساعة وكل ساعة طلباتنا.', 'sec-27-s07.mp3'],
  [1, 'سهل حياتنا، وأرشدنا إلى العمل بوصاياك.', 'sec-27-s08.mp3'],
  [1, 'قدس أرواحنا.', 'sec-27-s09.mp3'],
  [1, 'طهر أجسامنا.', 'sec-27-s10.mp3'],
  [1, 'قوم أفكارنا.', 'sec-27-s11.mp3'],
  [1, 'نق نياتنا.', 'sec-27-s12.mp3'],
  [1, 'اشف أمراضنا واغفر خطايانا.', 'sec-27-s13.mp3'],
  [1, 'ونجنا من كل حزن رديء ووجع قلب.', 'sec-27-s14.mp3'],
  [1, 'أحطنا بملائكتك القديسين، لكي نكون بمعسكرهم محفوظين ومرشدين،', 'sec-27-s15.mp3'],
  [1, 'لنصل إلى اتحاد الإيمان وإلى معرفة مجدك غير المحسوس وغير المحدود،', 'sec-27-s16.mp3'],
  [1, 'فإنك مبارك إلى الأبد.', 'sec-27-s17.mp3'],
  [1, 'أمين.', 'sec-27-s18.mp3'],
  [2, 'اللهم اجعلنا مستحقين أن نقول بشكر:', 'sec-27-s19.mp3'],
  [2, 'أبانا الذي في السموات.', 'sec-27-s20.mp3'],
  [2, '.', 'sec-27-s21.mp3'],
  [2, '.', 'sec-27-s22.mp3'],
 ],
];

/* صور الصلوات: ١٦ صورة بتغطي الـ٢٧ قسم (الخريطة اللي اتوافق عليها).
   رقم في المصفوفة = رقم الصورة لكل قسم بالترتيب. */
const NOM_IMG = [1, 2, 3, 4, 1, 5, 5, 5, 5, 5, 6, 7, 8, 9, 10, 10, 10, 11, 12, 13, 14, 14, 15, 15, 14, 16, 13];
function nomImgFile(i) { return 'assets/prayer/pray-' + String(NOM_IMG[i] || 1).padStart(2, '0') + '.webp'; }
/* نقطة التركيز لكل صورة: الافتراضي من فوق، وكل صورة ليها ضبطها لو الشخصية واطية */
const NOM_IMG_POS = ['center top', 'center top', 'center top', 'center top', 'center 34%', 'center top', 'center top',
  'center top', 'center 28%', 'center top', 'center top', 'center top', 'center 10%', 'center top', 'center top', 'center 23%'];
function nomImgPos(i) { return NOM_IMG_POS[(NOM_IMG[i] || 1) - 1] || 'center top'; }

/* أسطر بتتكتب بس ومش بتتقري: أسطر الرموز (نقطة واحدة) + سطر إرشادي واحد.
   مفيش ملفات صوت ليهم، ومش بنحاول نقراهم بصوت الجهاز. */
const NOM_NOAUDIO = new Set(['sec-21-s23.mp3', 'sec-21-s24.mp3', 'sec-21-s25.mp3',
  'sec-25-s13.mp3', 'sec-27-s21.mp3', 'sec-27-s22.mp3', 'sec-24-s19.mp3']);

function nomHtml(t) {
  const esc = String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\u00a8/g, '');
  return esc.replace(/[A-Za-z`'‘’\\][A-Za-z`'‘’\\\s.,;:\-]*[A-Za-z`'‘’\\](?:\s*-)?/g, function (m) {
    return '<bdi dir="ltr">' + m + '</bdi>';
  });
}

/* ---------- صلاة النوم كاملة ---------- */
let nomIdx = 0;
function renderNom() {
  stopNomAudio();
  show('s-nom');
  hideHand();
  setTeach(null);
  const box = $('#nomList');
  box.innerHTML = '';
  NOM.forEach((s, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'nom-item';
    b.innerHTML = '<span class="nom-n">' + arNum(i + 1) + '</span><span class="nom-t">' + s.h + '</span>';
    b.onclick = () => { hideHand(); go('nom/' + (i + 1)); };
    box.appendChild(b);
  });
  $('#nomCount').textContent = arNum(NOM.length) + ' قسم';
  $('#nomBack').onclick = () => { hideHand(); go('hub'); };
  $('#nomStart').onclick = () => { hideHand(); go('nom/1'); };
  $('#nomDone').onclick = () => { hideHand(); speakThen('ui-nom-play', () => go('order')); };
  speak('ui-nom-q');
}

function renderNomRead(n) {
  const i = Math.max(0, Math.min(NOM.length - 1, (n || 1) - 1));
  nomIdx = i;
  const s = NOM[i];
  stopNomAudio();
  show('s-nomread');
  hideHand();
  setTeach(null);
  $('#nomTitle').textContent = s.h;
  $('#nomPos').textContent = arNum(i + 1) + ' من ' + arNum(NOM.length);
  const b = $('#nomBody');
  b.innerHTML = '';
  const sent = NOM_SENT[i] || [];
  if (sent.length) {
    /* كل جملة ليها span لوحدها — عشان تتعلّم وهي بتتقري وتتلمس لو حب يعيدها */
    let cur = -1, para = null;
    sent.forEach((x, k) => {
      if (x[0] !== cur) {
        cur = x[0];
        para = document.createElement('p');
        para.className = 'nom-p';
        b.appendChild(para);
      }
      if (!nomHasWord(x[1]) || NOM_NOAUDIO.has(x[2])) { para.appendChild(document.createTextNode(nomHtml(x[1]) + ' ')); return; }
      const sp = document.createElement('span');
      sp.className = 'nom-s';
      sp.dataset.k = k;
      sp.innerHTML = nomHtml(x[1]);
      sp.onclick = () => nomPlayFrom(k);
      para.appendChild(sp);
      para.appendChild(document.createTextNode(' '));
    });
  } else {
    s.p.forEach(t => {
      const p = document.createElement('p');
      p.className = 'nom-p';
      p.innerHTML = nomHtml(t);
      b.appendChild(p);
    });
  }
  b.scrollTop = 0;
  /* صورة القسم: بتتحمّل لما القسم يتفتح بس — مفيش صور صلوات في أول رسم */
  const hero = $('#nomHero');
  if (hero) {
    hero.innerHTML = '';
    hero.hidden = true;
    const im = new Image();
    im.className = 'nom-hero-img';
    im.alt = '';
    im.onload = () => { if (nomIdx === i) hero.hidden = false; };
    im.onerror = () => { hero.hidden = true; };
    im.style.objectPosition = nomImgPos(i);
    im.src = nomImgFile(i);
    hero.appendChild(im);
    if (NOM_IMG[i + 1] !== undefined && NOM_IMG[i + 1] !== NOM_IMG[i]) { const w = new Image(); w.src = nomImgFile(i + 1); }
  }
  $('#nomPrev').disabled = i <= 0;
  $('#nomNext').disabled = i >= NOM.length - 1;
  $('#nomPrev').onclick = () => { if (i > 0) go('nom/' + i); };
  $('#nomNext').onclick = () => { if (i < NOM.length - 1) go('nom/' + (i + 2)); };
  $('#nomList2').onclick = () => { hideHand(); go('nom'); };
  /* تسجيل التقدّم لمعرض البطولات */
  try {
    const p = today();
    p.nom = Math.max(Number(p.nom) || 0, i + 1);
    if (!p.times) p.times = {};
    if (!p.times.nom) p.times.nom = Date.now();
    saveDB();
  } catch (e) {}
  $('#nomListen').onclick = () => {
    if (nomPlaying || (nomA && !nomA.paused)) { nomStopPlayback(); return; }
    nomListen();
  };
  /* الطفل اللي مش بيقرا: القسم بيتقري لوحده أول ما يفتح */
  nomListen();
}

function stopNomAudio() {
  if (nomGap) { clearTimeout(nomGap); nomGap = null; }
  nomPlaying = false;
  if (nomA) {
    try { nomA.onended = null; nomA.onerror = null; nomA.pause(); nomA.removeAttribute('src'); nomA.load(); } catch (e) {}
    nomA = null;
  }
  setNomListenUI(false);
}
function nomFile(i) { return 'assets/audio/nom-' + (i + 1 < 10 ? '0' : '') + (i + 1) + '.mp3'; }
function nomSpeakDevice(s) {
  let k = 0;
  const next = () => { if (k >= s.p.length) return; const t = s.p[k++]; tts(t, next); };
  next();
}
/* زرار السماع: يبان عليه إن الصوت شغال ويدّي وقف */
function setNomListenUI(playing) {
  const b = $('#nomListen');
  if (!b) return;
  b.innerHTML = '<svg class="ic" aria-hidden="true"><use href="#' + (playing ? 'ic-stop' : 'ic-speaker') + '"/></svg>' +
                '<span>' + (playing ? 'وقّف' : 'اسمع') + '</span>';
  b.classList.toggle('on', !!playing);
  b.setAttribute('aria-pressed', playing ? 'true' : 'false');
}

function nomHasWord(x) { return /[\u0621-\u064A]/.test(String(x || '')); }
function nomSkipAt(k) {
  const x = (NOM_SENT[nomIdx] || [])[k] || [];
  return !nomHasWord(x[1]) || NOM_NOAUDIO.has(x[2]);
}
function nomSentFile(k) {
  const list = NOM_SENT[nomIdx] || [];
  return list[k] ? 'assets/audio/' + list[k][2] : '';
}
/* بيسخّن الجملة اللي بعدها بس — مش السكشن كله */
function nomWarm(k) {
  const len = (NOM_SENT[nomIdx] || []).length;
  while (k < len && nomSkipAt(k)) k++;
  const f = nomSentFile(k);
  if (!f) return;
  try {
    const url = f + AUDIO_VER;
    if (!nomPre[url]) {
      const a = new Audio(); a.preload = 'auto'; a.src = url; nomPre[url] = a;
      const keys = Object.keys(nomPre);
      if (keys.length > 6) delete nomPre[keys[0]];
    }
  } catch (e) {}
}
/* السكشن الجاي: أول جملة فيه بس */
function nomWarmNextSection() {
  const list = NOM_SENT[nomIdx + 1] || [];
  if (!list.length) return;
  try {
    const url = 'assets/audio/' + list[0][2] + AUDIO_VER;
    if (!nomPre[url]) { const a = new Audio(); a.preload = 'auto'; a.src = url; nomPre[url] = a; }
  } catch (e) {}
}
function nomMark(k) {
  const b = $('#nomBody');
  if (!b) return;
  Array.prototype.forEach.call(b.querySelectorAll('.nom-s'), el => el.classList.toggle('on', +el.dataset.k === k));
  const el = b.querySelector('.nom-s.on');
  if (el && el.scrollIntoView) { try { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { el.scrollIntoView(); } }
}
function nomClearMark() {
  const b = $('#nomBody');
  if (b) Array.prototype.forEach.call(b.querySelectorAll('.nom-s'), el => el.classList.remove('on'));
}
function nomStopPlayback() {
  nomPlaying = false;
  if (nomGap) { clearTimeout(nomGap); nomGap = null; }
  stopNomAudio();
  nomClearMark();
}
/* بيرجع للسكشن القديم (ملف واحد للقسم كله) لو جُمل القسم لسه ما اتسجلتش */
function nomLegacyPlay() {
  const i = nomIdx, s = NOM[i];
  if (!s) return;
  nomPlaying = true;
  const a = new Audio(nomFile(i) + AUDIO_VER);
  nomA = a; a.preload = 'auto';
  let fell = false;
  const fallback = () => {
    if (fell) return; fell = true;
    if (nomA === a) nomA = null;
    nomPlaying = false; setNomListenUI(false);
    nomSpeakDevice(s);
  };
  a.onerror = fallback;
  a.onended = () => { if (nomA === a) { nomA = null; nomPlaying = false; setNomListenUI(false); } };
  setNomListenUI(true);
  let p;
  try { p = a.play(); } catch (e) { fallback(); return; }
  if (p && p.catch) p.catch(() => {
    /* المتصفح رفض يشغّل لوحده — نسيب الزرار للطفل يدوس */
    if (nomA === a) { nomA = null; nomPlaying = false; setNomListenUI(false); nomClearMark(); }
  });
}
/* التشغيل جملة جملة */
function nomPlayFrom(k) {
  const list = NOM_SENT[nomIdx] || [];
  if (!list.length) { nomStopPlayback(); nomLegacyPlay(); return; }
  if (nomGap) { clearTimeout(nomGap); nomGap = null; }
  stopNomAudio();
  nomPlaying = true;
  nomSent = Math.max(0, Math.min(list.length - 1, k));
  const step = () => {
    if (!nomPlaying) return;
    while (nomSent < list.length && nomSkipAt(nomSent)) nomSent++;
    if (nomSent >= list.length) { nomEndSection(); return; }
    const url = nomSentFile(nomSent) + AUDIO_VER;
    const a = nomPre[url] || new Audio(url);
    if (nomPre[url]) delete nomPre[url];
    nomA = a; a.preload = 'auto';
    nomMark(nomSent);
    nomWarm(nomSent + 1);
    let done = false;
    const next = () => {
      if (done) return; done = true;
      if (nomA !== a) return;
      nomA = null;
      nomSent++;
      nomGap = setTimeout(step, 420);
    };
    a.onended = next;
    a.onerror = () => {
      if (done) return; done = true;
      if (nomA === a) nomA = null;
      /* أول جملة في القسم مش موجودة؟ يبقى القسم لسه ما اتسجلش — نرجع لملف القسم القديم */
      if (nomSent === 0) { nomPlaying = false; setNomListenUI(false); nomClearMark(); nomLegacyPlay(); return; }
      /* جملة واحدة ناقصة: نقراها بصوت الجهاز ونكمّل */
      const txt = (list[nomSent] || [])[1];
      if (txt) tts(txt, () => { if (nomPlaying) { nomSent++; nomGap = setTimeout(step, 300); } });
      else { nomSent++; nomGap = setTimeout(step, 100); }
    };
    setNomListenUI(true);
    let p;
    try { p = a.play(); } catch (e) { a.onerror(); return; }
    if (p && p.catch) p.catch(() => {
      /* اتلغى أو المتصفح رفض — نوقف بهدوء والزرار يرجع «اسمع» */
      if (nomA === a) { nomA = null; nomPlaying = false; setNomListenUI(false); nomClearMark(); }
    });
  };
  step();
}
function nomEndSection() {
  nomPlaying = false;
  nomSent = 0;
  setNomListenUI(false);
  nomClearMark();
  if (DB.auto && nomIdx < NOM.length - 1) { go('nom/' + (nomIdx + 2)); }
}
function nomListen() {
  if (nomPlaying || (nomA && !nomA.paused)) { nomStopPlayback(); return; }
  nomWarmNextSection();
  nomPlayFrom(0);
}

/* ---------- تشغيل ---------- */
loadDB();
applyTheme();
flow = buildFlow();
bind();
bindOrder();
route2();
/* بعد أول رسم: نسخّن صور الشاشتين اللي جايين (الهب والاسم) عشان الانتقال ما يتهزش */
setTimeout(function () {
  ['assets/hero-luka.webp', 'assets/character.webp'].forEach(function (u) { const i = new Image(); i.src = u; });
}, 900);
