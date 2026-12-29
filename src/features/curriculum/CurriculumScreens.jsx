'use client';

import { useEffect } from 'react';
import { ACTIVITIES, ANIMALS, COLORS, LETTERS, LEVELS, MADD, NUMBERS, arabicNumber } from '@/data/curriculum';
import { LETTER_GAMES, MADD_GAMES, NUMBER_GAMES } from '@/config/constants';
import { useClip } from '@/lib/audio';
import { useLang } from '@/lib/i18n';
import { BackButton, ScreenShell, SpeakerButton } from '@/components/ui';
import { PathTile } from '@/features/home/HomeScreen';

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

export function LettersScreen({ onPick, onBack, letters = LETTERS, levels = LEVELS }) {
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

export function LetterScreen({ letterId, onPlay, onBack, onStep }) {
  const item = LETTERS[letterId - 1];
  const name = useClip(item.audio);

  useEffect(() => {
    const timer = setTimeout(() => name.play(), 320);
    return () => clearTimeout(timer);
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

export function NumberScreen({ n, onPlay, onBack }) {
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
  onPath,
  onBack,
  letters = LETTERS,
  numbers = NUMBERS,
  madd = MADD,
  colors = COLORS,
  animals = ANIMALS,
}) {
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

export function EnglishScreen({ onBack }) {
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
