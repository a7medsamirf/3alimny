'use client';

/* قسم الحيوانات: كارت لكل حيوان + لعبتين (البرية والمزرعة، الأم وصغيرها).
   صوت اسم الحيوان دايمًا موجود؛ زرار «صوت الحيوان» بيظهر بس لو فيه ملف مسجّل بترخيص واضح. */

import { useEffect, useMemo, useState } from 'react';
import { ANIMALS, BABY_PAIRS } from '@/data/curriculum';
import { clipUrl, playAfterCurrent, playFile, playWrong, useClip } from '@/lib/audio';
import { ActivityShell, BackButton, ScreenShell, Toast } from '@/components/ui';
import { useSafeTimeout } from '@/hooks/useSafeTimeout';

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickOne(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/* حمار مرسوم SVG — الإيموجي بتاعه مش موجود في الخطوط المتضمّنة فبيطلع مربع فاضي */
export function DonkeyArt({ size = 64 }) {
  const ink = '#14224A';
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <g fill="#B9AFA4" stroke={ink} strokeWidth="3.5" strokeLinejoin="round">
        <path d="M30 46 q-9 6 -6 16 l5 -2 q-2 -8 4 -11 z" />
        <ellipse cx="46" cy="56" rx="26" ry="16" />
        <rect x="28" y="68" width="7" height="20" rx="3" />
        <rect x="40" y="68" width="7" height="20" rx="3" />
        <rect x="54" y="68" width="7" height="20" rx="3" />
        <rect x="64" y="68" width="7" height="20" rx="3" />
        <path d="M64 50 L72 30 L86 28 L88 38 L76 52 z" />
        <ellipse cx="84" cy="30" rx="10" ry="8" />
        <path d="M76 20 L72 4 L80 6 L82 20 z" />
        <path d="M88 20 L92 5 L98 9 L94 22 z" />
      </g>
      <circle cx="86" cy="29" r="2.4" fill={ink} />
      <circle cx="76" cy="33" r="1.8" fill={ink} />
    </svg>
  );
}

const ar = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);

export function AnimalsScreen({ animals = ANIMALS, onPick, onBack }) {
  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="section-title">الحيوانات</h2>
          <p className="section-sub">{`${ar(animals.length)} حيوان بالاسم والصوت`}</p>
        </div>
        <BackButton onClick={onBack} />
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        {animals.map((animal) => (
          <button key={animal.slug} type="button" onClick={() => onPick(animal)} className="tile min-h-[6.4rem] bg-white">
            <span className="tile-art py-1 text-[2.6rem]">
              {animal.slug === 'donkey' ? <DonkeyArt size={52} /> : animal.emoji}
            </span>
            <span className="tile-band py-1.5">
              <span className="block text-sm font-black">{animal.name}</span>
            </span>
          </button>
        ))}
      </div>
    </ScreenShell>
  );
}

export function AnimalCardScreen({ animals = ANIMALS, index = 0, onStep, onPlay, onBack }) {
  const animal = animals[index] || animals[0];
  const clip = useClip(animal.audio);

  useEffect(() => {
    const timer = setTimeout(() => clip.play(), 320);
    return () => clearTimeout(timer);
  }, [animal.slug]);

  return (
    <ScreenShell>
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-2xl font-black leading-snug sm:text-3xl">{animal.name}</h2>
        <BackButton onClick={onBack} />
      </div>

      <button type="button" onClick={clip.play} className="brutal mb-3 flex w-full flex-col items-center bg-sun py-5">
        <span className="flex h-[5.5rem] items-center justify-center leading-none">
          {animal.slug === 'donkey' ? <DonkeyArt size={92} /> : <span className="text-[5.5rem]">{animal.emoji}</span>}
        </span>
        <span className="mt-2 text-2xl font-black">{animal.name}</span>
        <span className="mt-1 rounded-full border-[3px] border-ink bg-white px-3 py-1 text-xs font-black">🔉 دوس تسمع</span>
      </button>

      {animal.sound ? (
        <button
          type="button"
          onClick={() => playFile(clipUrl(animal.sound))}
          className="brutal-btn mb-4 w-full bg-leaf py-3.5 text-base font-black text-white"
        >
          🎧 صوت {animal.name}
        </button>
      ) : (
        <p className="mb-4 rounded-2xl border-[3px] border-ink/30 bg-white px-3 py-2.5 text-center text-xs font-bold text-ink/50">
          صوت {animal.name} لسه مش مسجّل عندنا
        </p>
      )}

      <div className="mb-4 flex items-center justify-between gap-2">
        <button type="button" disabled={index <= 0} onClick={() => onStep(index - 1)} className="brutal-btn-sm bg-white px-4 py-2 text-lg font-black disabled:opacity-30">
          → اللي قبله
        </button>
        <span className="pill flex items-center gap-1 bg-white" dir="ltr">
          <span>{ar(index + 1)}</span>
          <span>/</span>
          <span>{ar(animals.length)}</span>
        </span>
        <button type="button" disabled={index >= animals.length - 1} onClick={() => onStep(index + 1)} className="brutal-btn-sm bg-white px-4 py-2 text-lg font-black disabled:opacity-30">
          اللي بعده ←
        </button>
      </div>

      <p className="mb-3 text-base font-black text-ink/55">العب بالحيوان ده</p>
      <div className="grid grid-cols-2 gap-3">
        <button type="button" onClick={() => onPlay('animalsound')} className="brutal-btn bg-white px-3 py-3 text-center">
          <span className="mb-1 block text-2xl">👂</span>
          <span className="mt-1 block text-[0.95rem] font-black leading-tight">اسمع الصوت واختار</span>
        </button>
        <button type="button" onClick={() => onPlay('wildfarm')} className="brutal-btn bg-white px-3 py-3 text-center">
          <span className="mb-1 block text-2xl">🌍</span>
          <span className="mt-1 block text-[0.95rem] font-black leading-tight">البرية والمزرعة</span>
        </button>
        <button type="button" onClick={() => onPlay('babymatch')} className="brutal-btn bg-white px-3 py-3 text-center">
          <span className="mb-1 block text-2xl">🐣</span>
          <span className="mt-1 block text-[0.95rem] font-black leading-tight">الأم وصغيرها</span>
        </button>
      </div>
    </ScreenShell>
  );
}

