/* منهج رياض الأطفال المصري — ترتيب الحروف الرسمي (طبعة 2026/2027 + فصل ثاني 2022/2023) */

export const AUDIO = { ext: 'mp3', dir: '/audio' };

export const LETTERS = [
  { id: 1, l: 'أ', name: 'أَلِف', sound: 'أَ', word: 'أَسَد', emoji: '🦁', audio: 'letter-01', wordAudio: 'word-01' },
  { id: 2, l: 'ب', name: 'بَاء', sound: 'بَ', word: 'بَطَّة', emoji: '🦆', audio: 'letter-02', wordAudio: 'word-02' },
  { id: 3, l: 'م', name: 'مِيم', sound: 'مَ', word: 'مَوْز', emoji: '🍌', audio: 'letter-03', wordAudio: 'word-03' },
  { id: 4, l: 'ح', name: 'حَاء', sound: 'حَ', word: 'حُصَان', emoji: '🐴', audio: 'letter-04', wordAudio: 'word-04' },
  { id: 5, l: 'ج', name: 'جِيم', sound: 'جَ', word: 'جَمَل', emoji: '🐪', audio: 'letter-05', wordAudio: 'word-05' },
  { id: 6, l: 'د', name: 'دَال', sound: 'دَ', word: 'دَجَاجَة', emoji: '🐔', audio: 'letter-06', wordAudio: 'word-06' },
  { id: 7, l: 'خ', name: 'خَاء', sound: 'خَ', word: 'خَرُوف', emoji: '🐑', audio: 'letter-07', wordAudio: 'word-07' },
  { id: 8, l: 'ت', name: 'تَاء', sound: 'تَ', word: 'تُفَّاحَة', emoji: '🍎', audio: 'letter-08', wordAudio: 'word-08' },
  { id: 9, l: 'ل', name: 'لَام', sound: 'لَ', word: 'لَيْمُون', emoji: '🍋', audio: 'letter-09', wordAudio: 'word-09' },
  { id: 10, l: 'س', name: 'سِين', sound: 'سَ', word: 'سَمَكَة', emoji: '🐟', audio: 'letter-10', wordAudio: 'word-10' },
  { id: 11, l: 'ن', name: 'نُون', sound: 'نَ', word: 'نَحْلَة', emoji: '🐝', audio: 'letter-11', wordAudio: 'word-11' },
  { id: 12, l: 'ز', name: 'زَاي', sound: 'زَ', word: 'زَرَافَة', emoji: '🦒', audio: 'letter-12', wordAudio: 'word-12' },
  { id: 13, l: 'ق', name: 'قَاف', sound: 'قَ', word: 'قَمَر', emoji: '🌙', audio: 'letter-13', wordAudio: 'word-13' },
  { id: 14, l: 'ط', name: 'طَاء', sound: 'طَ', word: 'طَيَّارَة', emoji: '✈️', audio: 'letter-14', wordAudio: 'word-14' },
  { id: 15, l: 'ش', name: 'شِين', sound: 'شَ', word: 'شَمْس', emoji: '☀️', audio: 'letter-15', wordAudio: 'word-15' },
  { id: 16, l: 'ذ', name: 'ذَال', sound: 'ذَ', word: 'ذُرَة', emoji: '🌽', audio: 'letter-16', wordAudio: 'word-16' },
  { id: 17, l: 'ع', name: 'عَيْن', sound: 'عَ', word: 'عِنَب', emoji: '🍇', audio: 'letter-17', wordAudio: 'word-17' },
  { id: 18, l: 'و', name: 'وَاو', sound: 'وَ', word: 'وَرْدَة', emoji: '🌹', audio: 'letter-18', wordAudio: 'word-18' },
  { id: 19, l: 'ث', name: 'ثَاء', sound: 'ثَ', word: 'ثَعْلَب', emoji: '🦊', audio: 'letter-19', wordAudio: 'word-19' },
  { id: 20, l: 'ص', name: 'صَاد', sound: 'صَ', word: 'صَقْر', emoji: '🦅', audio: 'letter-20', wordAudio: 'word-20' },
  { id: 21, l: 'ض', name: 'ضَاد', sound: 'ضَ', word: 'ضِفْدَع', emoji: '🐸', audio: 'letter-21', wordAudio: 'word-21' },
  { id: 22, l: 'ك', name: 'كَاف', sound: 'كَ', word: 'كِتَاب', emoji: '📖', audio: 'letter-22', wordAudio: 'word-22' },
  { id: 23, l: 'ي', name: 'يَاء', sound: 'يَ', word: 'يَد', emoji: '✋', audio: 'letter-23', wordAudio: 'word-23' },
  { id: 24, l: 'ه', name: 'هَاء', sound: 'هَ', word: 'هُدْهُد', emoji: '🐦', audio: 'letter-24', wordAudio: 'word-24' },
  { id: 25, l: 'غ', name: 'غَيْن', sound: 'غَ', word: 'غَزَالَة', emoji: '🦌', audio: 'letter-25', wordAudio: 'word-25' },
  { id: 26, l: 'ظ', name: 'ظَاء', sound: 'ظَ', word: 'ظَرْف', emoji: '✉️', audio: 'letter-26', wordAudio: 'word-26' },
  { id: 27, l: 'ف', name: 'فَاء', sound: 'فَ', word: 'فِيل', emoji: '🐘', audio: 'letter-27', wordAudio: 'word-27' },
  { id: 28, l: 'ر', name: 'رَاء', sound: 'رَ', word: 'رِيشَة', emoji: '🪶', audio: 'letter-28', wordAudio: 'word-28' },
];

