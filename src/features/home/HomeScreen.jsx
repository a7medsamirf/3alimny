'use client';

import { ACTIVITIES, GAMES_TOTAL, LETTERS, NUMBERS, SKILL_GAMES, arabicNumber } from '@/data/curriculum';
import { EN_LETTERS, EN_WORDS } from '@/data/english';
import { GAME_COLORS, PATHS, QUICK_GAMES } from '@/config/constants';
import { useLang } from '@/lib/i18n';
import { Icon } from '@/components/icons';
import { ScreenShell, SectionTitle } from '@/components/ui';
import { STICKERS, stickerCount } from '@/features/rewards/stickers';

/* كارت مسار ملوّن: أيقونة في مربع أبيض، عنوان ووصف، وبادج أرقام نظيف */
function PathCard({ path, wide = false, onClick }) {
  if (wide) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`brutal-btn flex w-full items-center gap-3 px-3.5 py-3.5 text-right ${path.color}`}
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-[2.5px] border-ink bg-white text-2xl font-black leading-none text-ink shadow-hardsm">
          {path.art}
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-base font-black leading-tight text-white">{path.title}</span>
          <span className="mt-0.5 text-[0.72rem] font-bold leading-tight text-white/90">{path.sub}</span>
        </span>
        {path.cta ? (
          <span className="shrink-0 whitespace-nowrap rounded-full border-[2.5px] border-ink bg-white px-3 py-1.5 text-[0.7rem] font-black leading-none text-ink shadow-hardsm">
            {path.cta}
          </span>
        ) : null}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`brutal-btn flex w-full flex-col justify-between gap-2.5 p-3 text-right ${path.color}`}
    >
      <span className="flex w-full items-center gap-2.5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-[2.5px] border-ink bg-white text-xl font-black leading-none text-ink shadow-hardsm">
          {path.art}
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[0.95rem] font-black leading-tight text-white">{path.title}</span>
          <span className="mt-0.5 text-[0.65rem] font-bold leading-tight text-white/90">{path.sub}</span>
        </span>
      </span>
      {path.tag ? (
        <span className="w-full rounded-full border-[2px] border-ink/80 bg-white/95 px-2 py-1 text-center text-[0.62rem] font-black leading-none text-ink">
          {path.tag}
        </span>
      ) : null}
    </button>
  );
}

/* تحدي اليوم: كارت لافندر ناعم يجمع المهمة اليومية + النجوم + الستيكرات + شريط تقدم */
function DailyCard({ today, progress, onClick }) {
  const { t } = useLang();
  const totalStickers = STICKERS.length;
  const unlockedStickers = stickerCount(progress);
  const stickerPct = totalStickers > 0 ? Math.round((unlockedStickers / totalStickers) * 100) : 0;
  const pct = today.done ? 100 : Math.max(12, stickerPct);

  return (
    <button
      type="button"
      onClick={onClick}
      className="brutal-btn mt-3 flex w-full items-center gap-3 bg-[#F3EEFF] p-3 text-right"
    >
      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-[2.5px] border-ink bg-white text-[1.9rem] shadow-hardsm">
        {today.emoji}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="flex items-center gap-1.5 text-[0.88rem] font-black leading-tight text-ink">
          <span className="shrink-0" aria-hidden="true">
            {today.done ? '✅' : '🎯'}
          </span>
          <span className="truncate">
            {today.done ? `خلصت ${t('home.daily')}` : `${t('home.daily')}: ${today.name}`}
          </span>
        </span>
        <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[0.68rem] font-bold text-ink/70">
          <span dir="ltr">{`${arabicNumber(unlockedStickers)}/${arabicNumber(totalStickers)}`}</span>
          <span>ستيكر</span>
          <span>•</span>
          <span>⭐ {arabicNumber(progress.stars || 0)} نجمة</span>
        </span>
        <span className="mt-2 block h-2 overflow-hidden rounded-full bg-[#DDD4F7]">
          <span
            className="block h-full rounded-full transition-all duration-300"
            style={{ width: `${pct}%`, backgroundColor: '#7C5CFA' }}
          />
        </span>
      </span>
      <span className="shrink-0 whitespace-nowrap text-[0.72rem] font-black text-[#6D4CE6]">
        {today.done ? 'إعادة ←' : `${t('home.daily.play')} ←`}
      </span>
    </button>
  );
}

