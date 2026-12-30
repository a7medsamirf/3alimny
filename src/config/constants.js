
export const STORAGE_KEY = '3alimny-progress-v1';
export const LEGACY_STORAGE_KEY = 'kids-app-progress-v3';

export const LETTER_GAMES = ['trace', 'match', 'odd', 'first', 'find', 'order', 'word', 'spell', 'wordpic', 'memory'];
export const NUMBER_GAMES = ['tapcount', 'countmatch', 'dots', 'numpad', 'balloons', 'seq', 'add', 'moreless', 'ntrace'];
export const MADD_GAMES = ['listen', 'color'];
export const LOGIC_GAMES = ['patterns', 'shapes', 'findcolor', 'sizecmp', 'missing'];
export const COLOR_GAMES = ['colortrain', 'colorcards'];
export const MATH_GAMES = ['countmatch', 'balloons', 'moreless', 'add', 'seq'];
export const QUICK_GAMES = ['spell', 'balloons', 'add', 'patterns', 'trace', 'memory'];

/* الألعاب اللي بتظهر في «الأكثر لعبًا» لما لسه مفيش تاريخ لعب كفاية:
   ترتيب ثابت مقصود (أول ٣ هما اللي بيظهروا) — مش عشوائي */
export const FEATURED_GAMES = ['colortrain', 'puzzle', 'music', 'memory', 'balloons', 'quiz'];

/* بالِت كروت الحروف: ٧ ألوان بتلف على الحروف واحد ورا التاني (عربي وإنجليزي) */
export const LETTER_PALETTE = ['#E8503F', '#F08A1E', '#12B5B0', '#3E6FC4', '#8B5CF6', '#EE6FA5', '#14A06F'];

export function letterTint(index) {
  return LETTER_PALETTE[index % LETTER_PALETTE.length];
}

/* التابات الأربعة: الرئيسية على اليمين (أول عنصر في RTL)، ورحلتي بقت جوه مسار العربي */
export const NAV_ITEMS = [
  { key: 'home' },
  { key: 'arabic' },
  { key: 'english' },
  { key: 'games' },
];

export const NAV_SCREENS = [
  'home',
  'arabic',
  'english',
  'enLetters',
  'enLetter',
  'enTrace',
  'enNumbers',
  'enNumber',
  'enWords',
  'enWordList',
  'letters',
  'letter',
  'arTrace',
  'numbers',
  'number',
  'madd',
  'maddCard',
  'games',
  'path',
  'progress',
  'colors',
  'color',
  'coloring',
  'animals',
  'animal',
  'miniDone',
  'done',
];

export const SAFE_FOR_STICKER = [
  'home',
  'path',
  'stickers',
  'games',
  'arabic',
  'letters',
  'numbers',
  'madd',
];

export const GAME_COLORS = {
  trace: 'bg-bubble',
  match: 'bg-bubble',
  memory: 'bg-bubble',
  odd: 'bg-bubble',
  word: 'bg-bubble',
  first: 'bg-bubble',
  find: 'bg-bubble',
  position: 'bg-bubble',
  order: 'bg-bubble',
  spell: 'bg-bubble',
  wordpic: 'bg-bubble',
  listen: 'bg-grape',
  color: 'bg-grape',
  tapcount: 'bg-aqua',
  countmatch: 'bg-aqua',
  dots: 'bg-aqua',
  numpad: 'bg-aqua',
  balloons: 'bg-aqua',
  seq: 'bg-aqua',
  add: 'bg-aqua',
  moreless: 'bg-aqua',
  ntrace: 'bg-aqua',
  patterns: 'bg-tangerine',
  shapes: 'bg-tangerine',
  findcolor: 'bg-tangerine',
  sizecmp: 'bg-tangerine',
  missing: 'bg-tangerine',
  colortrain: 'bg-leaf',
  colorcards: 'bg-leaf',
  wildfarm: 'bg-leaf',
  babymatch: 'bg-leaf',
  animalsound: 'bg-leaf',
  puzzle: 'bg-grape',
  music: 'bg-grape',
  quiz: 'bg-bubble',
  firstsound: 'bg-bubble',
  soundhunt: 'bg-bubble',
};

/* مسارات التعلّم: العربي بيفتح مسار المستويات (رحلتي)، والإنجليزي والألعاب شاشاتهم */
export const PATHS = [
  {
    key: 'arabic',
    title: 'العربي',
    sub: 'حروف وأرقام وألوان',
    art: 'أ',
    color: 'bg-bubble',
  },
  {
    key: 'english',
    title: 'English',
    sub: 'حروف وأرقام وكلمات',
    art: 'A',
    color: 'bg-aqua',
  },
  {
    key: 'games',
    title: 'الألعاب والمهارات',
    sub: 'ألعاب لتنمية المهارات',
    art: '🎮',
    color: 'bg-leaf',
  },
];
