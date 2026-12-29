'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ACTIVITIES, ANIMALS, COLORS, GAMES_TOTAL, LETTERS, LEVELS, MADD, NUMBERS, SKILL_GAMES, arabicNumber, levelItems, starsText } from './data';
import { useClip, playPraise } from './audio';
import { Activity } from './dispatcher';
import { DEFAULT_LANG, LangContext, LANGS, dirOf, t as tr, useLang } from './i18n';
import { getCurriculum } from './content';
import { BackButton, Celebration, NextButton, NumText, ProgressBar, ScreenShell, SectionTitle, SpeakerButton, StarBadge, TopBar } from './shared';
import { ParentsScreen } from './parents';
import { ColorCardScreen, ColoringScreen, ColorsScreen } from './colors';
import { AnimalCardScreen, AnimalsScreen } from './animals';
import { STICKERS, StickerAlbum, StickerPopup, stickerCount, unlockedIds } from './stickers';
import { dailyGame, dayKey, daysText, isTodayDone, streakDays } from './daily';
import { CertificateScreen } from './certificate';

const STORAGE_KEY = '3alimny-progress-v1';
const LEGACY_STORAGE_KEY = 'kids-app-progress-v3';

const LETTER_GAMES = ['trace', 'match', 'odd', 'first', 'find', 'order', 'word', 'spell', 'wordpic', 'memory'];
const NUMBER_GAMES = ['tapcount', 'countmatch', 'dots', 'numpad', 'balloons', 'seq', 'add', 'moreless', 'ntrace'];
const MADD_GAMES = ['listen', 'color'];
const LOGIC_GAMES = ['patterns', 'shapes', 'findcolor', 'sizecmp', 'missing'];
const COLOR_GAMES = ['colortrain', 'colorcards'];
const ANIMAL_GAMES = ['animalsound', 'wildfarm', 'babymatch'];
const ALL_GAMES = [...LETTER_GAMES, ...NUMBER_GAMES, ...MADD_GAMES, ...LOGIC_GAMES];

function emptyProgress() {
  return { stars: 0, completed: {}, pos: {}, plays: {}, stickers: {}, days: {}, name: '', lastAt: null };
}

function readProgress() {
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

function nextLevelIndex(progress) {
  return LEVELS.findIndex((l) => !progress.completed[l.id]);
}

function gameKind(activity) {
  if (MADD_GAMES.includes(activity)) return 'madd';
  if (NUMBER_GAMES.includes(activity)) return 'numbers';
  if (LOGIC_GAMES.includes(activity)) return 'logic';
  return 'letters';
}

function miniLevel(activity, seed = 0) {
  const kind = gameKind(activity);
  const emoji = ACTIVITIES[activity] ? ACTIVITIES[activity].emoji : '🎮';
  if (kind === 'madd') {
    return {
      id: `mini-madd-${activity}`, kind: 'madd', activity, madd: [1, 2, 3, 4],
      title: 'نشاط', sub: '', color: 'bg-grape', emoji,
    };
  }
  if (kind === 'numbers') {
    const start = Math.max(0, Math.min(NUMBERS.length - 6, seed));
    return {
      id: `mini-num-${activity}-${start}`, kind: 'numbers', activity,
      numbers: NUMBERS.slice(start, start + 6).map((x) => x.n),
      title: 'نشاط', sub: '', color: 'bg-sun', emoji,
    };
  }
  const start = Math.max(0, Math.min(LETTERS.length - 5, seed));
  return {
    id: `mini-let-${activity}-${start}`, kind: 'letters', activity,
    letters: LETTERS.slice(start, start + 5).map((x) => x.id),
    title: 'نشاط', sub: '', color: 'bg-aqua', emoji,
  };
}


/* ------------------------------------------------------------- bottom nav */

const NAV = [
  { key: 'home', emoji: '🏠' },
  { key: 'arabic', emoji: 'أ' },
  { key: 'english', emoji: 'A' },
  { key: 'games', emoji: '🎮' },
  { key: 'path', emoji: '🗺️' },
];

const NAV_SCREENS = [
  'home', 'arabic', 'english', 'letters', 'letter', 'numbers', 'number', 'madd', 'maddCard', 'games', 'path', 'progress',
  'colors', 'color', 'coloring', 'animals', 'animal', 'miniDone', 'done',
];

function BottomNav({ screen, onGo }) {
  const { t } = useLang();
  const isActive = (key) => {
    if (key === 'arabic') return ['arabic', 'letters', 'letter', 'numbers', 'number', 'madd', 'maddCard'].includes(screen);
    if (key === 'games') return screen === 'games' || screen === 'session' || screen === 'miniDone';
    if (key === 'path') return screen === 'path' || screen === 'progress' || screen === 'lesson' || screen === 'activity' || screen === 'done';
    return screen === key;
  };

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 px-2 pb-[calc(0.4rem+env(safe-area-inset-bottom))] pt-1 md:hidden">
      <div className="mx-auto flex w-full max-w-xl items-stretch gap-1.5 rounded-full border-[3px] border-ink bg-cream p-1.5 shadow-hard">
        {NAV.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => onGo(item.key)}
            aria-current={isActive(item.key) ? 'page' : undefined}
            className={`flex flex-1 flex-col items-center justify-center gap-0.5 rounded-full border-[3px] border-ink px-0.5 py-1.5 text-[0.62rem] font-black leading-none transition-transform active:translate-y-[2px] ${
              isActive(item.key) ? 'bg-sun shadow-hardsm' : 'border-transparent bg-transparent'
            }`}
          >
            <span className="text-lg leading-none">{item.emoji}</span>
            <span className="whitespace-nowrap">{t(`nav.${item.key}`)}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}


/* ------------------------------------------------------------------ home */


const PATH_TILES = [
  { key: 'letters', color: 'bg-bubble', art: 'أ ب ت', title: 'الحروف', sub: '٢٨ حرف', tag: 'من أ لـ ي' },
  { key: 'numbers', color: 'bg-aqua', art: '١ ٢ ٣', title: 'الأرقام', sub: 'من ٠ لـ ٢٠', tag: 'عدّ' },
  { key: 'madd', color: 'bg-grape', art: 'با', title: 'المد', sub: 'با · بو · بي', tag: '٦ حروف' },
  { key: 'games', color: 'bg-leaf', art: '🎮', title: 'الأنشطة', sub: `${arabicNumber(SKILL_GAMES.length)} لعبة`, tag: 'الكل' },
];

const GAME_COLORS = {
  trace: 'bg-bubble', match: 'bg-bubble', memory: 'bg-bubble', odd: 'bg-bubble',
  word: 'bg-bubble', first: 'bg-bubble', find: 'bg-bubble', order: 'bg-bubble',
  spell: 'bg-bubble', wordpic: 'bg-bubble',
  listen: 'bg-grape', color: 'bg-grape',
  tapcount: 'bg-aqua', countmatch: 'bg-aqua', dots: 'bg-aqua', numpad: 'bg-aqua',
  balloons: 'bg-aqua', seq: 'bg-aqua', add: 'bg-aqua', moreless: 'bg-aqua', ntrace: 'bg-aqua',
  patterns: 'bg-tangerine', shapes: 'bg-tangerine', findcolor: 'bg-tangerine',
  sizecmp: 'bg-tangerine', missing: 'bg-tangerine',
  colortrain: 'bg-leaf', colorcards: 'bg-leaf',
  puzzle: 'bg-grape', music: 'bg-grape', quiz: 'bg-bubble',
};

const AREAS = [
  { key: 'arabic', art: 'أ', color: 'bg-bubble', title: 'العربي', sub: 'حروف وأرقام وألوان', tag: '٢٨ حرف · ٢١ رقم · ١٢ لون' },
  { key: 'english', art: 'A', color: 'bg-aqua', title: 'English', sub: 'لسه جاي', tag: 'قريبًا', locked: true },
  { key: 'games', art: '🎮', color: 'bg-leaf', title: 'الألعاب', sub: 'ألعاب تنمية مهارات', tag: `${arabicNumber(SKILL_GAMES.length)} لعبة` },
];

const SKILL_FILTERS = [
  { key: 'all', label: 'الكل', color: 'bg-sun' },
  { key: 'thinking', label: 'تفكير', color: 'bg-tangerine' },
  { key: 'math', label: 'حساب', color: 'bg-aqua' },
  { key: 'colors', label: 'ألوان', color: 'bg-leaf' },
  { key: 'fun', label: 'بازل وموسيقى', color: 'bg-grape' },
  { key: 'review', label: 'مراجعة', color: 'bg-bubble' },
];

const MATH_GAMES = ['countmatch', 'balloons', 'moreless', 'add', 'seq'];

function AreaRow({ area, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`brutal-btn relative flex items-center gap-3 p-3 text-right ${area.color} ${
        area.locked ? 'opacity-70' : ''
      }`}
    >
      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border-[3px] border-ink bg-white text-3xl font-black">
        {area.art}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className={`truncate text-lg font-black ${area.color === 'bg-aqua' || area.color === 'bg-leaf' ? 'text-white' : 'text-ink'}`}>
          {area.title}
        </span>
        <span className={`truncate text-sm font-bold ${area.color === 'bg-aqua' || area.color === 'bg-leaf' ? 'text-white/80' : 'text-ink/70'}`}>
          {area.sub}
        </span>
      </span>
      <span className="shrink-0 rounded-full border-[3px] border-ink bg-white px-2.5 py-1 text-[0.62rem] font-black">
        {area.locked ? '🔒 ' : ''}
        {area.tag}
      </span>
    </button>
  );
}

