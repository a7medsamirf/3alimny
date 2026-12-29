'use client';

import { useState } from 'react';
import { GAMES_TOTAL, SKILL_GAMES, arabicNumber } from '@/data/curriculum';
import { COLOR_GAMES, MATH_GAMES, SKILL_FILTERS } from '@/config/constants';
import { useLang } from '@/lib/i18n';
import { BackButton, ScreenShell } from '@/components/ui';
import { GameTile } from '@/features/home/HomeScreen';

export function GamesScreen({ onPlay, onBack }) {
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
