'use client';

/* امتحان صغير: مراجعة بخلط الحروف والأرقام والعدّ والحيوانات والألوان والكلمات.
   كل سؤال نوعه مكتوب فوقه، والصوت بيتشغّل لوحده، وفيه زرار «اسمع تاني».
   الغلط بيعلّم الخيار الغلط ويسيبه يحاول تاني — مش بيقفل السؤال. */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { clipUrl, playFile, playPraise, playWrong } from '@/lib/audio';
import { ActivityShell, Toast } from '@/components/ui';
import { ANIMALS, COLORS, LETTERS, NUMBERS } from '@/data/curriculum';
import { useSafeTimeout } from '@/hooks/useSafeTimeout';

const TAP = 'ui/tap';


const ar = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const pickOne = (arr) => arr[Math.floor(Math.random() * arr.length)];

/* أربع اختيارات مختلفة، فيهم الإجابة الصح */
function fourOptions(pool, target, keyOf) {
  const rest = shuffle(pool.filter((item) => keyOf(item) !== keyOf(target))).slice(0, 3);
  return shuffle([target, ...rest]).map((item) => ({ key: keyOf(item), item, right: keyOf(item) === keyOf(target) }));
}

/* ------------------------------------------------------------------ الأسئلة */

function letterQuestion() {
  const target = pickOne(LETTERS);
  return {
    kind: 'letter',
    prompt: 'اسمع الحرف واختار',
    audio: target.audio,
    replay: true,
    target,
    options: fourOptions(LETTERS, target, (x) => x.l),
  };
}

function numberQuestion() {
  const target = pickOne(NUMBERS);
  return {
    kind: 'number',
    prompt: 'اسمع الرقم واختار',
    audio: target.audio,
    replay: true,
    target,
    options: fourOptions(NUMBERS, target, (x) => String(x.n)),
  };
}

function countQuestion() {
  const target = pickOne(NUMBERS.filter((x) => x.n >= 1 && x.n <= 10));
  return {
    kind: 'count',
    seed: Math.floor(Math.random() * 5),
    prompt: 'عدّ الحاجات واختار الرقم',
    audio: null,
    replay: false,
    target,
    options: fourOptions(NUMBERS.filter((x) => x.n >= 1 && x.n <= 12), target, (x) => String(x.n)),
  };
}

function animalQuestion() {
  const withSound = ANIMALS.filter((a) => a.sound);
  const target = pickOne(withSound);
  return {
    kind: 'animal',
    prompt: 'مين الحيوان اللي بيعمل الصوت ده؟',
    audio: target.sound,
    replay: true,
    target,
    options: fourOptions(withSound, target, (x) => x.slug),
  };
}

function colorQuestion() {
  const target = pickOne(COLORS);
  return {
    kind: 'color',
    prompt: 'اسمع اسم اللون واختار اللون',
    audio: target.audio,
    replay: true,
    target,
    options: fourOptions(COLORS, target, (x) => x.key),
  };
}

function wordQuestion() {
  const target = pickOne(LETTERS);
  return {
    kind: 'word',
    prompt: 'اسمع الحرف واختار الكلمة اللي بتبدأ بيه',
    audio: target.audio,
    replay: true,
    target,
    options: fourOptions(LETTERS, target, (x) => x.l),
  };
}

/* اسمع الكلمة المسجّلة واختار صورتها — بيعتمد على ملفات word-*.mp3 */
function wordImageQuestion() {
  const target = pickOne(LETTERS);
  return {
    kind: 'wordimage',
    prompt: 'اسمع الكلمة واختار صورتها',
    audio: target.wordAudio,
    replay: true,
    target,
    options: fourOptions(LETTERS, target, (x) => x.l),
  };
}

const COUNT_ITEMS = ['🍎', '🎈', '🐟', '🍌', '⭐'];

const BUILDERS = [
  letterQuestion,
  numberQuestion,
  countQuestion,
  animalQuestion,
  colorQuestion,
  wordQuestion,
  wordImageQuestion,
];

/* ------------------------------------------------------------------ الشاشة */