function PathTile({ color, art, title, sub, tag, onClick }) {
  return (
    <button type="button" onClick={onClick} className={`tile ${color} min-h-[8rem]`}>
      <span className="pill absolute right-1.5 top-1.5 bg-white text-[0.6rem]">{tag}</span>
      <span className={`tile-art pt-7 font-black ${art.length > 2 ? 'text-3xl' : 'text-4xl'} ${color === 'bg-aqua' || color === 'bg-leaf' ? 'text-white' : 'text-ink'}`}>
        {art}
      </span>
      <span className="tile-band">
        <span className="block text-base font-black">{title}</span>
        <span className="block text-[0.65rem] font-bold text-ink/55">{sub}</span>
      </span>
    </button>
  );
}

function GameTile({ activity, onClick }) {
  const game = ACTIVITIES[activity];
  const color = GAME_COLORS[activity] || 'bg-sun';
  return (
    <button type="button" onClick={onClick} className={`tile ${color} min-h-[6.6rem]`}>
      <span className="tile-art text-[2.1rem]">{game.emoji}</span>
      <span className="tile-band text-[0.66rem]">{game.name}</span>
    </button>
  );
}

function StatBox({ value, label, color }) {
  return (
    <div className={`rounded-2xl border-[3px] border-ink ${color} px-2 py-2 text-center shadow-hardsm`}>
      <p className="text-lg font-black leading-none">{value}</p>
      <p className="mt-1 text-[0.62rem] font-black text-ink/70">{label}</p>
    </div>
  );
}