export function PathTile({ color, art, title, sub, tag, onClick }) {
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

export function GameTile({ activity, onClick, className = 'min-h-[6.6rem]', bgOverride = null }) {
  const game = ACTIVITIES[activity] || { name: activity, emoji: '🎮' };
  const color = bgOverride || GAME_COLORS[activity] || 'bg-sun';
  return (
    <button type="button" onClick={onClick} className={`tile ${color} ${className}`}>
      <span className="tile-art text-[2.2rem]">{game.emoji}</span>
      <span className="tile-band">{game.name}</span>
    </button>
  );
}

/* كارت مربع أبيض خفيف لألعاب السكرول الأفقي في الرئيسية */
function QuickGameCard({ activity, onClick }) {
  const game = ACTIVITIES[activity] || { name: activity, emoji: '🎮' };
  return (
    <button
      type="button"
      onClick={onClick}
      className="brutal-btn flex w-[5.6rem] shrink-0 snap-start flex-col items-center justify-between gap-2 bg-white px-2 py-3 text-center"
    >
      <span className="flex h-11 w-11 items-center justify-center text-[2rem] leading-none">
        {game.emoji}
      </span>
      <span className="line-clamp-1 w-full text-[0.7rem] font-black leading-tight text-ink">
        {game.name}
      </span>
    </button>
  );
}

const EN_WORD_COUNT = Object.values(EN_WORDS || {}).reduce(
  (n, group) => n + (group && Array.isArray(group.items) ? group.items.length : 0),
  0,
);

export function HomeScreen({
  progress,
  today,
  onDaily,
  onLetters,
  onEnglish,
  onGames,
  onPath,
  onQuick,
  installSlot = null,
}) {
  const { t } = useLang();
  const go = { arabic: onPath, english: onEnglish, games: onGames };

  const paths = PATHS.map((path) => {
    if (path.key === 'arabic') {
      return { ...path, tag: `${arabicNumber(LETTERS.length)} حرف · ${arabicNumber(NUMBERS.length)} رقم` };
    }
    if (path.key === 'english') {
      return { ...path, tag: `${arabicNumber(EN_LETTERS.length)} حرف · ${arabicNumber(EN_WORD_COUNT)} كلمة` };
    }
    return { ...path, sub: `${arabicNumber(SKILL_GAMES.length)} لعبة لتنمية المهارات`, cta: t('home.allgames') };
  });
  const pair = paths.filter((p) => p.key !== 'games');
  const wide = paths.find((p) => p.key === 'games');

  return (
    <ScreenShell>
      {/* Hero Card */}
      <div className="brutal rounded-[22px] bg-white p-4">
        <span className="inline-flex items-center gap-1 rounded-full border-[2px] border-ink bg-sun px-3 py-1 text-[0.7rem] font-black leading-none text-ink">
          🎓 {t('home.pill')}
        </span>
        <h1 className="mt-3 text-[1.55rem] font-black leading-[1.3] text-ink sm:text-[1.75rem]">
          {t('home.title1')} {t('home.title2')}
        </h1>
        <p className="mt-2 text-[0.78rem] font-bold leading-relaxed text-ink/65" hidden>
          {t('home.sub', {
            letters: arabicNumber(LETTERS.length),
            numbers: arabicNumber(NUMBERS.length),
            games: arabicNumber(GAMES_TOTAL),
          })}
        </p>
        <div className="mt-3.5 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onLetters}
            className="brutal-btn flex items-center justify-center gap-1.5 bg-sun px-4 py-2.5 text-[0.9rem] font-black text-ink"
          >
            <span>✨</span>
            <span>{t('home.cta')}</span>
          </button>
          <button
            type="button"
            onClick={() => onQuick(QUICK_GAMES[Math.floor(Math.random() * QUICK_GAMES.length)])}
            className="brutal-btn flex items-center justify-center gap-1.5 bg-cream px-4 py-2.5 text-[0.9rem] font-black text-ink"
          >
            <span>🎲</span>
            <span>{t('home.quick')}</span>
          </button>
        </div>
      </div>

      {/* Merged Daily Challenge & Progress Card */}
      {today ? <DailyCard today={today} progress={progress} onClick={onDaily} /> : null}

      {installSlot}

      {/* Learning Paths */}
      <SectionTitle title={t('home.paths')} sub={t('home.paths.sub')} />
      <div className="grid grid-cols-2 gap-2.5">
        {pair.map((path) => (
          <PathCard key={path.key} path={path} onClick={go[path.key]} />
        ))}
      </div>
      {wide ? (
        <div className="mt-2.5">
          <PathCard path={wide} wide onClick={go[wide.key]} />
        </div>
      ) : null}

      {/* Quick Games horizontal carousel */}
      <SectionTitle
        title={t('home.quickgames')}
        action={
          <button type="button" onClick={onGames} className="text-[0.8rem] font-black text-aqua">
            الكل ←
          </button>
        }
      />
      <div className="-mx-3 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-3 pb-1.5 no-scrollbar md:mx-0 md:px-0">
        {QUICK_GAMES.map((key) => (
          <QuickGameCard key={key} activity={key} onClick={() => onQuick(key)} />
        ))}
      </div>
    </ScreenShell>
  );
}