/* ------------------------------------------------ البرية والمزرعة */

function makeSort() {
  const animal = pickOne(ANIMALS);
  return { animal };
}

export function WildFarmActivity({ onStar, onComplete, onBack }) {
  const TOTAL = 5;
  const [round, setRound] = useState(0);
  const [data, setData] = useState(makeSort);
  const [wrong, setWrong] = useState(null);
  const [flash, setFlash] = useState(false);
  const later = useSafeTimeout();

  const answer = (where) => {
    if (flash) return;
    if (where === data.animal.home) {
      setFlash(true);
      onStar();
      playAfterCurrent(clipUrl(data.animal.audio));
      later(() => {
        setFlash(false);
        if (round + 1 >= TOTAL) onComplete();
        else {
          setRound(round + 1);
          setData(makeSort());
        }
      }, 1100);
    } else {
      playWrong();
      setWrong(where);
      later(() => setWrong(null), 500);
    }
  };

  return (
    <ActivityShell title="البرية والمزرعة" emoji="🌍" step={round + 1} total={TOTAL} onBack={onBack}>
      <p className="mb-3 text-center text-base font-black text-ink/65">الحيوان ده منين؟</p>
      <div className="brutal mb-4 flex flex-col items-center bg-white py-4">
        <span className="flex h-[4.5rem] items-center justify-center text-[4.5rem] leading-none">
          {data.animal.slug === 'donkey' ? <DonkeyArt size={76} /> : data.animal.emoji}
        </span>
        <span className="mt-1 text-xl font-black">{data.animal.name}</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => answer('farm')}
          className={`brutal-btn py-4 text-center ${flash && data.animal.home === 'farm' ? 'bg-leaf text-white' : wrong === 'farm' ? 'bg-bubble text-white' : 'bg-white'}`}
        >
          <span className="block text-3xl">🏡</span>
          <span className="mt-1 block text-lg font-black">مزرعة</span>
        </button>
        <button
          type="button"
          onClick={() => answer('wild')}
          className={`brutal-btn py-4 text-center ${flash && data.animal.home === 'wild' ? 'bg-leaf text-white' : wrong === 'wild' ? 'bg-bubble text-white' : 'bg-white'}`}
        >
          <span className="block text-3xl">🌴</span>
          <span className="mt-1 block text-lg font-black">برية</span>
        </button>
      </div>
      <Toast kind={flash ? 'good' : null} text="صح! ⭐" />
    </ActivityShell>
  );
}

/* --------------------------------------------------- الأم وصغيرها */

function makeBoard() {
  const pairs = shuffle(BABY_PAIRS).slice(0, 4);
  const cards = pairs.flatMap((pair, i) => [
    { key: `m-${i}`, pair, face: 'mother' },
    { key: `b-${i}`, pair, face: 'baby' },
  ]);
  return { pairs, cards: shuffle(cards) };
}