function HomeScreen({ progress, today, onDaily, onArabic, onEnglish, onLetters, onNumbers, onMadd, onGames, onPath, onQuick, onProgress, onStickers, levels = LEVELS }) {
  const { t } = useLang();
  const done = levels.filter((l) => progress.completed[l.id]).length;
  const idx = nextLevelIndex(progress);
  const next = idx >= 0 ? levels[idx] : null;
  const quick = ['spell', 'balloons', 'add', 'patterns', 'memory', 'trace'];
  const go = { arabic: onArabic, english: onEnglish, games: onGames, letters: onLetters, numbers: onNumbers, madd: onMadd };

  return (
    <ScreenShell>
      <div className="brutal p-3.5">
        <span className="pill bg-sun">🎓 {t('home.pill')}</span>
        <h1 className="mt-2.5 text-[1.7rem] font-black leading-[1.25]">
          {t('home.title1')}
          <span className="mt-1 block text-[1.85rem] leading-[1.3]">{t('home.title2')}</span>
        </h1>
        <p className="mt-2 text-[0.72rem] font-bold leading-relaxed text-ink/65">
          ٢٨ حرف و٢١ رقم و{arabicNumber(GAMES_TOTAL)} لعبة — بصوت مصري حقيقي، ومن غير نت ولا إعلانات.
        </p>
        <div className="mt-3 flex items-center gap-2">
          <button type="button" onClick={onLetters} className="brutal-btn bg-sun px-4 py-2.5 text-sm font-black">
            ✨ {t('home.cta')}
          </button>
          <button
            type="button"
            onClick={() => onQuick(quick[Math.floor(Math.random() * quick.length)])}
            className="rounded-full border-[3px] border-ink bg-white px-4 py-2.5 text-sm font-black shadow-hardsm transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            🎲 {t('home.quick')}
          </button>
        </div>
      </div>

      <button type="button" onClick={onProgress} className="mt-2.5 grid w-full grid-cols-3 gap-2">
        <StatBox value={arabicNumber(progress.stars)} label={t('home.stars')} color="bg-sun" />
        <StatBox value={`${arabicNumber(done)}/${arabicNumber(levels.length)}`} label={t('home.levels')} color="bg-leaf" />
        <StatBox value={arabicNumber(GAMES_TOTAL)} label={t('home.games')} color="bg-grape" />
      </button>

      {today ? (
        <button
          type="button"
          onClick={onDaily}
          className={`brutal-btn mt-2.5 flex w-full items-center gap-2.5 p-2.5 text-right ${
            today.done ? 'bg-leaf' : 'bg-tangerine'
          }`}
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-[3px] border-ink bg-white text-xl">
            {today.emoji}
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-sm font-black">
              {today.done ? 'خلصت مهمة اليوم ✓' : `مهمة اليوم: ${today.name}`}
            </span>
            <span className="block truncate text-[0.72rem] font-bold text-ink/70">
              <NumText
                text={
                  today.done
                    ? `سلسلة: ${daysText(today.streak)}`
                    : `العبها النهارده — ${today.streak > 0 ? `سلسلة: ${daysText(today.streak)}` : 'لسه مفيش سلسلة'}`
                }
              />
            </span>
          </span>
          <span className="mr-auto shrink-0 text-base">{today.done ? '✓' : '◀'}</span>
        </button>
      ) : null}

      <button
        type="button"
        onClick={onStickers}
        className="brutal-btn mt-2.5 flex w-full items-center gap-2.5 bg-grape p-2.5 text-right"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-[3px] border-ink bg-white text-xl">
          🏅
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-sm font-black">ألبوم الستيكرات</span>
          <span className="truncate text-[0.68rem] font-bold text-ink/65">
            {`فتحت ${arabicNumber(stickerCount(progress))} من ${arabicNumber(STICKERS.length)}`}
          </span>
        </span>
        <span className="mr-auto shrink-0 text-base">◀</span>
      </button>

      <SectionTitle
        title={t('home.paths')}
        sub={t('home.paths.sub')}
        action={<span className="pill bg-white">{t('home.open')}</span>}
      />
      <div className="flex flex-col gap-2.5">
        {AREAS.map((area) => (
          <AreaRow key={area.key} area={area} onClick={go[area.key]} />
        ))}
      </div>

      <SectionTitle
        title={t('home.quickgames')}
        sub={t('home.quickgames.sub')}
        action={<button type="button" onClick={onGames} className="pill bg-white">{t('home.allgames')}</button>}
      />
      <div className="grid grid-cols-3 gap-2">
        {quick.map((key) => (
          <GameTile key={key} activity={key} onClick={() => onQuick(key)} />
        ))}
      </div>

      <SectionTitle title={t('home.journey')} sub={t('home.journey.sub', { done: arabicNumber(done), total: arabicNumber(levels.length) })} />
      <button type="button" onClick={onPath} className="brutal-btn flex w-full items-center gap-2.5 p-2.5 text-right">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[3px] border-ink bg-sun text-sm font-black">
          {arabicNumber(done)}
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-black">{next ? `كمّل ${next.title}` : 'خلّصت كل المستويات 🏆'}</span>
          <span className="truncate text-[0.68rem] font-bold text-ink/60">{next ? next.sub : 'ارجع العب أي حاجة تاني'}</span>
        </span>
        <span className="mr-auto shrink-0 text-base">▶</span>
      </button>
    </ScreenShell>
  );
}


/* --------------------------------------------------------------- letters */

function LettersScreen({ onPick, onBack, letters = LETTERS, levels = LEVELS }) {
  const { t } = useLang();
  const tint = { 'letters-1': 'bg-bubble', 'letters-2': 'bg-aqua', 'letters-3': 'bg-leaf', 'letters-4': 'bg-grape', 'letters-5': 'bg-sun' };
  const levelOf = (id) => levels.find((l) => l.kind === 'letters' && l.letters.includes(id));

  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="section-title">{t('letters.title')}</h2>
          <p className="section-sub">{t('letters.sub')}</p>
        </div>
        <BackButton onClick={onBack} />
      </div>

      <div className="grid grid-cols-4 gap-2">
        {letters.map((letter) => {
          const level = levelOf(letter.id);
          return (
            <button
              key={letter.id}
              type="button"
              onClick={() => onPick(letter.id)}
              className={`tile ${tint[level.id] || 'bg-sun'} min-h-[5.4rem]`}
            >
              <span className="tile-art py-2 text-[1.9rem] font-black text-ink">{letter.l}</span>
              <span className="tile-band py-1 text-[0.58rem]">{letter.name}</span>
            </button>
          );
        })}
      </div>
    </ScreenShell>
  );
}


function NumbersScreen({ onPick, onBack, numbers = NUMBERS }) {
  const { t } = useLang();
  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="section-title">{t('numbers.title')}</h2>
          <p className="section-sub">{t('numbers.sub')}</p>
        </div>
        <BackButton onClick={onBack} />
      </div>

      <div className="grid grid-cols-4 gap-2">
        {numbers.map((item) => (
          <button
            key={item.n}
            type="button"
            onClick={() => onPick(item.n)}
            className={`tile ${item.n <= 10 ? 'bg-aqua' : 'bg-leaf'} min-h-[5.4rem]`}
          >
            <span className="tile-art py-2 text-[1.9rem] font-black text-white">{arabicNumber(item.n)}</span>
            <span className="tile-band py-1 text-[0.58rem]">{item.word}</span>
          </button>
        ))}
      </div>
    </ScreenShell>
  );
}


function MaddScreen({ onPick, onBack, madd = MADD }) {
  const { t } = useLang();
  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="section-title">{t('madd.title')}</h2>
          <p className="section-sub">{t('madd.sub')}</p>
        </div>
        <BackButton onClick={onBack} />
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {madd.map((item) => (
          <button key={item.id} type="button" onClick={() => onPick(item.id)} className="tile bg-grape min-h-[7rem]">
            <span className="tile-art pt-4 text-[1.7rem] font-black">{item.forms.join(' · ')}</span>
            <span className="tile-band">
              <span className="block text-sm font-black">مد حرف {item.letter}</span>
              <span className="block text-[0.6rem] font-bold text-ink/55">بالألف والواو والياء</span>
            </span>
          </button>
        ))}
      </div>
    </ScreenShell>
  );
}


function GameButtons({ list, onPlay }) {
  const tints = ['bg-sun', 'bg-bubble', 'bg-aqua', 'bg-grape'];
  return (
    <div className="grid grid-cols-2 gap-3">
      {list.map((key, i) => {
        const game = ACTIVITIES[key];
        return (
          <button
            key={key}
            type="button"
            onClick={() => onPlay(key)}
            className="brutal-btn bg-white px-3 py-3 text-center"
          >
            <span
              className={`mx-auto mb-1 flex h-11 w-11 items-center justify-center rounded-xl border-[3px] border-ink text-2xl ${
                tints[i % tints.length]
              }`}
            >
              {game.emoji}
            </span>
            <span className="mt-1 block text-[0.95rem] font-black leading-tight">{game.name}</span>
          </button>
        );
      })}
    </div>
  );
}

