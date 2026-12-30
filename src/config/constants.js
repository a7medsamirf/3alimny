import { SKILL_GAMES, arabicNumber } from '@/data/curriculum';

export const STORAGE_KEY = '3alimny-progress-v1';
export const LEGACY_STORAGE_KEY = 'kids-app-progress-v3';

export const LETTER_GAMES = ['trace', 'match', 'odd', 'first', 'find', 'order', 'word', 'spell', 'wordpic', 'memory'];
export const NUMBER_GAMES = ['tapcount', 'countmatch', 'dots', 'numpad', 'balloons', 'seq', 'add', 'moreless', 'ntrace'];
export const MADD_GAMES = ['listen', 'color'];
export const LOGIC_GAMES = ['patterns', 'shapes', 'findcolor', 'sizecmp', 'missing'];
export const COLOR_GAMES = ['colortrain', 'colorcards'];
export const MATH_GAMES = ['countmatch', 'balloons', 'moreless', 'add', 'seq'];
export const QUICK_GAMES = ['spell', 'balloons', 'add', 'patterns', 'memory', 'trace'];

/* بالِت كروت الحروف: ٧ ألوان بتلف على الحروف واحد ورا التاني (عربي وإنجليزي) */
export const LETTER_PALETTE = ['#E8503F', '#F08A1E', '#12B5B0', '#3E6FC4', '#8B5CF6', '#EE6FA5', '#14A06F'];

export function letterTint(index) {
  return LETTER_PALETTE[index % LETTER_PALETTE.length];
}

export const NAV_ITEMS = [
  { key: 'home', emoji: '🏠' },
  { key: 'arabic', emoji: 'أ' },
  { key: 'english', emoji: 'A' },
  { key: 'games', emoji: '🎮' },
  { key: 'path', emoji: '🗺️' },
];

export const NAV_SCREENS = [
  'home',
  'arabic',
  'english',
  'enLetters',
  'enLetter',
  'enNumbers',
  'enNumber',
  'enWords',
  'enWordList',
  'letters',
  'letter',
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
  puzzle: 'bg-grape',
  music: 'bg-grape',
  quiz: 'bg-bubble',
};

export const AREAS = [
  { key: 'arabic', art: 'أ', color: 'bg-bubble', title: 'العربي', sub: 'حروف وأرقام وألوان', tag: '٢٨ حرف · ٢١ رقم · ١٢ لون' },
  { key: 'english', art: 'A', color: 'bg-aqua', title: 'English', sub: 'حروف وأرقام وكلمات', tag: '٢٦ حرف · ٢٠ رقم' },
  { key: 'games', art: '🎮', color: 'bg-leaf', title: 'الألعاب', sub: 'ألعاب تنمية مهارات', tag: `${arabicNumber(SKILL_GAMES.length)} لعبة` },
];

export const SKILL_FILTERS = [
  { key: 'all', label: 'الكل', color: 'bg-sun' },
  { key: 'thinking', label: 'تفكير', color: 'bg-tangerine' },
  { key: 'math', label: 'حساب', color: 'bg-aqua' },
  { key: 'colors', label: 'ألوان', color: 'bg-leaf' },
  { key: 'fun', label: 'بازل وموسيقى', color: 'bg-grape' },
  { key: 'review', label: 'مراجعة', color: 'bg-bubble' },
];
