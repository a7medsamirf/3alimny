'use client';

import { useMemo, useState } from 'react';
import { ACTIVITIES, CATEGORIES, GAMES_TOTAL, SKILL_GAMES, arabicNumber, categoriesOf, activityCat } from '@/data/curriculum';
import { useLang } from '@/lib/i18n';
import { topPlayedGames } from '@/lib/progress';
import { BackButton, NumText, ScreenShell, SectionTitle } from '@/components/ui';
import { GameTile } from '@/features/home/HomeScreen';

/* ألوان الباستيل الناعمة لكروت «الأكثر لعبًا» زي التصميم المرجعي */
const TOP_PASTELS = ['bg-[#BBDDFB]', 'bg-[#FFC2B4]', 'bg-[#D7C8FB]'];

/* باليت ملوّنة متنوّعة لشبكة الأنشطة الثنائية */
const CARD_PALETTE = [
  'bg-bubble',
  'bg-grape',
  'bg-tangerine',
  'bg-sun',
  'bg-leaf',
  'bg-[#72C8BF]',
  'bg-[#FF85A1]',
  'bg-[#F99DB5]',
  'bg-aqua',
  'bg-[#4FA2F2]',
];

/* الأكثر لعبًا: 3 كروت باستيل ناعمة في صف واحد */
function TopGameCard({ activity, plays, colorClass, onClick }) {
  const game = ACTIVITIES[activity] || { name: activity, emoji: '🎮' };
  return (
    <button
      type="button"
      onClick={onClick}
      className={`brutal-btn flex min-h-[7.2rem] flex-col items-center justify-between gap-1.5 rounded-[20px] px-2 py-3 text-center ${colorClass}`}
    >
      <span className="flex h-12 w-12 items-center justify-center text-[2.4rem] leading-none">
        {game.emoji}
      </span>
      <span className="w-full">
        <span className="block truncate text-[0.76rem] font-black leading-tight text-ink">{game.name}</span>
        {plays > 0 ? (
          <span className="mt-0.5 block text-[0.58rem] font-bold text-ink/60">{`${arabicNumber(plays)} مرة`}</span>
        ) : null}
      </span>
    </button>
  );
}

export function GamesScreen({ onPlay, onBack, progress }) {
  const { t } = useLang();
  const [filter, setFilter] = useState('all');

  const cats = useMemo(() => categoriesOf(SKILL_GAMES), []);
  const top = useMemo(() => topPlayedGames(progress, 3), [progress]);
  const plays = (progress && progress.plays) || {};
  const list = filter === 'all' ? SKILL_GAMES : SKILL_GAMES.filter((key) => activityCat(key) === filter);
  const activeCat = CATEGORIES.find((cat) => cat.key === filter);

  return (
    <ScreenShell>
      <div className="mb-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h2 className="section-title text-2xl">{t('games.title')}</h2>
          <p className="section-sub mt-0.5">
            <NumText text={t('games.sub', { n: arabicNumber(SKILL_GAMES.length), total: arabicNumber(GAMES_TOTAL) })} />
          </p>
        </div>
        <BackButton onClick={onBack} />
      </div>

      {/* شرائح الفلتر في صف أفقي واحد قابل للسحب */}
      <div className="-mx-3 mb-1 flex gap-1.5 overflow-x-auto px-3 pb-1.5 no-scrollbar md:mx-0 md:px-0">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`shrink-0 whitespace-nowrap rounded-full border-[2.5px] border-ink px-3.5 py-1.5 text-xs font-black shadow-hardsm transition-transform active:translate-y-[1px] ${
            filter === 'all' ? 'bg-sun text-ink' : 'bg-white text-ink'
          }`}
        >
          {t('common.all')}
        </button>
        {cats.map((cat) => (
          <button
            key={cat.key}
            type="button"
            onClick={() => setFilter(cat.key)}
            className={`shrink-0 whitespace-nowrap rounded-full border-[2.5px] border-ink px-3.5 py-1.5 text-xs font-black shadow-hardsm transition-transform active:translate-y-[1px] ${
              filter === cat.key ? `${cat.color} text-ink` : 'bg-white text-ink'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* الأكثر لعبًا */}
      <SectionTitle title={`⭐ ${t('games.most')}`} />
      <div className="grid grid-cols-3 gap-2.5">
        {top.map((key, idx) => (
          <TopGameCard
            key={key}
            activity={key}
            plays={Number(plays[key]) || 0}
            colorClass={TOP_PASTELS[idx % TOP_PASTELS.length]}
            onClick={() => onPlay(key)}
          />
        ))}
      </div>

      {/* شبكة الألعاب (عمودين مريحين للّمس) */}
      <SectionTitle
        title={filter === 'all' ? t('games.all') : activeCat ? activeCat.label : t('games.all')}
        sub={<NumText text={`${arabicNumber(list.length)} لعبة`} />}
      />
      <div className="grid grid-cols-2 gap-3">
        {list.map((key, idx) => (
          <GameTile
            key={key}
            activity={key}
            onClick={() => onPlay(key)}
            bgOverride={CARD_PALETTE[idx % CARD_PALETTE.length]}
            className="min-h-[7.6rem]"
          />
        ))}
      </div>
    </ScreenShell>
  );
}