function LetterScreen({ letterId, onPlay, onBack, onStep }) {
  const item = LETTERS[letterId - 1];
  const name = useClip(item.audio);

  useEffect(() => {
    const t = setTimeout(() => name.play(), 320);
    return () => clearTimeout(t);
  }, [item.audio, name.play]);

  return (
    <ScreenShell>
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-2xl font-black leading-snug sm:text-3xl">حرف {item.name}</h2>
        <BackButton onClick={onBack} />
      </div>

      <button
        type="button"
        onClick={name.play}
        className="brutal-btn relative mb-4 flex w-full items-center justify-center bg-sun py-5"
      >
        <span className="block text-[7rem] font-black leading-[1.25]">{item.l}</span>
        <span className="pill absolute bottom-2 left-2 bg-white text-xs">🔊 دوس تسمع</span>
      </button>

      <div className="mb-4 grid grid-cols-2 gap-4">
        <div className="brutal bg-white p-4 text-center">
          <p className="mb-1 text-sm font-black text-ink/50">اسمه</p>
          <p className="mb-3 text-2xl font-black">{item.name}</p>
          <SpeakerButton name={item.audio} label="اسمع" size="sm" />
        </div>
        <div className="brutal bg-white p-4 text-center">
          <p className="mb-1 text-sm font-black text-ink/50">صوته</p>
          <p className="mb-3 text-2xl font-black">{item.sound}</p>
          <span className="pill bg-cream text-sm">بالفتحة</span>
        </div>
      </div>

      <div className="brutal mb-5 bg-white p-4 text-center">
        <div className="text-7xl leading-none">{item.emoji}</div>
        <p className="mt-2 text-3xl font-black">{item.word}</p>
        <div className="mt-3 flex justify-center">
          <SpeakerButton name={item.wordAudio} label="اسمع الكلمة" size="sm" />
        </div>
      </div>

      <p className="mb-3 text-base font-black text-ink/55">العب بالحرف ده</p>
      <GameButtons list={LETTER_GAMES} onPlay={(game) => onPlay(game, letterId - 1)} />

      <div className="mt-5 flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={letterId <= 1}
          onClick={() => onStep(letterId - 1)}
          className="brutal-btn-sm bg-white px-4 py-2 text-lg font-black disabled:opacity-30"
        >
          ← اللي قبله
        </button>
        <button
          type="button"
          disabled={letterId >= LETTERS.length}
          onClick={() => onStep(letterId + 1)}
          className="brutal-btn-sm bg-white px-4 py-2 text-lg font-black disabled:opacity-30"
        >
          اللي بعده →
        </button>
      </div>
    </ScreenShell>
  );
}

function NumberScreen({ n, onPlay, onBack }) {
  const item = NUMBERS[n];
  const clip = useClip(item.audio);
  const emoji = ['🍎', '⭐', '🐟', '🌹', '🍌', '🚗', '🐝', '🎈'][n % 8];

  useEffect(() => {
    const t = setTimeout(() => clip.play(), 320);
    return () => clearTimeout(t);
  }, [item.audio, clip.play]);

  return (
    <ScreenShell>
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-2xl font-black leading-snug sm:text-3xl">رقم {arabicNumber(item.n)}</h2>
        <BackButton onClick={onBack} />
      </div>

      <button
        type="button"
        onClick={clip.play}
        className="brutal mb-4 flex w-full items-center justify-center gap-6 bg-aqua py-4"
      >
        <span className="text-[7rem] font-black leading-none">{arabicNumber(item.n)}</span>
        <span className="border-[3px] border-ink bg-white px-3 py-1 text-4xl font-black">
          {arabicNumber(item.n)}
        </span>
      </button>

      <div className="brutal mb-4 flex items-center justify-between bg-white p-4">
        <p className="text-3xl font-black">{item.word}</p>
        <SpeakerButton name={item.audio} label="اسمع" size="sm" />
      </div>

      <div className="brutal mb-5 bg-cream p-4">
        <p className="mb-3 text-center text-lg font-black">
          {item.n === 0 ? 'مفيش حاجة خالص — ده الصفر' : 'عدّ معايا 👇'}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {Array.from({ length: item.n }).map((_, i) => (
            <span key={i} className="text-4xl leading-none">
              {emoji}
            </span>
          ))}
        </div>
      </div>

      <p className="mb-3 text-base font-black text-ink/55">العب بالرقم ده</p>
      <GameButtons list={NUMBER_GAMES} onPlay={(game) => onPlay(game, item.n)} />
    </ScreenShell>
  );
}

function MaddCardScreen({ maddId, onPlay, onBack }) {
  const item = MADD[maddId - 1];
  const clip = useClip(item.audio);

  useEffect(() => {
    const t = setTimeout(() => clip.play(), 320);
    return () => clearTimeout(t);
  }, [item.audio, clip.play]);

  return (
    <ScreenShell>
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-2xl font-black leading-snug sm:text-3xl">مد حرف {item.letter}</h2>
        <BackButton onClick={onBack} />
      </div>

      <div className="mb-4 flex flex-col gap-4">
        {item.forms.map((form, i) => (
          <div key={form} className="brutal flex items-center justify-between bg-white p-4">
            <span className="text-5xl font-black">{form}</span>
            <span className="text-base font-black text-ink/55">
              {['بالألف', 'بالواو', 'بالياء'][i]}
            </span>
          </div>
        ))}
      </div>

      <div className="mb-5">
        <SpeakerButton name={item.audio} label="اسمع التلاتة" />
      </div>

      <p className="mb-3 text-base font-black text-ink/55">العب بالمد ده</p>
      <GameButtons list={MADD_GAMES} onPlay={(game) => onPlay(game, maddId - 1)} />
    </ScreenShell>
  );
}

const GAME_FILTERS = [
  { key: 'all', label: 'الكل', color: 'bg-sun' },
  { key: 'letters', label: 'حروف', color: 'bg-bubble' },
  { key: 'numbers', label: 'أرقام', color: 'bg-aqua' },
  { key: 'madd', label: 'مد وألوان', color: 'bg-grape' },
  { key: 'logic', label: 'تفكير', color: 'bg-tangerine' },
];