export const NUMBERS = [
  { n: 0, word: 'صِفْر', audio: 'num-00' },
  { n: 1, word: 'وَاحِد', audio: 'num-01' },
  { n: 2, word: 'اتنين', audio: 'num-02' },
  { n: 3, word: 'تلاتة', audio: 'num-03' },
  { n: 4, word: 'أربعة', audio: 'num-04' },
  { n: 5, word: 'خمسة', audio: 'num-05' },
  { n: 6, word: 'ستة', audio: 'num-06' },
  { n: 7, word: 'سبعة', audio: 'num-07' },
  { n: 8, word: 'تمانية', audio: 'num-08' },
  { n: 9, word: 'تسعة', audio: 'num-09' },
  { n: 10, word: 'عشرة', audio: 'num-10' },
  { n: 11, word: 'حداشر', audio: 'num-11' },
  { n: 12, word: 'اتناشر', audio: 'num-12' },
  { n: 13, word: 'تلتاشر', audio: 'num-13' },
  { n: 14, word: 'أربعتاشر', audio: 'num-14' },
  { n: 15, word: 'خمستاشر', audio: 'num-15' },
  { n: 16, word: 'ستاشر', audio: 'num-16' },
  { n: 17, word: 'سبعتاشر', audio: 'num-17' },
  { n: 18, word: 'تمنتاشر', audio: 'num-18' },
  { n: 19, word: 'تسعتاشر', audio: 'num-19' },
  { n: 20, word: 'عشرين', audio: 'num-20' },
];

export const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
export function arabicNumber(n) {
  return String(n).split('').map((d) => ARABIC_DIGITS[Number(d)] ?? d).join('');
}

export const MADD = [
  { id: 1, letter: 'ب', forms: ['بَا', 'بُو', 'بِي'], audio: 'madd-01' },
  { id: 2, letter: 'م', forms: ['مَا', 'مُو', 'مِي'], audio: 'madd-02' },
  { id: 3, letter: 'ح', forms: ['حَا', 'حُو', 'حِي'], audio: 'madd-03' },
  { id: 4, letter: 'ج', forms: ['جَا', 'جُو', 'جِي'], audio: 'madd-04' },
  { id: 5, letter: 'د', forms: ['دَا', 'دُو', 'دِي'], audio: 'madd-05' },
  { id: 6, letter: 'ل', forms: ['لَا', 'لُو', 'لِي'], audio: 'madd-06' },
];

