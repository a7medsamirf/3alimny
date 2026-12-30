'use client';

import { useCallback, useEffect, useState } from 'react';
import { ACTIVITIES, ANIMALS, COLORS, LETTERS, LEVELS, MADD, NUMBERS, arabicNumber } from '@/data/curriculum';
import { LETTER_GAMES, MADD_GAMES, NUMBER_GAMES, letterTint } from '@/config/constants';
import { stopVoice, useClip } from '@/lib/audio';
import { useLang } from '@/lib/i18n';
import { BackButton, ScreenShell, SpeakerButton } from '@/components/ui';
import { AppleArt, FeatureTile, GamepadArt, NumberOneArt, OwlArt, SparkleBadge } from '@/components/BrandArt';
import { TraceBoard } from '@/features/games/activities';
import { Icon } from '@/components/icons';
/* الحروف العربية اللي الطفل فتحها وسمعها — محفوظة محلياً */
const AR_HEARD_KEY = '3alimny-arabic-heard-v1';

export function useHeardArabicLetters() {
  const [heard, setHeard] = useState({});

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(AR_HEARD_KEY);
      if (raw) setHeard(JSON.parse(raw) || {});
    } catch (e) {
      /* ignore */
    }
  }, []);

  const markHeard = useCallback((id) => {
    setHeard((prev) => {
      if (prev[id]) return prev;
      const next = { ...prev, [id]: true };
      try {
        window.localStorage.setItem(AR_HEARD_KEY, JSON.stringify(next));
      } catch (e) {
        /* ignore */
      }
      return next;
    });
  }, []);

  return { heard, markHeard, count: Object.keys(heard).length };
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

export function LettersScreen({ onPick, onBack, letters = LETTERS }) {
  const { t } = useLang();

  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="section-title">{t('letters.title')}</h2>
          <p className="section-sub">{t('letters.sub')}</p>
        </div>
        <BackButton onClick={onBack} />
      </div>

      <div className="grid grid-cols-4 gap-2.5">
        {letters.map((letter, i) => (
          <button
            key={letter.id}
            type="button"
            onClick={() => onPick(letter.id)}
            className="letter-tile"
            style={{ backgroundColor: letterTint(i) }}
          >
            <span className="letter-tile-art">{letter.l}</span>
            <span className="letter-tile-emoji">{letter.emoji}</span>
            <span className="letter-tile-name">{letter.name}</span>
          </button>
        ))}
      </div>
    </ScreenShell>
  );
}

export function NumbersScreen({ onPick, onBack, numbers = NUMBERS }) {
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

export function MaddScreen({ onPick, onBack, madd = MADD }) {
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

export function LetterScreen({ letterId, onPlay, onBack, onStep, onTrace, onHear }) {
  const item = LETTERS[letterId - 1];
  const prevItem = letterId > 1 ? LETTERS[letterId - 2] : null;
  const nextItem = letterId < LETTERS.length ? LETTERS[letterId] : null;
  const name = useClip(item.audio);

  useEffect(() => {
    if (onHear) onHear(item.id);
    const timer = setTimeout(() => name.play(), 320);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.id, item.audio, name.play]);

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

      {onTrace ? (
        <div className="mb-4">
          <button
            type="button"
            onClick={onTrace}
            className="brutal-btn flex w-full items-center justify-center gap-2 bg-sun px-4 py-3.5 text-base font-black text-ink"
          >
            <span>✨</span>
            <span>✍️ ارسم الحرف بصباعك</span>
            <span>✨</span>
          </button>
        </div>
      ) : null}

      <p className="mb-3 text-base font-black text-ink/55">العب بالحرف ده</p>
      <GameButtons list={LETTER_GAMES} onPlay={(game) => onPlay(game, letterId - 1)} />

      <div className="mt-5 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          disabled={!prevItem}
          onClick={() => prevItem && onStep(prevItem.id)}
          className="brutal-btn-sm bg-white px-3 py-2.5 text-sm font-black text-ink disabled:opacity-35"
        >
          {prevItem ? `→ حرف ${prevItem.l} (اللي قبله)` : '→ اللي قبله'}
        </button>
        <button
          type="button"
          disabled={!nextItem}
          onClick={() => nextItem && onStep(nextItem.id)}
          className="brutal-btn-sm bg-white px-3 py-2.5 text-sm font-black text-ink disabled:opacity-35"
        >
          {nextItem ? `حرف ${nextItem.l} (اللي بعده) ←` : 'اللي بعده ←'}
        </button>
      </div>
    </ScreenShell>
  );
}

/* شاشة الرسم المخصّصة للحروف العربية — نفس تجربة الإنجليزي تماماً */
export function ArTraceScreen({ letterId, onStep, onBack, onStar }) {
  const item = LETTERS[letterId - 1] || LETTERS[0];
  const prevItem = letterId > 1 ? LETTERS[letterId - 2] : null;
  const nextItem = letterId < LETTERS.length ? LETTERS[letterId] : null;
  const clip = useClip(item.audio);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => clip.play(), 320);
    return () => {
      clearTimeout(timer);
      stopVoice();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.id]);

  const traced = useCallback(() => {
    setFlash(true);
    if (onStar) onStar();
    setTimeout(() => setFlash(false), 1400);
  }, [onStar]);

  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="section-title text-2xl">اكتب حرف {item.name}</h2>
          <p className="section-sub">ارسم بصباعك فوق الحرف</p>
        </div>
        <BackButton onClick={onBack} />
      </div>

      <TraceBoard key={item.id} letter={item} onDone={traced} onHear={clip.play} resetKey={item.id} />

      {flash ? (
        <div className="mt-2.5 flex justify-center">
          <span className="pill bg-leaf text-white">برافو عليك! ⭐</span>
        </div>
      ) : null}

      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          disabled={!prevItem}
          onClick={() => prevItem && onStep(prevItem.id)}
          className="brutal-btn-sm bg-white px-3 py-2.5 text-sm font-black text-ink disabled:opacity-35"
        >
          {prevItem ? `→ حرف ${prevItem.l} (اللي قبله)` : '→ اللي قبله'}
        </button>
        <button
          type="button"
          disabled={!nextItem}
          onClick={() => nextItem && onStep(nextItem.id)}
          className="brutal-btn-sm bg-white px-3 py-2.5 text-sm font-black text-ink disabled:opacity-35"
        >
          {nextItem ? `حرف ${nextItem.l} (اللي بعده) ←` : 'اللي بعده ←'}
        </button>
      </div>
    </ScreenShell>
  );
}

