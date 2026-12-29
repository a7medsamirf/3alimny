'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  COUNT_EMOJIS,
  LETTERS,
  MADD,
  NUMBERS,
  ODD_SETS,
  PALETTE,
  arabicNumber,
  levelItems,
  letterPool,
  numberPool,
  pickOne,
  shuffle,
  stripDiacritics,
} from '@/data/curriculum';
import { ActivityShell, SpeakerButton, Toast } from '@/components/ui';
import { clipUrl, playAfterCurrent, playFile, playWrong } from '@/lib/audio';
import { useSafeTimeout } from '@/hooks/useSafeTimeout';

function chunk(list, size) {
  const out = [];
  for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
  return out;
}

/* ------------------------------------------------------- 1) تتبع الحرف */

const PENS = [
  { key: 'sm', label: 'صغير', width: 0.045, dot: 5 },
  { key: 'md', label: 'وسط', width: 0.075, dot: 11 },
  { key: 'lg', label: 'كبير', width: 0.105, dot: 18 },
];

const INKS = ['#3E6FC4', '#FF6B6B', '#17A97C', '#FF9E3D', '#B4A4EE', '#14224A'];

export function TraceBoard({ letter, onDone, resetKey }) {
  const wrapRef = useRef(null);
  const baseRef = useRef(null);
  const drawRef = useRef(null);
  const topRef = useRef(null);
  const maskRef = useRef(null);
  const statsRef = useRef({ target: 0, done: false, drawing: false, last: null, px: 0, dpr: 1 });
  const [pct, setPct] = useState(0);
  const [size, setSize] = useState(320);
  const [pen, setPen] = useState('sm');
  const [ink, setInk] = useState(INKS[0]);
  const guideRef = useRef(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;
    const measure = () => setSize(Math.max(220, Math.min(el.clientWidth, 330)));
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useEffect(() => {
    const base = baseRef.current;
    const draw = drawRef.current;
    if (!base || !draw) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const px = Math.round(size * dpr);
    [base, draw, topRef.current].filter(Boolean).forEach((c) => {
      c.width = px;
      c.height = px;
      c.style.width = `${size}px`;
      c.style.height = `${size}px`;
    });

    const bctx = base.getContext('2d');
    bctx.setTransform(1, 0, 0, 1, 0, 0);
    bctx.fillStyle = '#ffffff';
    bctx.fillRect(0, 0, px, px);
    bctx.save();
    bctx.scale(dpr, dpr);
    const glyph = Math.round(size * (letter.latin ? 0.66 : 0.6));
    const glyphFont = letter.latin
      ? `900 ${glyph}px "Arial Black", "Segoe UI", Arial, sans-serif`
      : `900 ${glyph}px "AppGlyph", "Noto Naskh Arabic", Tahoma, sans-serif`;
    bctx.font = glyphFont;
    bctx.textAlign = 'center';
    bctx.textBaseline = 'middle';
    const gy = size / 2 + size * 0.04;
    /* الحرف الدليلي لازم يبان عشان الطفل يرسم فوقه: رمادي دافي واضح مش بيج فاتح */
    bctx.fillStyle = '#b9ae95';
    bctx.fillText(letter.l, size / 2, gy);
    guideRef.current = { font: glyphFont, x: size / 2, y: gy };
    bctx.lineWidth = Math.max(4, size * 0.018);
    bctx.strokeStyle = '#5d5340';
    bctx.lineJoin = 'round';
    bctx.setLineDash([]);
    bctx.strokeText(letter.l, size / 2, gy);
    bctx.restore();

    const data = bctx.getImageData(0, 0, px, px).data;
    const mask = new Uint8Array(px * px);
    let target = 0;
    for (let i = 0; i < mask.length; i += 1) {
      const r = data[i * 4];
      const g = data[i * 4 + 1];
      const b = data[i * 4 + 2];
      if (r < 246 || g < 246 || b < 246) {
        mask[i] = 1;
        target += 1;
      }
    }
    maskRef.current = mask;
    statsRef.current = { target, done: false, drawing: false, last: null, px, dpr };

    const dctx = draw.getContext('2d');
    dctx.setTransform(1, 0, 0, 1, 0, 0);
    dctx.clearRect(0, 0, px, px);
    if (topRef.current) {
      const tctx = topRef.current.getContext('2d');
      tctx.setTransform(1, 0, 0, 1, 0, 0);
      tctx.clearRect(0, 0, px, px);
    }
    setPct(0);
  }, [letter.l, letter.latin, size, resetKey]);

  const measureCoverage = useCallback(() => {
    const s = statsRef.current;
    const draw = drawRef.current;
    if (!draw || !s.target) return;
    const data = draw.getContext('2d').getImageData(0, 0, s.px, s.px).data;
    const mask = maskRef.current;
    let covered = 0;
    for (let i = 0; i < mask.length; i += 1) {
      if (mask[i] && data[i * 4 + 3] > 80) covered += 1;
    }
    const value = Math.min(100, Math.round((covered / s.target) * 100));
    setPct(value);
    if (value >= 60 && !s.done) {
      s.done = true;
      onDone();
    }
  }, [onDone]);

  const point = (e) => {
    const rect = drawRef.current.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const stroke = (from, to) => {
    const draw = drawRef.current;
    const s = statsRef.current;
    const ctx = draw.getContext('2d');
    const penDef = PENS.find((p) => p.key === pen) || PENS[0];
    const width = Math.max(5, size * penDef.width);
    ctx.setTransform(s.dpr, 0, 0, s.dpr, 0, 0);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = ink;
    ctx.fillStyle = ink;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(to.x, to.y, width / 2, 0, Math.PI * 2);
    ctx.fill();

    /* الحرف يفضل باين فوق القلم مهما كان حجمه — على طبقة لوحدها عشان مايتجمعش */
    const g = guideRef.current;
    const top = topRef.current;
    if (g && top) {
      const tctx = top.getContext('2d');
      tctx.setTransform(s.dpr, 0, 0, s.dpr, 0, 0);
      tctx.clearRect(0, 0, size, size);
      tctx.globalAlpha = 0.3;
      tctx.font = g.font;
      tctx.textAlign = 'center';
      tctx.textBaseline = 'middle';
      tctx.fillStyle = '#14224A';
      tctx.fillText(letter.l, g.x, g.y);
      tctx.globalAlpha = 1;
    }
  };

  const onDown = (e) => {
    const s = statsRef.current;
    if (s.done) return;
    e.preventDefault();
    if (drawRef.current.setPointerCapture) {
      try {
        drawRef.current.setPointerCapture(e.pointerId);
      } catch (err) {
        /* ignore */
      }
    }
    s.drawing = true;
    s.last = point(e);
    stroke(s.last, s.last);
  };

  const onMove = (e) => {
    const s = statsRef.current;
    if (!s.drawing || s.done) return;
    e.preventDefault();
    const p = point(e);
    stroke(s.last, p);
    s.last = p;
  };

  const onUp = () => {
    const s = statsRef.current;
    if (!s.drawing) return;
    s.drawing = false;
    measureCoverage();
  };

  const clear = () => {
    const s = statsRef.current;
    const draw = drawRef.current;
    if (!draw) return;
    draw.getContext('2d').clearRect(0, 0, s.px, s.px);
    if (topRef.current) topRef.current.getContext('2d').clearRect(0, 0, s.px, s.px);
    s.done = false;
    setPct(0);
  };

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-2 rounded-xl border-[3px] border-ink bg-white p-1.5 shadow-hardsm">
        <div className="flex items-center gap-1">
          {PENS.map((p) => (
            <button
              key={p.key}
              type="button"
              onClick={() => setPen(p.key)}
              aria-label={`قلم ${p.label}`}
              title={`قلم ${p.label}`}
              className={`flex h-9 w-9 items-center justify-center rounded-full border-[3px] ${
                pen === p.key ? 'border-ink bg-sun' : 'border-ink/20 bg-white'
              }`}
            >
              <span className="rounded-full bg-ink" style={{ width: p.dot, height: p.dot }} />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1">
          {INKS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setInk(c)}
              aria-label={`لون ${c}`}
              className={`h-7 w-7 rounded-full border-[3px] ${
                ink === c ? 'border-ink ring-2 ring-sun' : 'border-ink/25'
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>
      <div ref={wrapRef} className="brutal relative overflow-hidden bg-white p-0">
        <canvas ref={baseRef} className="block" />
        <canvas
          ref={drawRef}
          className="absolute left-0 top-0 block"
          style={{ touchAction: 'none' }}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onPointerLeave={onUp}
        />
        <canvas ref={topRef} className="pointer-events-none absolute left-0 top-0 block" />
      </div>
      <div className="mt-3 flex items-center gap-2">
        <div className="h-4 flex-1 border-[3px] border-ink bg-white">
          <div className="h-full bg-leaf" style={{ width: `${pct}%` }} />
        </div>
        <span className="text-sm font-black text-ink/60" dir="ltr">
          {pct}%
        </span>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <SpeakerButton name={letter.audio} label="اسمع الحرف" size="sm" />
        <button
          type="button"
          onClick={clear}
          className="brutal-btn-sm bg-white px-4 py-2 text-base font-black"
        >
          ↺ امسح
        </button>
      </div>
    </div>
  );
}

export function TraceActivity({ level, onStar, onComplete, onBack }) {
  const items = useMemo(() => levelItems(level), [level]);
  const [index, setIndex] = useState(0);
  const [flash, setFlash] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const later = useSafeTimeout();
  const letter = items[index];

  const handleDone = useCallback(() => {
    onStar();
    setFlash(true);
    later(() => {
      setFlash(false);
      if (index + 1 >= items.length) {
        onComplete();
      } else {
        setIndex(index + 1);
        setResetKey((k) => k + 1);
      }
    }, 1000);
  }, [index, items.length, onStar, onComplete, later]);

  return (
    <ActivityShell
      title={`تتبّع حرف ${letter.latin ? letter.upper : letter.name}`}
      emoji="✍️"
      step={index + 1}
      total={items.length}
      onBack={onBack}
    >
      <p className="mb-3 text-lg font-black text-ink/70">ارسم الحرف بصباعك على الشاشة 👇</p>
      <TraceBoard letter={letter} onDone={handleDone} resetKey={resetKey} />
      <Toast kind={flash ? 'good' : null} text="برافو! ⭐" />
    </ActivityShell>
  );
}

/* --------------------------------------------- 2) وصّل الحرف بالصورة */

export function MatchActivity({ level, onStar, onComplete, onBack }) {
  const items = useMemo(() => levelItems(level), [level]);
  const boards = useMemo(() => chunk(items, 3), [items]);
  const [boardIndex, setBoardIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [matched, setMatched] = useState([]);
  const [wrongKey, setWrongKey] = useState(null);
  const [flash, setFlash] = useState(false);
  const later = useSafeTimeout();

  const current = boards[boardIndex] || [];
  const pictures = useMemo(() => shuffle(current), [current]);

  const tapLetter = (letter) => {
    setPicked(letter.id);
  };

  const tapPicture = (letter) => {
    if (!picked) return;
    if (picked === letter.id) {
      const next = [...matched, letter.id];
      setMatched(next);
      setPicked(null);
      setFlash(true);
      onStar();
      later(() => setFlash(false), 700);
      if (next.length === current.length) {
        later(() => {
          if (boardIndex + 1 >= boards.length) {
            onComplete();
          } else {
            setBoardIndex(boardIndex + 1);
            setMatched([]);
          }
        }, 900);
      }
    } else {
      playWrong();
      setWrongKey(letter.id);
      later(() => setWrongKey(null), 450);
    }
  };

  return (
    <ActivityShell
      title="وصّل الحرف بالصورة"
      emoji="🧩"
      step={boardIndex + 1}
      total={boards.length}
      onBack={onBack}
    >
      <p className="mb-3 text-lg font-black text-ink/70">دوس على الحرف وبعدين على صورته 👇</p>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-4">
          {current.map((letter) => {
            const done = matched.includes(letter.id);
            return (
              <button
                key={letter.id}
                type="button"
                onClick={() => !done && tapLetter(letter)}
                className={`brutal-btn flex h-24 items-center justify-center text-5xl font-black ${
                  done ? 'bg-leaf opacity-60' : picked === letter.id ? 'bg-sun' : 'bg-white'
                }`}
              >
                {letter.l}
              </button>
            );
          })}
        </div>
        <div className="flex flex-col gap-4">
          {pictures.map((letter) => {
            const done = matched.includes(letter.id);
            return (
              <button
                key={letter.id}
                type="button"
                onClick={() => !done && tapPicture(letter)}
                className={`brutal-btn flex h-24 items-center justify-center text-5xl ${
                  done ? 'bg-leaf opacity-60' : 'bg-white'
                } ${wrongKey === letter.id ? 'animate-shake' : ''}`}
              >
                {letter.emoji}
              </button>
            );
          })}
        </div>
      </div>

      <Toast kind={flash ? 'good' : null} text="برافو! ⭐" />
    </ActivityShell>
  );
}

/* ------------------------------------------------------- 3) الذاكرة */

export function MemoryActivity({ level, onStar, onComplete, onBack }) {
  const items = useMemo(() => levelItems(level), [level]);
  const boards = useMemo(() => chunk(items, 3), [items]);
  const [boardIndex, setBoardIndex] = useState(0);
  const [matched, setMatched] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [lock, setLock] = useState(false);
  const [flash, setFlash] = useState(false);
  const later = useSafeTimeout();

  const current = boards[boardIndex] || [];
  const cards = useMemo(
    () =>
      shuffle(
        current.flatMap((letter) => [
          { key: `l-${letter.id}`, letter, face: 'letter' },
          { key: `w-${letter.id}`, letter, face: 'word' },
        ])
      ),
    [current]
  );

  useEffect(() => {
    setFlipped([]);
    setMatched([]);
    setLock(false);
  }, [boardIndex]);

  const tap = (card) => {
    if (lock || flipped.includes(card.key) || matched.includes(card.key)) return;
    const next = [...flipped, card.key];
    setFlipped(next);
    if (next.length < 2) return;
    const first = cards.find((c) => c.key === next[0]);
    const second = cards.find((c) => c.key === next[1]);
    if (first && second && first.letter.id === second.letter.id) {
      const done = [...matched, first.key, second.key];
      setMatched(done);
      setFlipped([]);
      setFlash(true);
      onStar();
      later(() => setFlash(false), 700);
      if (done.length === cards.length) {
        later(() => {
          if (boardIndex + 1 >= boards.length) {
            onComplete();
          } else {
            setBoardIndex(boardIndex + 1);
          }
        }, 900);
      }
    } else {
      setLock(true);
      later(() => {
        setFlipped([]);
        setLock(false);
      }, 850);
    }
  };

  return (
    <ActivityShell
      title="الذاكرة"
      emoji="🃏"
      step={boardIndex + 1}
      total={boards.length}
      onBack={onBack}
    >
      <p className="mb-3 text-lg font-black text-ink/70">اقلّب الكروت ولاقي الحرف وصورته 👇</p>

      <div className="grid grid-cols-3 gap-3">
        {cards.map((card) => {
          const open = flipped.includes(card.key) || matched.includes(card.key);
          const done = matched.includes(card.key);
          return (
            <button
              key={card.key}
              type="button"
              onClick={() => tap(card)}
              className={`brutal-btn flex aspect-[3/4] items-center justify-center ${
                done ? 'bg-leaf' : open ? 'bg-sun' : 'bg-grape'
              }`}
            >
              {open ? (
                <span className={card.face === 'letter' ? 'text-5xl font-black' : 'text-5xl'}>
                  {card.face === 'letter' ? card.letter.l : card.letter.emoji}
                </span>
              ) : (
                <span className="text-4xl">❓</span>
              )}
            </button>
          );
        })}
      </div>

      <Toast kind={flash ? 'good' : null} text="برافو! ⭐" />
    </ActivityShell>
  );
}

/* -------------------------------------------------------- 4) المختلف */

function buildOdd() {
  const sets = shuffle(ODD_SETS);
  const group = shuffle(sets[0]).slice(0, 3);
  const oddEmoji = pickOne(sets[1]);
  const items = shuffle([
    ...group.map((emoji, i) => ({ key: `g${i}`, emoji, odd: false })),
    { key: 'odd', emoji: oddEmoji, odd: true },
  ]);
  return { items, answer: 'odd' };
}

export function OddActivity({ level, onStar, onComplete, onBack }) {
  const TOTAL = 6;
  const [round, setRound] = useState(1);
  const [question, setQuestion] = useState(buildOdd);
  const [wrongKey, setWrongKey] = useState(null);
  const [flash, setFlash] = useState(false);
  const later = useSafeTimeout();

  const tap = (item) => {
    if (flash) return;
    if (item.odd) {
      setFlash(true);
      onStar();
      later(() => {
        setFlash(false);
        if (round >= TOTAL) {
          onComplete();
        } else {
          setRound(round + 1);
          setQuestion(buildOdd());
        }
      }, 900);
    } else {
      playWrong();
      setWrongKey(item.key);
      later(() => setWrongKey(null), 450);
    }
  };

  return (
    <ActivityShell title="المختلف" emoji="🔍" step={round} total={TOTAL} onBack={onBack}>
      <p className="mb-3 text-lg font-black text-ink/70">دوس على الحاجة اللي مش زي الباقي 👇</p>

      <div className="grid grid-cols-2 gap-4">
        {question.items.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => tap(item)}
            className={`brutal-btn flex aspect-square items-center justify-center bg-white text-6xl ${
              wrongKey === item.key ? 'animate-shake bg-bubble' : ''
            } ${flash && item.odd ? 'bg-leaf' : ''}`}
          >
            {item.emoji}
          </button>
        ))}
      </div>

      <Toast kind={flash ? 'good' : null} text="برافو! ⭐" />
    </ActivityShell>
  );
}

/* -------------------------------------------------- 5) رتّب الكلمة */

export function WordOrderActivity({ level, onStar, onComplete, onBack }) {
  const isEn = level && level.kind === 'enLetters';
  const items = useMemo(() => levelItems(level), [level]);
  const [index, setIndex] = useState(0);
  const [filled, setFilled] = useState([]);
  const [tiles, setTiles] = useState([]);
  const [wrongId, setWrongId] = useState(null);
  const [flash, setFlash] = useState(false);
  const later = useSafeTimeout();
  const letter = items[index];
  const target = useMemo(
    () => (isEn ? letter.word.replace(/\s+/g, '').toUpperCase().split('') : stripDiacritics(letter.word).split('')),
    [isEn, letter.word]
  );

  useEffect(() => {
    setFilled([]);
    setWrongId(null);
    setTiles(shuffle(target.map((ch, i) => ({ ch, id: `${i}-${ch}` }))));
  }, [target]);

  const tap = (tile) => {
    if (flash) return;
    if (tile.ch === target[filled.length]) {
      const nextFilled = [...filled, tile.ch];
      setFilled(nextFilled);
      setTiles((list) => list.filter((t) => t.id !== tile.id));
      if (nextFilled.length === target.length) {
        setFlash(true);
        onStar();
        later(() => {
          setFlash(false);
          if (index + 1 >= items.length) {
            onComplete();
          } else {
            setIndex(index + 1);
          }
        }, 1000);
      }
    } else {
      playWrong();
      setWrongId(tile.id);
      later(() => setWrongId(null), 450);
    }
  };

  return (
    <ActivityShell
      title={`رتّب كلمة ${letter.word}`}
      emoji="🔤"
      step={index + 1}
      total={items.length}
      onBack={onBack}
    >
      <div className="brutal mb-4 flex items-center justify-center gap-4 bg-white p-4">
        <span className="text-6xl leading-none">{letter.emoji}</span>
        <span className="text-3xl font-black">{letter.word}</span>
      </div>

      <div className={`mb-5 flex flex-wrap justify-center gap-2 ${isEn ? 'flex-row' : 'flex-row-reverse'}`} dir="ltr">
        {target.map((ch, i) => (
          <span
            key={`slot-${i}`}
            className={`flex h-16 w-14 items-center justify-center border-[3px] border-ink text-3xl font-black ${
              filled[i] ? 'bg-leaf' : 'bg-white'
            }`}
          >
            {filled[i] || ''}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        {tiles.map((tile) => (
          <button
            key={tile.id}
            type="button"
            onClick={() => tap(tile)}
            className={`brutal-btn-sm flex h-16 w-14 items-center justify-center bg-sun text-3xl font-black ${
              wrongId === tile.id ? 'animate-shake bg-bubble' : ''
            }`}
          >
            {tile.ch}
          </button>
        ))}
      </div>

      <Toast kind={flash ? 'good' : null} text="برافو! ⭐" />
    </ActivityShell>
  );
}

/* --------------------------------------------------- 6) اسمع واختار */

function buildListen(families) {
  const target = pickOne(families);
  const distractors = families.filter((f) => f.letter !== target.letter);
  const outsiders = LETTERS.filter((x) => !families.some((f) => f.letter === x.l));
  const extra = pickOne(outsiders);
  const choices = shuffle([
    { key: target.letter, label: target.letter },
    ...distractors.map((f) => ({ key: f.letter, label: f.letter })),
    { key: extra.l, label: extra.l },
  ]);
  return { target, choices };
}

export function ListenActivity({ level, onStar, onComplete, onBack }) {
  const TOTAL = 6;
  const families = useMemo(() => level.madd.map((id) => MADD[id - 1]), [level]);
  const [round, setRound] = useState(1);
  const [question, setQuestion] = useState(() => buildListen(families));
  const [wrongKeys, setWrongKeys] = useState([]);
  const [flash, setFlash] = useState(false);
  const later = useSafeTimeout();

  const playClip = useCallback(() => {
    playFile(clipUrl(question.target.audio));
  }, [question]);

  useEffect(() => {
    const t = setTimeout(playClip, 400);
    return () => clearTimeout(t);
  }, [playClip]);

  const tap = (choice) => {
    if (flash) return;
    if (choice.key === question.target.letter) {
      setFlash(true);
      onStar();
      later(() => {
        setFlash(false);
        setWrongKeys([]);
        if (round >= TOTAL) {
          onComplete();
        } else {
          setRound(round + 1);
          setQuestion(buildListen(families));
        }
      }, 950);
    } else {
      playWrong();
      setWrongKeys((prev) => (prev.includes(choice.key) ? prev : [...prev, choice.key]));
    }
  };

  return (
    <ActivityShell title="اسمع واختار" emoji="👂" step={round} total={TOTAL} onBack={onBack}>
      <div className="brutal mb-5 flex flex-col items-center gap-3 bg-white p-5">
        <p className="text-xl font-black">اسمع واختار الحرف</p>
        <button
          type="button"
          onClick={playClip}
          className="brutal-btn flex items-center gap-2 bg-sun px-6 py-4 text-2xl font-black"
        >
          <span>🔊</span>
          <span>اسمع تاني</span>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {question.choices.map((choice) => {
          const wrong = wrongKeys.includes(choice.key);
          const right = flash && choice.key === question.target.letter;
          return (
            <button
              key={choice.key}
              type="button"
              onClick={() => tap(choice)}
              className={`brutal-btn flex min-h-[92px] items-center justify-center text-4xl font-black ${
                right ? 'bg-leaf' : wrong ? 'bg-bubble opacity-60' : 'bg-white'
              } ${wrong ? 'animate-shake' : ''}`}
            >
              {choice.label}
            </button>
          );
        })}
      </div>

      <Toast kind={flash ? 'good' : null} text="برافو! ⭐" />
    </ActivityShell>
  );
}

/* -------------------------------------------------------------- 7) لوّن */

export function ColorActivity({ level, onStar, onComplete, onBack }) {
  const families = useMemo(() => level.madd.map((id) => MADD[id - 1]), [level]);
  const [familyIndex, setFamilyIndex] = useState(0);
  const [color, setColor] = useState(PALETTE[0]);
  const [fills, setFills] = useState({});
  const [flash, setFlash] = useState(false);
  const later = useSafeTimeout();
  const family = families[familyIndex];

  useEffect(() => {
    setFills({});
  }, [familyIndex]);

  const paint = (formIndex) => {
    if (fills[formIndex]) return;
    const next = { ...fills, [formIndex]: color };
    setFills(next);
    onStar();
    setFlash(true);
    later(() => setFlash(false), 600);
    if (Object.keys(next).length === family.forms.length) {
      later(() => {
        if (familyIndex + 1 >= families.length) {
          onComplete();
        } else {
          setFamilyIndex(familyIndex + 1);
        }
      }, 800);
    }
  };

  return (
    <ActivityShell
      title="لوّن أشكال المد"
      emoji="🎨"
      step={familyIndex + 1}
      total={families.length}
      onBack={onBack}
    >
      <p className="mb-3 text-lg font-black text-ink/70">اختار لون ودوس على الشكل 👇</p>

      <div className="mb-4 grid grid-cols-4 gap-2">
        {PALETTE.map((hex) => (
          <button
            key={hex}
            type="button"
            onClick={() => setColor(hex)}
            aria-label={hex}
            className="h-12 border-[3px] border-ink"
            style={{
              backgroundColor: hex,
              outline: color === hex ? '4px solid #000' : 'none',
              outlineOffset: color === hex ? '2px' : '0',
            }}
          />
        ))}
      </div>

      <div className="flex flex-col gap-4">
        {family.forms.map((form, i) => (
          <button
            key={form}
            type="button"
            onClick={() => paint(i)}
            className="brutal flex h-24 items-center justify-center text-6xl font-black"
            style={{ backgroundColor: fills[i] || '#ffffff' }}
          >
            {form}
          </button>
        ))}
      </div>

      <Toast kind={flash ? 'good' : null} text="برافو! ⭐" />
    </ActivityShell>
  );
}

/* --------------------------------------------------- 8) عدّ باللمس */

export function TapCountActivity({ level, onStar, onComplete, onBack }) {
  const isEn = level && level.kind === 'enNumbers';
  const fmt = (n) => (isEn ? String(n) : arabicNumber(n));
  const TOTAL = 6;
  const pool = useMemo(() => {
    const filtered = (level.numbers || []).filter((n) => n > 0);
    return filtered.length ? filtered : [1, 2, 3, 4, 5];
  }, [level]);
  const [round, setRound] = useState(1);
  const [target, setTarget] = useState(() => pickOne(pool));
  const [tapped, setTapped] = useState([]);
  const [emoji, setEmoji] = useState(() => pickOne(['🍎', '⭐', '🐟', '🌹', '🍌', '🐝', '🎈']));
  const [flash, setFlash] = useState(false);
  const later = useSafeTimeout();

  const total = Math.max(1, Math.min(10, target));

  const tap = (i) => {
    if (flash || tapped.includes(i)) return;
    const next = [...tapped, i];
    setTapped(next);
    if (next.length === total) {
      setFlash(true);
      onStar();
      const numPrefix = isEn ? 'en/num' : 'num';
      playAfterCurrent(clipUrl(`${numPrefix}-${String(total).padStart(2, '0')}`));
      later(() => {
        setFlash(false);
        setTapped([]);
        if (round >= TOTAL) {
          onComplete();
        } else {
          setRound(round + 1);
          setTarget(pickOne(pool));
          setEmoji(pickOne(['🍎', '⭐', '🐟', '🌹', '🍌', '🐝', '🎈']));
        }
      }, 1300);
    }
  };

  return (
    <ActivityShell title="عدّ باللمس" emoji="👆" step={round} total={TOTAL} onBack={onBack}>
      <p className="mb-3 text-lg font-black text-ink/70">دوس على كل حاجة وعدّها 👇</p>

      <div className="brutal mb-4 flex items-center justify-between bg-white p-4">
        <span className="text-lg font-black">عدّيت</span>
        <span className="text-4xl font-black">{fmt(tapped.length)}</span>
      </div>

      <div className="brutal flex flex-wrap items-center justify-center gap-3 bg-cream p-4">
        {Array.from({ length: total }).map((_, i) => {
          const done = tapped.includes(i);
          return (
            <button
              key={i}
              type="button"
              onClick={() => tap(i)}
              className={`flex h-16 w-16 items-center justify-center border-[3px] border-ink text-3xl ${
                done ? 'bg-leaf' : 'bg-white'
              }`}
            >
              {done ? '✓' : emoji}
            </button>
          );
        })}
      </div>

      <Toast kind={flash ? 'good' : null} text={`${fmt(total)} — برافو! ⭐`} />
    </ActivityShell>
  );
}

/* ------------------------------------------------- 9) وصّل النقط */

const DOT_SHAPES = [
  { name: 'سداسي', points: [[50, 6], [88, 28], [88, 72], [50, 94], [12, 72], [12, 28]] },
  { name: 'بيت', points: [[50, 8], [88, 42], [76, 42], [76, 92], [24, 92], [24, 42], [12, 42]] },
  { name: 'خط متعرج', points: [[12, 82], [37, 24], [62, 82], [88, 24]] },
];

export function DotsActivity({ level, onStar, onComplete, onBack }) {
  const [puzzleIndex, setPuzzleIndex] = useState(0);
  const [tappedCount, setTappedCount] = useState(0);
  const [wrongIndex, setWrongIndex] = useState(null);
  const [flash, setFlash] = useState(false);
  const later = useSafeTimeout();

  const puzzle = DOT_SHAPES[puzzleIndex];
  const numbers = useMemo(() => {
    const start = 11 + puzzleIndex * 3;
    return puzzle.points.map((_, i) => start + i);
  }, [puzzle, puzzleIndex]);

  const nextValue = numbers[tappedCount];

  const tap = (i) => {
    if (flash) return;
    if (numbers[i] === nextValue) {
      const next = tappedCount + 1;
      setTappedCount(next);
      if (next === numbers.length) {
        setFlash(true);
        onStar();
        later(() => {
          setFlash(false);
          if (puzzleIndex + 1 >= DOT_SHAPES.length) {
            onComplete();
          } else {
            setPuzzleIndex(puzzleIndex + 1);
            setTappedCount(0);
          }
        }, 1000);
      }
    } else {
      playWrong();
      setWrongIndex(i);
      later(() => setWrongIndex(null), 450);
    }
  };

  const path = puzzle.points
    .slice(0, tappedCount)
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x} ${y}`)
    .join(' ');

  return (
    <ActivityShell
      title="وصّل النقط"
      emoji="✏️"
      step={puzzleIndex + 1}
      total={DOT_SHAPES.length}
      onBack={onBack}
    >
      <p className="mb-3 text-lg font-black text-ink/70">
        دوس على النقط بالترتيب من {arabicNumber(numbers[0])} لـ {arabicNumber(numbers[numbers.length - 1])} 👇
      </p>

      <div className="brutal relative mx-auto aspect-square w-full max-w-[360px] bg-white">
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <path d={path} fill="none" stroke="#111" strokeWidth="2.5" strokeLinecap="round" />
          {puzzle.points.map(([x, y], i) => {
            const done = i < tappedCount;
            const isNext = numbers[i] === nextValue;
            return (
              <g key={`${puzzle.name}-${i}`} onClick={() => tap(i)} style={{ cursor: 'pointer' }}>
                <circle
                  cx={x}
                  cy={y}
                  r={isNext ? 9 : 7}
                  fill={done ? '#B8F35B' : isNext ? '#FFD93D' : '#FFFFFF'}
                  stroke={wrongIndex === i ? '#FF3B30' : '#000'}
                  strokeWidth="2"
                />
                <text
                  x={x}
                  y={y + 2.4}
                  textAnchor="middle"
                  fontSize="5.5"
                  fontWeight="900"
                  fill="#000"
                  style={{ pointerEvents: 'none' }}
                >
                  {arabicNumber(numbers[i])}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <Toast kind={flash ? 'good' : null} text="برافو! ⭐" />
    </ActivityShell>
  );
}


/* ------------------------------------------------ 10) رتّب الحروف */

const keyOf = (it) => (it && it.id != null ? `l-${it.id}` : `n-${it && it.n}`);
const labelOf = (it) => (it && it.l != null ? it.l : String(it && it.n));

export function OrderActivity({ level, onStar, onComplete, onBack }) {
  const items = useMemo(() => levelItems(level), [level]);
  /* الترتيب الصح = ترتيب المنهج نفسه (id الحرف / رقم النشاط)، مش ترتيب عشوائي ولا ترتيب الحروف في الشاشة */
  const orderIndex = useCallback((it) => {
    if (!it) return 9999;
    if (it.id != null) return it.id;
    if (it.n != null) return 100 + it.n;
    return 9999;
  }, []);
  const rounds = useMemo(() => {
    const out = [];
    for (let r = 0; r < 3; r += 1) {
      const seen = new Set();
      const pick = [];
      for (const it of shuffle(items)) {
        const k = keyOf(it);
        if (seen.has(k)) continue;
        seen.add(k);
        pick.push(it);
        if (pick.length === 3) break;
      }
      out.push(pick.slice().sort((x, y) => orderIndex(x) - orderIndex(y)));
    }
    return out;
  }, [items, orderIndex]);
  const [round, setRound] = useState(0);
  const current = rounds[round] || [];
  const [picked, setPicked] = useState([]);
  const [pool, setPool] = useState(() => shuffle(current));
  const [wrong, setWrong] = useState(null);
  const [flash, setFlash] = useState(false);
  const later = useSafeTimeout();

  useEffect(() => {
    setPicked([]);
    setPool(shuffle(current));
    setWrong(null);
    setFlash(false);
  }, [round]); // eslint-disable-line react-hooks/exhaustive-deps

  const tap = (it) => {
    if (flash) return;
    const next = current[picked.length];
    if (next && keyOf(next) === keyOf(it)) {
      const done = [...picked, keyOf(it)];
      setPicked(done);
      setWrong(null);
      if (done.length === current.length) {
        setFlash(true);
        onStar();
        later(() => {
          setFlash(false);
          if (round + 1 >= rounds.length) onComplete();
          else setRound(round + 1);
        }, 900);
      }
    } else {
      playWrong();
      setWrong(keyOf(it));
      later(() => setWrong(null), 550);
    }
  };

  return (
    <ActivityShell
      title="رتّب الحروف"
      emoji="🪜"
      step={round + 1}
      total={rounds.length}
      progressLabel={`جولة ${arabicNumber(round + 1)} من ${arabicNumber(rounds.length)}`}
      onBack={onBack}
    >
      <p className="mb-1 text-xl font-black">دوس عليهم بالترتيب الصح</p>
      <p className="mb-4 text-sm font-bold text-ink/60">نفس الترتيب اللي شفته في لوحة الحروف</p>

      <div className="brutal mb-5 flex items-center justify-center gap-2 bg-white p-3">
        {current.map((it, i) => (
          <span
            key={`slot-${i}`}
            className={`flex h-16 w-16 items-center justify-center border-[3px] border-ink text-3xl font-black ${
              i < picked.length ? 'bg-leaf' : 'bg-cream text-ink/25'
            }`}
          >
            {i < picked.length ? labelOf(it) : '?'}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {pool.map((it) => (
          <button
            key={keyOf(it)}
            type="button"
            onClick={() => tap(it)}
            className={`brutal-btn py-6 text-5xl font-black ${
              picked.includes(keyOf(it)) ? 'bg-white opacity-35' : wrong === keyOf(it) ? 'bg-bubble' : 'bg-white'
            }`}
          >
            {labelOf(it)}
          </button>
        ))}
      </div>

      <Toast kind={flash ? 'good' : null} text="تمام! ⭐" />
    </ActivityShell>
  );
}

/* ------------------------------------------------ 11) دور على الحرف */

function makeFindRound(items, pool = LETTERS) {
  const target = pickOne(items);
  const others = shuffle(pool.filter((x) => x.l !== target.l));
  const hits = Array.from({ length: 4 }).map((_, i) => ({ key: `h${i}`, label: target.l, hit: true }));
  const misses = others.slice(0, 8).map((x, i) => ({ key: `m${i}`, label: x.l, hit: false }));
  return { target, cells: shuffle([...hits, ...misses]) };
}

export function FindActivity({ level, onStar, onComplete, onBack }) {
  const items = useMemo(() => levelItems(level), [level]);
  const TOTAL = 3;
  const [round, setRound] = useState(0);
  const [roundData, setRoundData] = useState(() => makeFindRound(items, letterPool(level)));
  const [found, setFound] = useState([]);
  const [wrong, setWrong] = useState(null);
  const [flash, setFlash] = useState(false);
  const later = useSafeTimeout();

  const tap = (cell) => {
    if (flash) return;
    if (!cell.hit) {
      playWrong();
      setWrong(cell.key);
      later(() => setWrong(null), 550);
      return;
    }
    if (found.includes(cell.key)) return;
    const next = [...found, cell.key];
    setFound(next);
    if (next.length === 4) {
      setFlash(true);
      onStar();
      later(() => {
        setFlash(false);
        if (round + 1 >= TOTAL) {
          onComplete();
        } else {
          setRound(round + 1);
          setFound([]);
          setRoundData(makeFindRound(items, letterPool(level)));
        }
      }, 900);
    }
  };

  return (
    <ActivityShell title="دور على الحرف" emoji="🔎" step={round + 1} total={TOTAL} onBack={onBack}>
      <div className="brutal mb-4 flex items-center justify-center gap-4 bg-sun p-4">
        <span className="text-6xl font-black leading-none">{roundData.target.l}</span>
        <span className="text-lg font-black">
          لاقي {roundData.target.l} أربع مرات
          <br />
          <span className="text-base font-bold text-ink/60">
            لقيت {arabicNumber(found.length)} من ٤
          </span>
        </span>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {roundData.cells.map((cell) => (
          <button
            key={cell.key}
            type="button"
            onClick={() => tap(cell)}
            className={`brutal-btn py-5 text-4xl font-black ${
              found.includes(cell.key) ? 'bg-leaf' : wrong === cell.key ? 'bg-bubble' : 'bg-white'
            }`}
          >
            {cell.label}
          </button>
        ))}
      </div>

      <Toast kind={flash ? 'good' : null} text="لقيتهم كلهم! ⭐" />
    </ActivityShell>
  );
}

/* ------------------------------------------------ 12) الحرف الأول */

function makeFirstRound(items, pool = LETTERS) {
  const eligible = items.filter((x) => !x.latin || (x.word && x.word.toUpperCase().startsWith(x.l.toUpperCase())));
  const target = pickOne(eligible.length ? eligible : items);
  const distractors = shuffle(pool.filter((x) => x.l !== target.l)).slice(0, 3);
  const choices = shuffle([
    { key: target.l, label: target.l, right: true },
    ...distractors.map((x) => ({ key: x.l, label: x.l, right: false })),
  ]);
  return { target, choices };
}

export function FirstLetterActivity({ level, onStar, onComplete, onBack }) {
  const items = useMemo(() => levelItems(level), [level]);
  const TOTAL = 4;
  const [round, setRound] = useState(0);
  const [q, setQ] = useState(() => makeFirstRound(items, letterPool(level)));
  const [wrong, setWrong] = useState(null);
  const [flash, setFlash] = useState(false);
  const later = useSafeTimeout();

  const tap = (choice) => {
    if (flash) return;
    if (!choice.right) {
      playWrong();
      setWrong(choice.key);
      later(() => setWrong(null), 550);
      return;
    }
    setFlash(true);
    onStar();
    later(() => {
      setFlash(false);
      if (round + 1 >= TOTAL) onComplete();
      else {
        setRound(round + 1);
        setQ(makeFirstRound(items, letterPool(level)));
      }
    }, 900);
  };

  return (
    <ActivityShell title="الحرف الأول" emoji="🖼️" step={round + 1} total={TOTAL} onBack={onBack}>
      <p className="mb-3 text-xl font-black">الكلمة دي بتبدأ بإيه؟</p>

      <div className="brutal mb-5 bg-white p-5 text-center">
        <div className="text-7xl leading-none">{q.target.emoji}</div>
        <div className="mt-3 text-4xl font-black">{q.target.word}</div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {q.choices.map((choice) => (
          <button
            key={choice.key}
            type="button"
            onClick={() => tap(choice)}
            className={`brutal-btn py-6 text-4xl font-black ${wrong === choice.key ? 'bg-bubble' : 'bg-white'}`}
          >
            {choice.label}
          </button>
        ))}
      </div>

      <Toast kind={flash ? 'good' : null} text="برافو! ⭐" />
    </ActivityShell>
  );
}

/* ---------------------------------------- 13) وصّل الرقم بالمجموعة */

function makeCountRound(items, pool = NUMBERS) {
  const target = pickOne(items);
  const others = shuffle(pool.filter((x) => x.n !== target.n)).slice(0, 3);
  return { target, options: shuffle([target, ...others]) };
}

export function CountMatchActivity({ level, onStar, onComplete, onBack }) {
  const isEn = level && level.kind === 'enNumbers';
  const fmt = (n) => (isEn ? String(n) : arabicNumber(n));
  const pool = useMemo(() => numberPool(level), [level]);
  const items = useMemo(() => levelItems(level), [level]);
  const TOTAL = 4;
  const [round, setRound] = useState(0);
  const [q, setQ] = useState(() => makeCountRound(items, pool));
  const [wrong, setWrong] = useState(null);
  const [flash, setFlash] = useState(false);
  const later = useSafeTimeout();
  const emoji = useMemo(() => pickOne(COUNT_EMOJIS), [q]);

  const tap = (option) => {
    if (flash) return;
    if (option.n !== q.target.n) {
      playWrong();
      setWrong(option.n);
      later(() => setWrong(null), 550);
      return;
    }
    setFlash(true);
    onStar();
    later(() => {
      setFlash(false);
      if (round + 1 >= TOTAL) onComplete();
      else {
        setRound(round + 1);
        setQ(makeCountRound(items, pool));
      }
    }, 900);
  };

  return (
    <ActivityShell title="وصّل الرقم بالمجموعة" emoji="🧮" step={round + 1} total={TOTAL} onBack={onBack}>
      <div className="brutal mb-4 flex items-center justify-center gap-4 bg-aqua p-4">
        <span className="text-6xl font-black leading-none">{fmt(q.target.n)}</span>
        <span className="text-lg font-black">
          دوس على المجموعة اللي فيها {fmt(q.target.n)}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {q.options.map((option) => (
          <button
            key={`opt-${option.n}`}
            type="button"
            onClick={() => tap(option)}
            className={`brutal-btn min-h-[6.5rem] p-2 ${wrong === option.n ? 'bg-bubble' : 'bg-white'}`}
          >
            {option.n === 0 ? (
              <span className="text-base font-black text-ink/50">فاضي</span>
            ) : (
              <span className="flex flex-wrap items-center justify-center gap-0.5 leading-none">
                {Array.from({ length: option.n }).map((_, i) => (
                  <span key={i} className={option.n > 10 ? 'text-lg' : 'text-2xl'}>
                    {emoji}
                  </span>
                ))}
              </span>
            )}
          </button>
        ))}
      </div>

      <Toast kind={flash ? 'good' : null} text="صح! ⭐" />
    </ActivityShell>
  );
}
