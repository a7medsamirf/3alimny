'use client';

import { NAV_ITEMS } from '@/config/constants';
import { Icon } from '@/components/icons';
import { useLang } from '@/lib/i18n';

export function BottomNav({ screen, onGo }) {
  const { t } = useLang();
  const isActive = (key) => {
    if (key === 'arabic')
      return ['arabic', 'letters', 'letter', 'arTrace', 'numbers', 'number', 'madd', 'maddCard', 'path', 'progress', 'lesson', 'activity', 'done'].includes(
        screen
      );
    if (key === 'english')
      return ['english', 'enLetters', 'enLetter', 'enNumbers', 'enNumber', 'enWords', 'enWordList'].includes(screen);
    if (key === 'games') return screen === 'games' || screen === 'session' || screen === 'miniDone';
    return screen === key;
  };

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 rounded-t-[26px] border-t-[3px] border-ink/15 bg-white/95 px-2 pb-[calc(0.45rem+env(safe-area-inset-bottom))] pt-2 shadow-[0_-4px_18px_rgba(20,34,74,0.08)] backdrop-blur md:hidden">
      <div className="mx-auto flex w-full max-w-xl items-stretch gap-1.5">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.key);
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onGo(item.key)}
              aria-current={active ? 'page' : undefined}
              className={`flex min-h-[50px] flex-1 flex-col items-center justify-center gap-1 rounded-2xl px-1 py-1.5 text-[0.68rem] font-black leading-none transition-all active:scale-95 ${
                active
                  ? 'border-[2.5px] border-ink bg-sun text-ink shadow-hardsm'
                  : 'border-[2.5px] border-transparent text-ink/70'
              }`}
            >
              {item.key === 'english' ? (
                <span className="text-[0.95rem] font-black leading-none tracking-tight" dir="ltr">
                  Aa
                </span>
              ) : (
                <Icon name={item.key} size={20} strokeWidth={active ? 2.6 : 2.1} />
              )}
              <span className="whitespace-nowrap">{t(`nav.${item.key}`)}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
