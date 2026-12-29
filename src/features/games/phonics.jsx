'use client';

/* صوت الحرف: وعي صوتي — الطفل يربط الصوت بالحرف والكلمة.
   لعبتين على نفس المحرّك:
   • «أول صوت»: يسمع الكلمة المسجّلة ويختار الحرف اللي بتبدأ بيه.
   • «فين الصوت؟»: يسمع صوت الحرف ويختار الكلمة اللي بتبدأ بيه.
   كل الأسئلة من الملفات المسجّلة الموجودة — مفيش صوت متولّد. */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { clipUrl, playFile, playPraise, playWrong } from '@/lib/audio';
import { ActivityShell, Toast } from '@/components/ui';
import { LETTERS } from '@/data/curriculum';
import { useSafeTimeout } from '@/hooks/useSafeTimeout';

const TAP = 'ui/tap';
const ROUNDS = 6;

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const POOL = LETTERS.filter((x) => x.wordAudio && x.emoji && x.audio);

/* ست كلمات مختلفة في الجولة، وكل واحدة معاها خيارين غلط من حروف تانية */
function buildRounds(mode) {
  return shuffle(POOL)
    .slice(0, ROUNDS)
    .map((target) => {
      const others = shuffle(POOL.filter((x) => x.l !== target.l)).slice(0, 2);
      return {
        target,
        audio: mode === 'letter' ? target.wordAudio : target.audio,
        options: shuffle([target, ...others]).map((item) => ({
          key: String(item.l),
          item,
          right: item.l === target.l,
        })),
      };
    });
}

const PROMPT = {
  letter: 'اسمع الكلمة واختار الحرف اللي بتبدأ بيه',
  word: 'اسمع صوت الحرف واختار الكلمة اللي بتبدأ بيه',
};

function OptionCard({ mode, option, wrong, disabled, onPick }) {
  const base =
    'relative flex min-h-[5.4rem] flex-col items-center justify-center gap-1 rounded-xl border-[3px] border-ink p-2 transition-transform active:translate-y-[3px]';
  const tone = wrong ? 'bg-white opacity-40' : 'bg-white';
  return (
    <button
      type="button"
      onClick={() => onPick(option)}
      disabled={disabled}
      data-right={option.right ? '1' : '0'}
      className={`${base} ${tone}`}
    >
      {mode === 'letter' ? (
        <span className="text-4xl font-black leading-[1.25]">{option.item.l}</span>
      ) : (
        <span className="text-4xl leading-none">{option.item.emoji}</span>
      )}
    </button>
  );
}

function PhonicsActivity({ mode, onStar, onComplete, onBack }) {
  const rounds = useMemo(() => buildRounds(mode), [mode]);
  const [index, setIndex] = useState(0);
  const [wrongKeys, setWrongKeys] = useState([]);
  const [triedWrong, setTriedWrong] = useState(false);
  const [flash, setFlash] = useState(false);
  const later = useSafeTimeout();

  const round = rounds[index];
  const last = index + 1 >= rounds.length;

  const playPrompt = useCallback(() => {
    if (round.audio) playFile(clipUrl(round.audio));
  }, [round]);

  const promptTimer = useRef(null);
  useEffect(() => {
    promptTimer.current = setTimeout(playPrompt, 420);
    return () => clearTimeout(promptTimer.current);
  }, [round, playPrompt]);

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

  return (
    <ActivityShell
      title={mode === 'letter' ? 'أول صوت' : 'صوت الحرف'}
      emoji={mode === 'letter' ? '🗣️' : '👂'}
      step={index + 1}
      total={rounds.length}
      onBack={onBack}
    >
      <div className="brutal mb-3 bg-white p-4">
        <p className="text-center text-lg font-black leading-snug">{PROMPT[mode]}</p>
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
        {mode === 'word' ? (
          <p className="mt-2 text-center text-[0.7rem] font-bold text-ink/45">
            الكلمة الصح بتبدأ بالصوت اللي سمعته
          </p>
        ) : (
          <p className="mt-2 text-center text-[0.7rem] font-bold text-ink/45">
            كل كلمة بتبدأ بحرف واحد بس
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {round.options.map((option) => (
          <OptionCard
            key={`${mode}-${option.key}`}
            mode={mode}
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

export function FirstSoundActivity(props) {
  return <PhonicsActivity mode="letter" {...props} />;
}

export function SoundHuntActivity(props) {
  return <PhonicsActivity mode="word" {...props} />;
}
