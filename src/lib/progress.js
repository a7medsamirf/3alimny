import { ACTIVITIES, LETTERS, LEVELS, NUMBERS, SKILL_GAMES } from '@/data/curriculum';
import {
  FEATURED_GAMES,
  LEGACY_STORAGE_KEY,
  LOGIC_GAMES,
  MADD_GAMES,
  NUMBER_GAMES,
  STORAGE_KEY,
} from '@/config/constants';

export function emptyProgress() {
  return { stars: 0, completed: {}, pos: {}, plays: {}, stickers: {}, days: {}, name: '', lastAt: null };
}

export function readProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY) || window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw);
    return {
      stars: Number(parsed.stars) || 0,
      completed: parsed.completed && typeof parsed.completed === 'object' ? parsed.completed : {},
      pos: parsed.pos && typeof parsed.pos === 'object' ? parsed.pos : {},
      plays: parsed.plays && typeof parsed.plays === 'object' ? parsed.plays : {},
      stickers: parsed.stickers && typeof parsed.stickers === 'object' ? parsed.stickers : {},
      days: parsed.days && typeof parsed.days === 'object' ? parsed.days : {},
      name: typeof parsed.name === 'string' ? parsed.name.slice(0, 24) : '',
      lastAt: Number(parsed.lastAt) || null,
    };
  } catch (e) {
    return emptyProgress();
  }
}

export function saveProgress(progress) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    /* storage blocked: keep working in memory */
  }
}

export function nextLevelIndex(progress) {
  return LEVELS.findIndex((l) => !progress.completed[l.id]);
}

/* الأكثر لعبًا: الترتيب من عدّاد اللعب اللي التطبيق بيسجّله أصلاً.
   الألعاب اللي اتلعبت بتيجي الأول، واللي مالها تاريخ بيتحسب بالترتيب الثابت
   في FEATURED_GAMES — فالترتيب مابيبقاش فاضي أبداً. */
export function topPlayedGames(progress, count = 3) {
  const plays = (progress && progress.plays) || {};
  const base = [...FEATURED_GAMES, ...SKILL_GAMES.filter((key) => !FEATURED_GAMES.includes(key))];
  return base
    .map((key) => ({ key, n: Number(plays[key]) || 0 }))
    .sort((a, b) => b.n - a.n)
    .slice(0, count)
    .map((item) => item.key);
}

export function gameKind(activity) {
  if (MADD_GAMES.includes(activity)) return 'madd';
  if (NUMBER_GAMES.includes(activity)) return 'numbers';
  if (LOGIC_GAMES.includes(activity)) return 'logic';
  return 'letters';
}

export function miniLevel(activity, seed = 0) {
  const kind = gameKind(activity);
  const emoji = ACTIVITIES[activity] ? ACTIVITIES[activity].emoji : '🎮';
  if (kind === 'madd') {
    return {
      id: `mini-madd-${activity}`,
      kind: 'madd',
      activity,
      madd: [1, 2, 3, 4],
      title: 'نشاط',
      sub: '',
      color: 'bg-grape',
      emoji,
    };
  }
  if (kind === 'numbers') {
    const start = Math.max(0, Math.min(NUMBERS.length - 6, seed));
    return {
      id: `mini-num-${activity}-${start}`,
      kind: 'numbers',
      activity,
      numbers: NUMBERS.slice(start, start + 6).map((x) => x.n),
      title: 'نشاط',
      sub: '',
      color: 'bg-sun',
      emoji,
    };
  }
  const start = Math.max(0, Math.min(LETTERS.length - 5, seed));
  return {
    id: `mini-let-${activity}-${start}`,
    kind: 'letters',
    activity,
    letters: LETTERS.slice(start, start + 5).map((x) => x.id),
    title: 'نشاط',
    sub: '',
    color: 'bg-aqua',
    emoji,
  };
}