export function NumberScreen({ n, onPlay, onBack, onStep }) {
  const item = NUMBERS[n];
  const clip = useClip(item.audio);
  const emoji = ['🍎', '⭐', '🐟', '🌹', '🍌', '🚗', '🐝', '🎈'][n % 8];

  useEffect(() => {
    const timer = setTimeout(() => clip.play(), 320);
    return () => clearTimeout(timer);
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
            <div className="mt-5 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={item.n <= 0}
              onClick={() => onStep && onStep(item.n - 1)}
              className="brutal-btn-sm bg-white px-4 py-2 text-lg font-black disabled:opacity-30"
            >
              → اللي قبله
            </button>
            <span className="pill bg-white text-xs font-black" dir="ltr">
              {arabicNumber(item.n)} / {arabicNumber(NUMBERS.length - 1)}
            </span>
            <button
              type="button"
              disabled={item.n >= NUMBERS.length - 1}
              onClick={() => onStep && onStep(item.n + 1)}
              className="brutal-btn-sm bg-white px-4 py-2 text-lg font-black disabled:opacity-30"
            >
              اللي بعده ←
            </button>
      </div>
      <GameButtons list={NUMBER_GAMES} onPlay={(game) => onPlay(game, item.n)} />


    </ScreenShell>
  );
}

export function MaddCardScreen({ maddId, onPlay, onBack }) {
  const item = MADD[maddId - 1];
  const clip = useClip(item.audio);

  useEffect(() => {
    const timer = setTimeout(() => clip.play(), 320);
    return () => clearTimeout(timer);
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

export function ArabicScreen({
  onLetters,
  onNumbers,
  onMadd,
  onColors,
  onAnimals,
  onGames,
  onPath,
  onBack,
  heardCount = 0,
  letters = LETTERS,
  numbers = NUMBERS,
  colors = COLORS,
  animals = ANIMALS,
}) {
  const { t } = useLang();
  const totalLetters = letters.length || 28;
  const pct = Math.max(0, Math.min(100, Math.round((heardCount / totalLetters) * 100)));

  const tiles = [
    {
      key: 'letters',
      color: 'bg-[#FF5A65]',
      art: <span>أ</span>,
      title: t('letters.title'),
      sub: `${arabicNumber(totalLetters)} حرف مع الأصوات`,
      tag: 'أ-ي',
      onClick: onLetters,
    },
    {
      key: 'numbers',
      color: 'bg-[#2563EB]',
      art: <NumberOneArt />,
      title: t('numbers.title'),
      sub: `من ٠ إلى ${arabicNumber(numbers.length - 1)} مع العدّ`,
      tag: '٠-٢٠',
      onClick: onNumbers,
    },
    {
      key: 'madd',
      color: 'bg-[#10B981]',
      art: <AppleArt />,
      title: 'المدود وكلمات',
      sub: 'المد بالألف والواو والياء',
      tag: 'كلمات',
      onClick: onMadd,
    },
    {
      key: 'games',
      color: 'bg-[#FFD43B]',
      art: <GamepadArt />,
      title: 'ألعاب عربي',
      sub: 'ألعاب ممتعة وتحديات',
      tag: 'ألعاب',
      onClick: onGames || onLetters,
    },
  ];

  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="section-title text-2xl">العربي</h2>
          <p className="section-sub">حروف وأرقام وكلمات ومدود — منهج رياض الأطفال</p>
        </div>
        <BackButton onClick={onBack} />
      </div>

      {/* بانر البداية بتدرّج أحمر مرجاني + شريط التقدّم + البومة المرسومة */}
      <div className="brutal relative overflow-hidden rounded-[24px] bg-gradient-to-b from-[#FF7078] to-[#F24B57] px-4 pt-4 pb-0 text-white">
        <div className="flex items-start gap-3">
          <SparkleBadge>
            <span>أ</span>
          </SparkleBadge>
          <div className="min-w-0 flex-1 pt-0.5">
            <p className="text-[1.35rem] font-black leading-tight">يلا نتعلّم عربي!</p>
            <p className="mt-1 text-[0.74rem] font-bold text-white/95">
              سمعت {arabicNumber(heardCount)} من {arabicNumber(totalLetters)} حرف • كل حرف فيه صوته وصورته
            </p>
          </div>
        </div>

        <div className="mt-3 flex items-end justify-between gap-2">
           <div className="-mb-2 shrink-0 leading-none">
            <OwlArt size={86} />
          </div>
          <div className="mb-3.5 flex-1 rounded-2xl border-[2.5px] border-ink bg-white px-3 py-2 text-ink shadow-hardsm">
            <div className="flex items-center justify-center gap-1.5 text-[0.74rem] font-black">
              <span aria-hidden="true">⭐</span>
              <span>
                {arabicNumber(heardCount)} من {arabicNumber(totalLetters)} حرف
              </span>
            </div>
            <div className="mt-1.5 h-2.5 overflow-hidden rounded-full border-[2px] border-ink bg-cream">
              <div
                className="h-full rounded-full bg-[#FFD43B] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
         
        </div>
      </div>

      {/* فقاعة كلام البومة بذيل يشاور لفوق نحو البومة */}
      <div className="relative mt-3 mb-4 flex justify-start ps-2">
        <div className="relative inline-flex items-center gap-1.5 rounded-full border-[2.5px] border-ink bg-white px-4 py-1.5 text-xs font-black text-ink shadow-hardsm">
          <span
            className="absolute -top-[8px] right-10 h-3.5 w-3.5 rotate-45 border-l-[2.5px] border-t-[2.5px] border-ink bg-white"
            aria-hidden="true"
          />
          <span aria-hidden="true">🦉</span>
          <span>أنا بومة علّمني — يلا نتعلّم عربي!</span>
        </div>
      </div>

      {/* شبكة الأقسام الأربعة (2x2) */}
      <div className="grid grid-cols-2 gap-3">
        {tiles.map(({ key, ...tile }) => (
          <FeatureTile key={key} {...tile} />
        ))}
      </div>

      {/* أقسام إضافية: الألوان والحيوانات */}
      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={onColors}
          className="brutal-btn flex items-center gap-2.5 bg-white px-3 py-2.5 text-right"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-[2.5px] border-ink bg-[#D7F7E7] text-xl">
            🎨
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-black text-ink">{t('colors.title')}</span>
            <span className="block text-[0.65rem] font-bold text-ink/55">{arabicNumber(colors.length)} لون</span>
          </span>
        </button>
        <button
          type="button"
          onClick={onAnimals}
          className="brutal-btn flex items-center gap-2.5 bg-white px-3 py-2.5 text-right"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-[2.5px] border-ink bg-[#FFEAD1] text-xl">
            🦁
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-black text-ink">الحيوانات</span>
            <span className="block text-[0.65rem] font-bold text-ink/55">{arabicNumber(animals.length)} حيوان</span>
          </span>
        </button>
      </div>

      {/* شريط رحلتي التحفيزي */}
      {onPath ? (
        <button
          type="button"
          onClick={onPath}
          className="brutal-btn mt-3.5 flex w-full items-center gap-3 rounded-[22px] bg-gradient-to-l from-[#FFD43B] to-[#FFC107] px-4 py-3 text-right"
        >
          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-1.5 text-[0.95rem] font-black text-ink">
              <span aria-hidden="true">🏅</span>
              <span>رحلتي: {arabicNumber(LEVELS.length)} مستويات منظمة</span>
            </span>
            <span className="mt-0.5 block truncate text-[0.7rem] font-bold text-ink/75">
              خريطة التدرّج والستيكرز • ابدأ من المستوى الأول
            </span>
          </span>
          <button className="shrink-0 whitespace-nowrap rounded-full border-[2.5px] border-ink bg-white px-3.5 py-1.5 text-xs font-black text-ink shadow-hardsm">
            ابدأ 
          </button>
        </button>
      ) : null}
    </ScreenShell>
  );
}