export const LEVELS = [
  {
    id: 'letters-1', kind: 'letters', activity: 'trace', title: 'المستوى الأول',
    sub: 'أ · ب · م · ح · ج · د', color: 'bg-sun', emoji: '✍️', letters: [1, 2, 3, 4, 5, 6],
  },
  {
    id: 'letters-2', kind: 'letters', activity: 'match', title: 'المستوى الثاني',
    sub: 'خ · ت · ل · س · ن · ز', color: 'bg-aqua', emoji: '🧩', letters: [7, 8, 9, 10, 11, 12],
  },
  {
    id: 'letters-3', kind: 'letters', activity: 'memory', title: 'المستوى الثالث',
    sub: 'ق · ط · ش · ذ · ع · و', color: 'bg-leaf', emoji: '🃏', letters: [13, 14, 15, 16, 17, 18],
  },
  {
    id: 'letters-4', kind: 'letters', activity: 'odd', title: 'المستوى الرابع',
    sub: 'ث · ص · ض · ك · ي · ه', color: 'bg-bubble', emoji: '🔍', letters: [19, 20, 21, 22, 23, 24],
  },
  {
    id: 'letters-5', kind: 'letters', activity: 'word', title: 'المستوى الخامس',
    sub: 'غ · ظ · ف · ر', color: 'bg-tangerine', emoji: '🔤', letters: [25, 26, 27, 28],
  },
  {
    id: 'madd-1', kind: 'madd', activity: 'listen', title: 'المد الأول',
    sub: 'با · بو · بي', color: 'bg-grape', emoji: '🎵', madd: [1, 2, 3],
  },
  {
    id: 'madd-2', kind: 'madd', activity: 'color', title: 'المد التاني',
    sub: 'جا · جو · جي', color: 'bg-aqua', emoji: '🎨', madd: [4, 5, 6],
  },
  {
    id: 'numbers-1', kind: 'numbers', activity: 'tapcount', title: 'الأرقام الأولى',
    sub: 'من صفر لعشرة', color: 'bg-sun', emoji: '🔢', numbers: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  },
  {
    id: 'numbers-2', kind: 'numbers', activity: 'dots', title: 'الأرقام التانية',
    sub: 'من حداشر لعشرين', color: 'bg-leaf', emoji: '✏️', numbers: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
  },
];

export const ACTIVITIES = {
  trace: { name: 'تتبّع الحرف', emoji: '✍️' },
  match: { name: 'وصّل الحرف بالصورة', emoji: '🧩' },
  memory: { name: 'الذاكرة', emoji: '🃏' },
  odd: { name: 'المختلف', emoji: '🔍' },
  word: { name: 'رتّب الكلمة', emoji: '🔤' },
  listen: { name: 'اسمع واختار', emoji: '👂' },
  color: { name: 'لوّن', emoji: '🎨' },
  tapcount: { name: 'عدّ باللمس', emoji: '👆' },
  dots: { name: 'وصّل النقط', emoji: '✏️' },
  order: { name: 'رتّب الحروف', emoji: '🪜' },
  find: { name: 'دور على الحرف', emoji: '🔎' },
  first: { name: 'الحرف الأول', emoji: '🖼️' },
  countmatch: { name: 'وصّل الرقم بالمجموعة', emoji: '🧮' },
  spell: { name: 'هجّي الكلمة', emoji: '🔤' },
  wordpic: { name: 'حرف وكلمة', emoji: '🖼️' },
  numpad: { name: 'لوحة الأرقام', emoji: '⌨️' },
  balloons: { name: 'بالونات الأرقام', emoji: '🎈' },
  seq: { name: 'الأرقام الناقصة', emoji: '🔢' },
  add: { name: 'اجمع', emoji: '➕' },
  moreless: { name: 'مين أكتر؟', emoji: '⚖️' },
  patterns: { name: 'الأنماط', emoji: '🔁' },
  shapes: { name: 'الأشكال', emoji: '🔺' },
  findcolor: { name: 'لاقي اللون', emoji: '🎨' },
  sizecmp: { name: 'الكبير والصغير', emoji: '📏' },
  missing: { name: 'إيه الناقص؟', emoji: '❓' },
  ntrace: { name: 'اكتب الرقم', emoji: '✏️' },
};

export const COUNT_EMOJIS = ['🍎', '⭐', '🐟', '🌹', '🍌', '🚗', '🐝', '🎈'];

export const ODD_SETS = [
  ['🦁', '🐴', '🐑', '🐘', '🦒', '🐸'],
  ['🍎', '🍌', '🍇', '🍋', '🍉', '🍓'],
  ['🚗', '✈️', '🚕', '🚌', '🚲', '🚂'],
  ['🎈', '🧸', '🪀', '⚽', '🎮', '🪁'],
  ['🌹', '🌻', '🌷', '🌼', '🌵', '🌳'],
];

export const PALETTE = ['#FF3B30', '#FFD93D', '#5BD3F5', '#22C55E', '#FF6BC1', '#B692F7', '#FF9A3D', '#8B5A2B'];

/* ------------------------------------------------------------------ utils */

export function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function pickOne(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

const DIACRITICS = /[\u064B-\u065F\u0670\u06D6-\u06ED]/g;

export function stripDiacritics(word) {
  return word.replace(DIACRITICS, '');
}

export function levelItems(level) {
  if (level.kind === 'letters') return level.letters.map((id) => LETTERS[id - 1]);
  if (level.kind === 'numbers') return level.numbers.map((n) => NUMBERS[n]);
  return level.madd.map((id) => MADD[id - 1]);
}