export function BabyMatchActivity({ onStar, onComplete, onBack }) {
  const [board, setBoard] = useState(makeBoard);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [lock, setLock] = useState(false);
  const [flash, setFlash] = useState(false);
  const later = useSafeTimeout();

  const done = matched.length / 2;

  const tap = (card) => {
    if (lock || flipped.includes(card.key) || matched.includes(card.key)) return;
    const next = [...flipped, card.key];
    setFlipped(next);
    if (next.length < 2) return;
    const a = board.cards.find((c) => c.key === next[0]);
    const b = board.cards.find((c) => c.key === next[1]);
    const pairOk = a && b && a.pair === b.pair && a.face !== b.face;
    if (pairOk) {
      const nextMatched = [...matched, a.key, b.key];
      setMatched(nextMatched);
      setFlipped([]);
      setFlash(true);
      onStar();
      later(() => setFlash(false), 700);
      if (nextMatched.length === board.cards.length) later(() => onComplete(), 900);
    } else {
      setLock(true);
      later(() => {
        setFlipped([]);
        setLock(false);
      }, 850);
    }
  };

  return (
    <ActivityShell title="الأم وصغيرها" emoji="🐣" onBack={onBack}>
      <p className="mb-2 text-base font-black text-ink/70">وصّل كل أم بصغيرها 👇</p>
      <p className="mb-3 text-sm font-black text-ink/50">{`لقيت ${ar(done)} من ${ar(4)}`}</p>
      <div className="grid grid-cols-4 gap-2.5">
        {board.cards.map((card) => {
          const open = flipped.includes(card.key) || matched.includes(card.key);
          const isDone = matched.includes(card.key);
          const isMother = card.face === 'mother';
          return (
            <button
              key={card.key}
              type="button"
              onClick={() => tap(card)}
              className={`flex aspect-[3/4] flex-col items-center justify-center rounded-xl border-[3px] border-ink px-1 shadow-hardsm transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
                isDone ? 'bg-leaf text-white' : open ? 'bg-white' : 'bg-grape'
              }`}
            >
              {open ? (
                <>
                  <span className="text-2xl leading-none">{isMother ? card.pair.emoji : card.pair.babyEmoji}</span>
                  <span className="mt-1 text-[0.62rem] font-black leading-tight">{isMother ? card.pair.mother : card.pair.baby}</span>
                </>
              ) : (
                <span className="text-2xl">❓</span>
              )}
            </button>
          );
        })}
      </div>
      <Toast kind={flash ? 'good' : null} text="مطابقة صح! ⭐" />
    </ActivityShell>
  );
}


/* ------------------------------------------------ اسمع الصوت واختار */

const SOUND_ANIMALS = ANIMALS.filter((a) => a.sound);

function makeListen() {
  const target = pickOne(SOUND_ANIMALS);
  const others = shuffle(SOUND_ANIMALS.filter((a) => a.slug !== target.slug)).slice(0, 2);
  return { target, options: shuffle([target, ...others]) };
}

export function AnimalSoundActivity({ onStar, onComplete, onBack }) {
  const TOTAL = 4;
  const [round, setRound] = useState(0);
  const [data, setData] = useState(makeListen);
  const [wrong, setWrong] = useState(null);
  const [flash, setFlash] = useState(false);
  const later = useSafeTimeout();

  const playSound = () => playFile(clipUrl(data.target.sound));

  useEffect(() => {
    const timer = setTimeout(playSound, 420);
    return () => clearTimeout(timer);
  }, [data.target.slug]);

  const tap = (animal) => {
    if (flash) return;
    if (animal.slug === data.target.slug) {
      setFlash(true);
      onStar();
      playAfterCurrent(clipUrl(animal.audio));
      later(() => {
        setFlash(false);
        if (round + 1 >= TOTAL) onComplete();
        else {
          setRound(round + 1);
          setData(makeListen());
        }
      }, 1200);
    } else {
      playWrong();
      setWrong(animal.slug);
      later(() => setWrong(null), 500);
    }
  };

  return (
    <ActivityShell title="اسمع الصوت واختار" emoji="👂" step={round + 1} total={TOTAL} onBack={onBack}>
      <button type="button" onClick={playSound} className="brutal-btn mb-4 w-full bg-sun py-4 text-center">
        <span className="block text-3xl">🔊</span>
        <span className="mt-1 block text-base font-black">دوس تسمع الصوت</span>
      </button>
      <p className="mb-3 text-center text-base font-black text-ink/65">مين الحيوان اللي بيعمل الصوت ده؟</p>
      <div className="grid grid-cols-3 gap-2.5">
        {data.options.map((animal) => (
          <button
            key={animal.slug}
            type="button"
            onClick={() => tap(animal)}
            className={`brutal-btn flex flex-col items-center py-3 ${
              wrong === animal.slug ? 'bg-bubble text-white' : flash && animal.slug === data.target.slug ? 'bg-leaf text-white' : 'bg-white'
            }`}
          >
            <span className="flex h-12 items-center justify-center text-4xl leading-none">
              {animal.slug === 'donkey' ? <DonkeyArt size={44} /> : animal.emoji}
            </span>
            <span className="mt-1 text-[0.8rem] font-black leading-tight">{animal.name}</span>
          </button>
        ))}
      </div>
      <Toast kind={flash ? 'good' : null} text="صح! ⭐" />
    </ActivityShell>
  );
}