function GamesScreen({ onPlay, onBack }) {
  const { t } = useLang();
  const [filter, setFilter] = useState('all');
  const list = SKILL_GAMES.filter((key) => {
    if (filter === 'all') return true;
    if (filter === 'math') return MATH_GAMES.includes(key);
    if (filter === 'colors') return COLOR_GAMES.includes(key) || key === 'findcolor';
    if (filter === 'fun') return key === 'puzzle' || key === 'music';
    if (filter === 'review') return key === 'quiz';
    return !MATH_GAMES.includes(key) && !['puzzle', 'music', 'quiz'].includes(key);
  });

  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="section-title">{t('games.title')}</h2>
          <p className="section-sub">
            {t('games.sub', { n: arabicNumber(SKILL_GAMES.length), total: arabicNumber(GAMES_TOTAL) })}
          </p>
        </div>
        <BackButton onClick={onBack} />
      </div>

      <div className="mb-3 flex flex-wrap gap-1.5">
        {SKILL_FILTERS.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setFilter(item.key)}
            className={`shrink-0 rounded-full border-[3px] border-ink px-3 py-1.5 text-xs font-black shadow-hardsm transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
              filter === item.key ? item.color : 'bg-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2">
        {list.map((key) => (
          <GameTile key={key} activity={key} onClick={() => onPlay(key)} />
        ))}
      </div>
    </ScreenShell>
  );
}


/* ------------------------------------------------------------- path list */

function ArabicScreen({ onLetters, onNumbers, onMadd, onColors, onAnimals, onPath, onBack, letters = LETTERS, numbers = NUMBERS, madd = MADD, colors = COLORS, animals = ANIMALS }) {
  const { t } = useLang();
  const tiles = [
    { key: 'letters', color: 'bg-bubble', art: 'أ', title: t('letters.title'), sub: `${arabicNumber(letters.length)} ${t('home.letters.unit')}`, tag: t('home.letters.tag') },
    { key: 'numbers', color: 'bg-aqua', art: '١', title: t('numbers.title'), sub: `${arabicNumber(numbers.length)} ${t('home.numbers.unit')}`, tag: t('home.numbers.tag') },
    { key: 'madd', color: 'bg-grape', art: 'با', title: t('madd.title'), sub: `${arabicNumber(madd.length)} ${t('home.madd.unit')}`, tag: t('home.madd.tag') },
    { key: 'colors', color: 'bg-leaf', art: '🎨', title: t('colors.title'), sub: `${arabicNumber(colors.length)} ${t('home.colors.unit')}`, tag: t('home.colors.tag') },
    { key: 'animals', color: 'bg-tangerine', art: '🦁', title: 'الحيوانات', sub: `${arabicNumber(animals.length)} حيوان`, tag: 'أصوات' },
  ];
  const go = { letters: onLetters, numbers: onNumbers, madd: onMadd, colors: onColors, animals: onAnimals };

  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="section-title">{t('arabic.title')}</h2>
          <p className="section-sub">{t('arabic.sub')}</p>
        </div>
        <BackButton onClick={onBack} />
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {tiles.map((tile) => (
          <PathTile key={tile.key} {...tile} onClick={go[tile.key]} />
        ))}
        <button type="button" onClick={onPath} className="tile bg-sun min-h-[8rem]">
          <span className="pill absolute right-1.5 top-1.5 bg-white text-[0.6rem]">{t('home.levels')}</span>
          <span className="tile-art pt-7 text-4xl">🗺️</span>
          <span className="tile-band">
            <span className="block text-base font-black">{t('nav.path')}</span>
            <span className="block text-[0.65rem] font-bold text-ink/55">{t('home.paths.sub')}</span>
          </span>
        </button>
      </div>
    </ScreenShell>
  );
}

function EnglishScreen({ onBack }) {
  const { t } = useLang();
  const items = [t('english.item1'), t('english.item2'), t('english.item3')];
  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="section-title">{t('english.title')}</h2>
          <p className="section-sub">English — {t('area.english.soon')}</p>
        </div>
        <BackButton onClick={onBack} />
      </div>

      <div className="brutal bg-aqua p-5 text-center text-white">
        <p className="text-5xl font-black leading-none">A B C</p>
        <p className="mt-2 text-lg font-black">{t('area.english.soon')} 🔒</p>
      </div>

      <div className="brutal mt-3 bg-white p-4">
        <p className="mb-3 text-base font-bold text-ink/70">{t('english.lead')}</p>
        <div className="flex flex-col gap-2">
          {items.map((line) => (
            <p key={line} className="flex items-center gap-2 text-base font-black">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-[3px] border-ink bg-cream text-[0.7rem]">
                ✓
              </span>
              {line}
            </p>
          ))}
        </div>
      </div>

      <p className="pill mt-3 w-full justify-center bg-white text-center text-sm">{t('english.note')}</p>
    </ScreenShell>
  );
}

function PathScreen({ progress, onOpen, onBack, onStickers, levels = LEVELS }) {
  const { t } = useLang();
  return (
    <ScreenShell>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-2xl font-black leading-snug sm:text-3xl">{t('path.title')}</h2>
        <BackButton onClick={onBack} />
      </div>
      <p className="mb-4 text-base font-bold text-ink/60">{t('path.sub')}</p>

      <button
        type="button"
        onClick={onStickers}
        className="brutal-btn mb-4 flex w-full items-center gap-2.5 bg-grape p-3 text-right"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-[3px] border-ink bg-white text-lg">
          🏅
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-sm font-black">ألبوم الستيكرات</span>
          <span className="truncate text-[0.68rem] font-bold text-ink/65">
            {`فتحت ${arabicNumber(stickerCount(progress))} من ${arabicNumber(STICKERS.length)}`}
          </span>
        </span>
        <span className="mr-auto shrink-0 text-base">◀</span>
      </button>


      <div className="flex flex-col gap-4">
        {levels.map((level, i) => {
          const completed = Boolean(progress.completed[level.id]);
          const activity = ACTIVITIES[level.activity];
          return (
            <button
              key={level.id}
              type="button"
              onClick={() => onOpen(i)}
              className={`brutal-btn relative flex items-center gap-3 p-4 text-right ${
                completed ? 'bg-white' : level.color
              }`}
            >
              <span className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border-[3px] border-ink bg-white text-4xl">
                {level.emoji}
                <span className="absolute -right-2.5 -top-2.5 flex h-7 w-7 items-center justify-center rounded-full border-[3px] border-ink bg-sun text-sm font-black">
                  {arabicNumber(i + 1)}
                </span>
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="truncate text-lg font-black leading-tight">{level.title}</span>
                <span className="truncate text-[0.8rem] font-bold text-ink/75">{level.sub}</span>
                <span className="truncate text-[0.72rem] font-black text-ink/65">
                  {activity.emoji} {activity.name}
                </span>
              </span>
              <span
                className={`shrink-0 rounded-full border-[3px] border-ink px-3 py-1.5 text-sm font-black ${
                  completed ? 'bg-sun' : 'bg-white'
                }`}
              >
                {completed ? '⭐' : 'ابدأ'}
              </span>
            </button>
          );
        })}
      </div>
    </ScreenShell>
  );
}

function ProgressScreen({ progress, onBack, onOpen, levels = LEVELS }) {
  const { t } = useLang();
  const idx = nextLevelIndex(progress);
  const done = levels.filter((l) => progress.completed[l.id]).length;
  const next = idx >= 0 ? levels[idx] : null;

  return (
    <ScreenShell>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-2xl font-black leading-snug sm:text-3xl">{t('progress.title')}</h2>
        <BackButton onClick={onBack} />
      </div>

      <div className="mb-5 grid grid-cols-2 gap-4">
        <div className="brutal bg-sun p-4 text-center">
          <p className="text-sm font-black text-ink/60">{t('progress.stars')}</p>
          <p className="text-3xl font-black">⭐ {arabicNumber(progress.stars)}</p>
        </div>
        <div className="brutal bg-aqua p-4 text-center">
          <p className="text-sm font-black text-ink/60">{t('progress.levels')}</p>
          <p className="text-3xl font-black">{arabicNumber(done)} من {arabicNumber(levels.length)}</p>
        </div>
      </div>

      <div className="brutal mb-5 bg-white p-5">
        <p className="mb-1 text-sm font-black text-ink/55">{t('progress.next')}</p>
        <p className="text-2xl font-black">{next ? next.title : t('progress.all')}</p>
        {next ? <p className="text-base font-bold text-ink/65">{next.sub}</p> : null}
      </div>

      <div className="brutal mb-5 bg-white p-4">
        <p className="mb-3 text-sm font-black text-ink/55">{t('progress.coming')}</p>
        <div className="flex flex-col gap-3">
          {LEVELS.map((level) => {
            const completed = Boolean(progress.completed[level.id]);
            return (
              <div key={level.id} className="flex items-center gap-3">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center border-[3px] border-ink text-base font-black ${
                    completed ? 'bg-leaf' : 'bg-sun'
                  }`}
                >
                  {completed ? '✓' : '▶'}
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-base font-black">{level.title}</span>
                  <span className="truncate text-sm font-bold text-ink/50">
                    {ACTIVITIES[level.activity].name}
                  </span>
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {next ? <NextButton onClick={() => onOpen(idx)} label={`افتح ${next.title} ▶`} /> : null}
    </ScreenShell>
  );
}