function OptionCard({ q, option, wrong, disabled, onPick }) {
  const base =
    'relative flex flex-col items-center justify-center gap-1 rounded-xl border-[3px] border-ink p-2 transition-transform active:translate-y-[3px]';
  const tone = wrong ? 'bg-white opacity-40' : 'bg-white';

  if (q.kind === 'color') {
    return (
      <button
        type="button"
        onClick={() => onPick(option)}
        disabled={disabled}
        className={`${base} ${tone} min-h-[5.2rem]`}
        data-right={option.right ? '1' : '0'}
      >
        <span
          className="block h-12 w-full rounded-lg border-[3px] border-ink"
          style={{ backgroundColor: option.item.hex }}
        />
        <span className="text-sm font-black">{option.item.name}</span>
      </button>
    );
  }

  if (q.kind === 'wordimage') {
    return (
      <button
        type="button"
        onClick={() => onPick(option)}
        disabled={disabled}
        data-right={option.right ? '1' : '0'}
        className={`${base} ${tone} min-h-[5.2rem]`}
      >
        <span className="text-5xl leading-none">{option.item.emoji}</span>
      </button>
    );
  }

  if (q.kind === 'letter') {
    return (
      <button
        type="button"
        onClick={() => onPick(option)}
        disabled={disabled}
        className={`${base} ${tone} min-h-[5.2rem]`}
        data-right={option.right ? '1' : '0'}
      >
        <span className="text-4xl font-black leading-none">{option.item.l}</span>
      </button>
    );
  }

  if (q.kind === 'number' || q.kind === 'count') {
    return (
      <button
        type="button"
        onClick={() => onPick(option)}
        disabled={disabled}
        className={`${base} ${tone} min-h-[5.2rem]`}
        data-right={option.right ? '1' : '0'}
      >
        <span className="text-4xl font-black leading-none">{ar(option.item.n)}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onPick(option)}
      disabled={disabled}
      data-right={option.right ? '1' : '0'}
      className={`${base} ${tone} min-h-[5.2rem]`}
    >
      <span className="text-3xl leading-none">{option.item.emoji}</span>
      <span className="text-xs font-black">{q.kind === 'word' ? option.item.word : option.item.name}</span>
    </button>
  );
}

export function QuizActivity({ onStar, onComplete, onBack }) {
  const questions = useMemo(() => BUILDERS.map((build) => build()), []);
  const [index, setIndex] = useState(0);
  const [wrongKeys, setWrongKeys] = useState([]);
  const [triedWrong, setTriedWrong] = useState(false);
  const [flash, setFlash] = useState(false);
  const later = useSafeTimeout();

  const q = questions[index];
  const last = index + 1 >= questions.length;

  const playPrompt = useCallback(() => {
    if (q.audio) playFile(clipUrl(q.audio));
  }, [q]);

  const promptTimer = useRef(null);
  useEffect(() => {
    if (!q.audio) return undefined;
    promptTimer.current = setTimeout(playPrompt, 450);
    return () => clearTimeout(promptTimer.current);
  }, [q, playPrompt]);

  const tap = (option) => {
    if (flash) return;
    clearTimeout(promptTimer.current);
    playFile(clipUrl(TAP));
    if (option.right) {
      setFlash(true);
      if (!triedWrong) onStar();
      else playPraise();
      later(() => {
        setFlash(false);
        setWrongKeys([]);
        setTriedWrong(false);
        if (last) onComplete();
        else setIndex(index + 1);
      }, 1000);
      return;
    }
    playWrong();
    setTriedWrong(true);
    setWrongKeys((prev) => (prev.includes(option.key) ? prev : [...prev, option.key]));
  };

  const dots = q.kind === 'count' ? Array.from({ length: q.target.n }) : [];

  return (
    <ActivityShell title="امتحان صغير" emoji="🎯" step={index + 1} total={questions.length} onBack={onBack}>
      <div className="brutal mb-3 bg-white p-4">
        <p className="text-center text-lg font-black leading-snug">{q.prompt}</p>

        {q.kind === 'count' ? (
          <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
            {dots.map((_, i) => (
              <span key={`d${i}`} className="text-3xl leading-none">
                {COUNT_ITEMS[q.seed % COUNT_ITEMS.length]}
              </span>
            ))}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => {
              playFile(clipUrl(TAP));
              playPrompt();
            }}
            className="brutal-btn mx-auto mt-3 flex items-center gap-2 bg-sun px-5 py-3 text-lg font-black"
          >
            <span>🔊</span>
            <span>اسمع تاني</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {q.options.map((option) => (
          <OptionCard
            key={`${q.kind}-${option.key}`}
            q={q}
            option={option}
            wrong={wrongKeys.includes(option.key)}
            disabled={flash}
            onPick={tap}
          />
        ))}
      </div>

      <Toast kind={flash ? 'good' : null} text="صح! ⭐" />
    </ActivityShell>
  );
}
