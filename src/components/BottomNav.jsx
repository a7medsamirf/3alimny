'use client';

import { NAV_ITEMS } from '@/config/constants';
import { Icon } from '@/components/icons';
import { useLang } from '@/lib/i18n';

export function BottomNav({ screen, onGo }) {
  const { t } = useLang();
  const isActive = (key) => {
    if (key === 'arabic') return ['arabic', 'letters', 'letter', 'numbers', 'number', 'madd', 'maddCard'].includes(screen);
    if (key === 'english')
      return ['english', 'enLetters', 'enLetter', 'enNumbers', 'enNumber', 'enWords', 'enWordList'].includes(screen);
    if (key === 'games') return screen === 'games' || screen === 'session' || screen === 'miniDone';
    if (key === 'path') return screen === 'path' || screen === 'progress' || screen === 'lesson' || screen === 'activity' || screen === 'done';
    return screen === key;
  };

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 px-2 pb-[calc(0.4rem+env(safe-area-inset-bottom))] pt-1 md:hidden">
      <div className="mx-auto flex w-full max-w-xl items-stretch gap-1.5 rounded-full border-[3px] border-ink bg-cream p-1.5 shadow-hard">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => onGo(item.key)}
            aria-current={isActive(item.key) ? 'page' : undefined}
            className={`flex min-h-[48px] flex-1 flex-col items-center justify-center gap-0.5 rounded-full border-[3px] border-ink px-0.5 py-1.5 text-[0.62rem] font-black leading-none transition-transform active:translate-y-[2px] ${
              isActive(item.key) ? 'bg-sun shadow-hardsm' : 'border-transparent bg-transparent'
            }`}
          >
            <Icon name={item.key} size={19} />
            <span className="whitespace-nowrap">{t(`nav.${item.key}`)}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