/* ------------------------------------------------------------------- app */

/* ------------------------------------------------------ شاشات المستويات */

function LessonShell({ title, emoji, color, step, total, onBack, children }) {
  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border-[3px] border-ink text-sm ${color}`}>
            {emoji}
          </span>
          <h2 className="truncate text-lg font-black leading-tight">{title}</h2>
        </div>
        <BackButton onClick={onBack} />
      </div>
      <ProgressBar step={step} total={total} color="bg-bubble" />
      {children}
    </ScreenShell>
  );
}

function LetterLesson({ item, color, step, total, onNext, onBack }) {
  const clip = useClip(item.audio);
  const word = useClip(item.wordAudio);
  return (
    <LessonShell title={`حرف ${item.name}`} emoji="🔠" color={color} step={step} total={total} onBack={onBack}>
      <button type="button" onClick={clip.play} className={`brutal-btn mb-3 w-full ${color} py-4`}>
        <span className="block text-[6.5rem] font-black leading-none">{item.l}</span>
      </button>

      <div className="brutal mb-3 flex items-center justify-between gap-3 bg-white p-3">
        <div className="text-right">
          <p className="text-xs font-black text-ink/50">اسمه</p>
          <p className="text-xl font-black">{item.name}</p>
        </div>
        <SpeakerButton name={item.audio} label="اسمع" size="sm" />
      </div>

      <button type="button" onClick={word.play} className="brutal mb-4 w-full bg-white p-3">
        <div className="flex items-center justify-center gap-3">
          <span className="text-5xl leading-none">{item.emoji}</span>
          <span className="text-2xl font-black">{item.word}</span>
        </div>
      </button>

      <NextButton onClick={onNext} label={step >= total ? 'يلا نلعب ▶' : 'التالي ▶'} />
    </LessonShell>
  );
}

function NumberLesson({ item, color, step, total, onNext, onBack }) {
  const clip = useClip(item.audio);
  const dots = Array.from({ length: Math.min(item.n, 20) });
  return (
    <LessonShell title={`رقم ${item.word}`} emoji="🔢" color={color} step={step} total={total} onBack={onBack}>
      <button type="button" onClick={clip.play} className={`brutal-btn mb-3 w-full ${color} py-4`}>
        <span className="block text-[6rem] font-black leading-none">{arabicNumber(item.n)}</span>
      </button>

      <div className="brutal mb-3 flex items-center justify-between gap-3 bg-white p-3">
        <div className="text-right">
          <p className="text-xs font-black text-ink/50">اسمه</p>
          <p className="text-xl font-black">{item.word}</p>
        </div>
        <SpeakerButton name={item.audio} label="اسمع" size="sm" />
      </div>

      <div className="brutal mb-4 bg-white p-3">
        <p className="mb-2 text-center text-xs font-black text-ink/50">عدّ</p>
        <div className="flex flex-wrap items-center justify-center gap-1">
          {dots.map((_, i) => (
            <span key={`d${i}`} className="h-5 w-5 rounded-full border-[3px] border-ink bg-sun" />
          ))}
        </div>
      </div>

      <NextButton onClick={onNext} label={step >= total ? 'يلا نلعب ▶' : 'التالي ▶'} />
    </LessonShell>
  );
}

function MaddLesson({ item, color, step, total, onNext, onBack }) {
  const clip = useClip(item.audio);
  return (
    <LessonShell title={`مد حرف ${item.letter}`} emoji="🎵" color={color} step={step} total={total} onBack={onBack}>
      <button type="button" onClick={clip.play} className={`brutal-btn mb-3 w-full ${color} py-5`}>
        <span className="block text-5xl font-black leading-tight">{item.forms.join(' · ')}</span>
      </button>
      <div className="brutal mb-4 bg-white p-4">
        <p className="mb-2 text-center text-sm font-black text-ink/55">بالألف والواو والياء</p>
        <div className="flex items-center justify-center gap-3">
          {item.forms.map((f) => (
            <span key={f} className="rounded-xl border-[3px] border-ink bg-cream px-3 py-2 text-2xl font-black">
              {f}
            </span>
          ))}
        </div>
      </div>
      <NextButton onClick={onNext} label={step >= total ? 'يلا نلعب ▶' : 'التالي ▶'} />
    </LessonShell>
  );
}

function DoneScreen({ level, earned, nextLevel, onNext, onPath }) {
  return (
    <ScreenShell>
      <Celebration
        title={`خلصت ${level.title}`}
        subtitle={`جمعت ${starsText(earned)}`}
        emoji={level.emoji || '🏆'}
        stars={earned}
        nextLabel={nextLevel ? 'المستوى اللي بعده' : undefined}
        onNext={nextLevel ? onNext : undefined}
        backLabel="رجعني لرحلتي"
        onBack={onPath}
      />
    </ScreenShell>
  );
}

function MiniDoneScreen({ title, earned, onAgain, onBack }) {
  return (
    <ScreenShell>
      <Celebration
        title={`خلصت ${title}`}
        subtitle={`جمعت ${starsText(earned)}`}
        emoji="🌟"
        stars={earned}
        nextLabel="العب تاني"
        onNext={onAgain}
        backLabel="رجوع"
        onBack={onBack}
      />
    </ScreenShell>
  );
}

export default function App() {
  const [lang, setLang] = useState(DEFAULT_LANG);
  const C = useMemo(() => getCurriculum(lang), [lang]);
  const strings = useMemo(
    () => ({ lang, dir: dirOf(lang), setLang, t: (key, vars) => tr(lang, key, vars) }),
    [lang]
  );
  const [progress, setProgress] = useState(emptyProgress);
  const [screen, setScreen] = useState('home');
  const [levelIndex, setLevelIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [earned, setEarned] = useState(0);
  const [letterId, setLetterId] = useState(1);
  const [numberN, setNumberN] = useState(0);
  const [maddId, setMaddId] = useState(1);
  const [colorIndex, setColorIndex] = useState(0);
  const [animalIndex, setAnimalIndex] = useState(0);
  const [session, setSession] = useState(null);
  const [sessionStars, setSessionStars] = useState(0);
  const [sessionKey, setSessionKey] = useState(0);
  const [newSticker, setNewSticker] = useState(null);
  const [stickerQueue, setStickerQueue] = useState([]);
  const [today, setToday] = useState(null);
  const [stickersBack, setStickersBack] = useState('home');
  const loaded = useRef(false);

  useEffect(() => {
    setProgress(readProgress());
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      /* storage blocked: keep working in memory */
    }
  }, [progress]);

  /* كل ما تقدّم الطفل يتغيّر: نشوف لو فتح ستيكر جديد ونحتفل بيه مرة واحدة */
  useEffect(() => {
    if (!loaded.current) return;
    const saved = progress.stickers || {};
    const fresh = unlockedIds(progress).filter((id) => !saved[id]);
    if (!fresh.length) return;
    const stamped = { ...saved };
    fresh.forEach((id) => {
      stamped[id] = Date.now();
    });
    setProgress((p) => ({ ...p, stickers: { ...(p.stickers || {}), ...stamped } }));
    setStickerQueue((q) => [...q, ...fresh.filter((id) => !q.includes(id))]);
  }, [progress]);

  /* شاشات آمنة: مش بنقطع لعبة شغالة باحتفال ستيكر — بنستنّى الطفل يخلص */
  const SAFE_FOR_STICKER = [
    'home',
    'path',
    'stickers',
    'games',
    'arabic',
    'letters',
    'numbers',
    'madd',
  ];

  useEffect(() => {
    if (newSticker || !stickerQueue.length) return;
    if (!SAFE_FOR_STICKER.includes(screen)) return;
    const id = stickerQueue[0];
    setNewSticker({ sticker: STICKERS.find((item) => item.id === id), extra: stickerQueue.length - 1 });
    setStickerQueue([]);
  }, [stickerQueue, screen, newSticker]);

  /* مهمة اليوم: بتتحسب بعد التحميل عشان التاريخ مايبقاش مختلف بين السيرفر والمتصفح */
  useEffect(() => {
    if (!loaded.current) return;
    const key = dailyGame();
    setToday({
      key,
      activity: key,
      name: ACTIVITIES[key] ? ACTIVITIES[key].name : key,
      emoji: ACTIVITIES[key] ? ACTIVITIES[key].emoji : '🎯',
      done: isTodayDone(progress),
      streak: streakDays(progress),
    });
  }, [progress]);

  const level = LEVELS[levelIndex];
  const items = useMemo(() => (level ? levelItems(level) : []), [level]);
  const total = items.length;

  const addStar = useCallback(() => {
    playPraise();
    setEarned((e) => e + 1);
    setProgress((p) => ({ ...p, stars: p.stars + 1, lastAt: Date.now() }));
  }, []);

  const addSessionStar = useCallback(() => {
    playPraise();
    setSessionStars((s) => s + 1);
    setProgress((p) => ({ ...p, stars: p.stars + 1, lastAt: Date.now() }));
  }, []);

  /* نهاية لعبة مستقلة: نسجّل إنها اتلعبت عشان تقرير الأهل يبان فيه */
  const finishGame = useCallback(() => {
    setScreen('miniDone');
    setProgress((p) => {
      const activity = session ? session.level.activity : null;
      const plays = { ...(p.plays || {}) };
      if (activity) plays[activity] = (Number(plays[activity]) || 0) + 1;
      const days = { ...(p.days || {}) };
      if (activity && activity === dailyGame()) days[dayKey()] = Date.now();
      return { ...p, plays, days, lastAt: Date.now() };
    });
  }, [session]);

  const openLevel = useCallback(
    (index) => {
      const target = LEVELS[index];
      if (!target) return;
      const resume = progress.pos[target.id] || 0;
      setLevelIndex(index);
      setStep(Math.min(resume, levelItems(target).length - 1));
      setEarned(0);
      setScreen('lesson');
    },
    [progress.pos]
  );

  const startGame = useCallback((activity, seed = 0, back = 'games') => {
    setSession({ level: miniLevel(activity, seed), back });
    setSessionStars(0);
    setSessionKey((k) => k + 1);
    setScreen('session');
  }, []);

  const nextLesson = () => {
    if (step + 1 >= total) {
      setProgress((p) => ({ ...p, pos: { ...p.pos, [level.id]: 0 } }));
      setScreen('activity');
      return;
    }
    setStep((s) => s + 1);
    setProgress((p) => ({ ...p, pos: { ...p.pos, [level.id]: step + 1 } }));
  };

  const leaveLesson = () => {
    setProgress((p) => ({ ...p, pos: { ...p.pos, [level.id]: step } }));
    setScreen('path');
  };

  const finishLevel = () => {
    setProgress((p) => {
      const pos = { ...p.pos };
      delete pos[level.id];
      return { ...p, completed: { ...p.completed, [level.id]: true }, pos };
    });
    setScreen('done');
  };

  const showNav = NAV_SCREENS.includes(screen);

  return (
    <LangContext.Provider value={strings}>
    <main dir={strings.dir} className="min-h-screen bg-night bg-dots px-3 pb-[calc(7.5rem+env(safe-area-inset-bottom))] pt-3 md:pb-6">
      <div className="mx-auto w-full max-w-xl rounded-[26px] border-[3px] border-ink bg-cream p-3 shadow-hardlg">
      <div className="no-print">
        <TopBar stars={progress.stars} onParents={() => setScreen('parents')} />
      </div>
      <div className="mt-3">
      {screen === 'home' && (
        <HomeScreen
          progress={progress}
          onLetters={() => setScreen('letters')}
          onNumbers={() => setScreen('numbers')}
          onMadd={() => setScreen('madd')}
          onGames={() => setScreen('games')}
          onPath={() => setScreen('path')}
          onProgress={() => setScreen('progress')}
          onQuick={(game) => startGame(game, 0, 'home')}
          onStickers={() => {
            setStickersBack('home');
            setScreen('stickers');
          }}
          today={today}
          onDaily={() => startGame(today.activity, 0, 'home')}
          onArabic={() => setScreen('arabic')}
          onEnglish={() => setScreen('english')}
          levels={C.levels}
        />
      )}

      {screen === 'arabic' && (
        <ArabicScreen
          letters={C.letters}
          numbers={C.numbers}
          madd={C.madd}
          colors={C.colors}
          animals={C.animals}
          onLetters={() => setScreen('letters')}
          onNumbers={() => setScreen('numbers')}
          onMadd={() => setScreen('madd')}
          onColors={() => setScreen('colors')}
          onAnimals={() => setScreen('animals')}
          onPath={() => setScreen('path')}
          onBack={() => setScreen('home')}
        />
      )}

      {screen === 'colors' && (
        <ColorsScreen
          colors={C.colors}
          onPick={(color) => {
            const found = C.colors.findIndex((c) => c.key === color.key);
            setColorIndex(found < 0 ? 0 : found);
            setScreen('color');
          }}
          onColoring={() => setScreen('coloring')}
          onBack={() => setScreen('arabic')}
        />
      )}

      {screen === 'color' && (
        <ColorCardScreen
          colors={C.colors}
          index={colorIndex}
          onStep={setColorIndex}
          onPlay={(game) => startGame(game, 0, 'color')}
          onColoring={() => setScreen('coloring')}
          onBack={() => setScreen('colors')}
        />
      )}

      {screen === 'coloring' && <ColoringScreen onBack={() => setScreen('colors')} />}

      {screen === 'animals' && (
        <AnimalsScreen
          animals={C.animals}
          onPick={(animal) => {
            const found = C.animals.findIndex((a) => a.slug === animal.slug);
            setAnimalIndex(found < 0 ? 0 : found);
            setScreen('animal');
          }}
          onBack={() => setScreen('arabic')}
        />
      )}

      {screen === 'animal' && (
        <AnimalCardScreen
          animals={C.animals}
          index={animalIndex}
          onStep={setAnimalIndex}
          onPlay={(game) => startGame(game, 0, 'animal')}
          onBack={() => setScreen('animals')}
        />
      )}

      {screen === 'english' && <EnglishScreen onBack={() => setScreen('home')} />}

      {screen === 'letters' && (
        <LettersScreen
          letters={C.letters}
          levels={C.levels}
          onPick={(id) => {
            setLetterId(id);
            setScreen('letter');
          }}
          onBack={() => setScreen('home')}
        />
      )}

      {screen === 'letter' && (
        <LetterScreen
          letterId={letterId}
          onPlay={(game, seed) => startGame(game, seed, 'letter')}
          onStep={(id) => setLetterId(id)}
          onBack={() => setScreen('letters')}
        />
      )}

      {screen === 'numbers' && (
        <NumbersScreen
          numbers={C.numbers}
          onPick={(n) => {
            setNumberN(n);
            setScreen('number');
          }}
          onBack={() => setScreen('home')}
        />
      )}

      {screen === 'number' && (
        <NumberScreen
          n={numberN}
          onPlay={(game, seed) => startGame(game, seed, 'number')}
          onBack={() => setScreen('numbers')}
        />
      )}

      {screen === 'madd' && (
        <MaddScreen
          madd={C.madd}
          onPick={(id) => {
            setMaddId(id);
            setScreen('maddCard');
          }}
          onBack={() => setScreen('home')}
        />
      )}

      {screen === 'maddCard' && (
        <MaddCardScreen
          maddId={maddId}
          onPlay={(game, seed) => startGame(game, seed, 'maddCard')}
          onBack={() => setScreen('madd')}
        />
      )}

      {screen === 'games' && (
        <GamesScreen onPlay={(game) => startGame(game, 0, 'games')} onBack={() => setScreen('home')} />
      )}

      {screen === 'session' && session && (
        <Activity
          key={`${session.level.id}-${sessionKey}`}
          level={session.level}
          onStar={addSessionStar}
          onComplete={finishGame}
          onBack={() => setScreen(session.back)}
        />
      )}

      {screen === 'miniDone' && session && (
        <MiniDoneScreen
          title={ACTIVITIES[session.level.activity].name}
          earned={sessionStars}
          onAgain={() => startGame(session.level.activity, 0, session.back)}
          onBack={() => setScreen(session.back)}
        />
      )}

      {screen === 'stickers' && (
        <StickerAlbum progress={progress} onBack={() => setScreen(stickersBack)} />
      )}

      {screen === 'parents' && (
        <ParentsScreen
          progress={progress}
          levels={LEVELS}
          onBack={() => setScreen('home')}
          onReset={() => setProgress(emptyProgress())}
          onCertificate={() => setScreen('certificate')}
        />
      )}

      {screen === 'certificate' && (
        <CertificateScreen
          progress={progress}
          levels={C.levels}
          onBack={() => setScreen('parents')}
          onName={(name) => setProgress((p) => ({ ...p, name }))}
        />
      )}

      {screen === 'path' && (
        <PathScreen
          progress={progress}
          levels={C.levels}
          onOpen={openLevel}
          onStickers={() => {
            setStickersBack('path');
            setScreen('stickers');
          }}
          onBack={() => setScreen('home')}
        />
      )}

      {screen === 'progress' && (
        <ProgressScreen progress={progress} levels={C.levels} onBack={() => setScreen('home')} onOpen={openLevel} />
      )}

      {screen === 'lesson' && level && (
        <>
          {level.kind === 'letters' && (
            <LetterLesson
              key={`l-${items[step].id}`}
              item={items[step]}
              color={level.color}
              step={step + 1}
              total={total}
              onNext={nextLesson}
              onBack={leaveLesson}
            />
          )}
          {level.kind === 'numbers' && (
            <NumberLesson
              key={`n-${items[step].n}`}
              item={items[step]}
              color={level.color}
              step={step + 1}
              total={total}
              onNext={nextLesson}
              onBack={leaveLesson}
            />
          )}
          {level.kind === 'madd' && (
            <MaddLesson
              key={`m-${items[step].id}`}
              item={items[step]}
              color={level.color}
              step={step + 1}
              total={total}
              onNext={nextLesson}
              onBack={leaveLesson}
            />
          )}
        </>
      )}

      {screen === 'activity' && level && (
        <Activity
          key={level.id}
          level={level}
          onStar={addStar}
          onComplete={finishLevel}
          onBack={() => setScreen('path')}
        />
      )}

      {screen === 'done' && level && (
        <DoneScreen
          level={level}
          earned={earned}
          nextLevel={LEVELS[levelIndex + 1] || null}
          onNext={() => openLevel(levelIndex + 1)}
          onPath={() => setScreen('path')}
        />
      )}
      </div>
      </div>
      <div className="no-print">{showNav ? <BottomNav screen={screen} onGo={setScreen} /> : null}</div>
      {newSticker && newSticker.sticker ? (
        <StickerPopup
          sticker={newSticker.sticker}
          extra={newSticker.extra}
          onClose={() => setNewSticker(null)}
        />
      ) : null}
    </main>
    </LangContext.Provider>
  );
}
