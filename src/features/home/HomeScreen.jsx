'use client';

import { ACTIVITIES, GAMES_TOTAL, LEVELS, arabicNumber } from '@/data/curriculum';
import { AREAS, GAME_COLORS, QUICK_GAMES } from '@/config/constants';
import { useLang } from '@/lib/i18n';
import { nextLevelIndex } from '@/lib/progress';
import { NumText, ScreenShell, SectionTitle } from '@/components/ui';
import { STICKERS, stickerCount } from '@/features/rewards/stickers';
import { daysText } from '@/features/rewards/daily';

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

export function GameTile({ activity, onClick }) {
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

export function HomeScreen({
  progress,
  today,
  onDaily,
  onArabic,
  onEnglish,
  onLetters,
  onNumbers,
  onMadd,
  onGames,
  onPath,
  onQuick,
  onProgress,
  onStickers,
  installSlot = null,
  levels = LEVELS,
}) {
  const { t } = useLang();
  const done = levels.filter((l) => progress.completed[l.id]).length;
  const idx = nextLevelIndex(progress);
  const next = idx >= 0 ? levels[idx] : null;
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
            onClick={() => onQuick(QUICK_GAMES[Math.floor(Math.random() * QUICK_GAMES.length)])}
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

      {installSlot}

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
        {QUICK_GAMES.map((key) => (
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
