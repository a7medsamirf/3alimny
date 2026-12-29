'use client';

/* البازل + الآلة الموسيقية.
   البازل: صورة مرسومة SVG بتتقطّع قطع، الطفل بيبدّل مكانين لحد ما تتكوّن.
   الآلة: زايلوفون ٨ نغمات، النغمة ملف mp3 مولّد (مش صوت بشري). */

import { useEffect, useMemo, useRef, useState } from 'react';
import { clipUrl, playFile, playPraise, playSequence } from '@/lib/audio';
import { ActivityShell, NumText, Toast } from '@/components/ui';

const INK = '#14224A';
const TAP = 'ui/tap';

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const ar = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);

/* ------------------------------------------------------------------ رسومات */

const SCENES = [
  {
    id: 'house',
    name: 'بيت',
    parts: [
      { k: 'rect', x: 0, y: 0, w: 200, h: 200, fill: '#CDEBFF' },
      { k: 'rect', x: 0, y: 156, w: 200, h: 44, fill: '#8FD98A' },
      { k: 'circle', cx: 162, cy: 34, r: 22, fill: '#FFD233' },
      { k: 'rect', x: 42, y: 96, w: 116, h: 70, fill: '#FFE1B0' },
      { k: 'path', d: 'M100 34 L182 100 L18 100 Z', fill: '#E8543F' },
      { k: 'rect', x: 86, y: 122, w: 30, h: 44, fill: '#8B5A2B' },
      { k: 'rect', x: 56, y: 110, w: 24, h: 24, fill: '#3E6FC4' },
      { k: 'rect', x: 124, y: 110, w: 24, h: 24, fill: '#3E6FC4' },
    ],
  },
  {
    id: 'fish',
    name: 'سمكة',
    parts: [
      { k: 'rect', x: 0, y: 0, w: 200, h: 200, fill: '#9BE0F0' },
      { k: 'path', d: 'M0 168 q30 -18 60 0 q30 18 60 0 q30 -18 60 0 q20 12 20 32 L0 200 Z', fill: '#3E6FC4' },
      { k: 'path', d: 'M150 100 L192 72 L192 128 Z', fill: '#FF9E3D' },
      { k: 'ellipse', cx: 92, cy: 100, rx: 62, ry: 40, fill: '#FFD233' },
      { k: 'path', d: 'M92 62 Q112 40 128 68 Z', fill: '#FF9E3D' },
      { k: 'circle', cx: 60, cy: 90, r: 6, fill: INK },
      { k: 'circle', cx: 168, cy: 40, r: 8, fill: '#FFFFFF' },
      { k: 'circle', cx: 182, cy: 22, r: 5, fill: '#FFFFFF' },
    ],
  },
  {
    id: 'car',
    name: 'عربية',
    parts: [
      { k: 'rect', x: 0, y: 0, w: 200, h: 200, fill: '#CDEBFF' },
      { k: 'rect', x: 0, y: 150, w: 200, h: 50, fill: '#6E7A8F' },
      { k: 'rect', x: 0, y: 168, w: 200, h: 6, fill: '#FFD233' },
      { k: 'rect', x: 22, y: 104, w: 156, h: 44, rx: 12, fill: '#E8543F' },
      { k: 'path', d: 'M62 104 L78 70 L126 70 L146 104 Z', fill: '#E8543F' },
      { k: 'rect', x: 80, y: 76, w: 20, h: 22, rx: 3, fill: '#BEE3FF' },
      { k: 'rect', x: 106, y: 76, w: 20, h: 22, rx: 3, fill: '#BEE3FF' },
      { k: 'circle', cx: 60, cy: 150, r: 18, fill: INK },
      { k: 'circle', cx: 140, cy: 150, r: 18, fill: INK },
      { k: 'circle', cx: 60, cy: 150, r: 7, fill: '#FFFFFF' },
      { k: 'circle', cx: 140, cy: 150, r: 7, fill: '#FFFFFF' },
    ],
  },
  {
    id: 'rocket',
    name: 'صاروخ',
    parts: [
      { k: 'rect', x: 0, y: 0, w: 200, h: 200, fill: '#111A38' },
      { k: 'circle', cx: 40, cy: 40, r: 4, fill: '#FFFFFF' },
      { k: 'circle', cx: 160, cy: 60, r: 3, fill: '#FFFFFF' },
      { k: 'circle', cx: 70, cy: 26, r: 3, fill: '#FFFFFF' },
      { k: 'path', d: 'M74 118 L42 168 L74 152 Z', fill: '#FF6B6B' },
      { k: 'path', d: 'M126 118 L158 168 L126 152 Z', fill: '#FF6B6B' },
      { k: 'path', d: 'M100 20 Q132 66 132 140 L68 140 Q68 66 100 20 Z', fill: '#F4F6FA' },
      { k: 'path', d: 'M100 20 Q112 34 118 50 L82 50 Q88 34 100 20 Z', fill: '#E8543F' },
      { k: 'circle', cx: 100, cy: 88, r: 17, fill: '#3E6FC4' },
      { k: 'path', d: 'M84 142 L100 196 L116 142 Z', fill: '#FFD233' },
    ],
  },
];

function ScenePart({ p }) {
  const common = { fill: p.fill, stroke: p.stroke === 'none' ? 'none' : INK, strokeWidth: 3, strokeLinejoin: 'round' };
  if (p.k === 'rect') return <rect x={p.x} y={p.y} width={p.w} height={p.h} rx={p.rx || 0} {...common} />;
  if (p.k === 'circle') return <circle cx={p.cx} cy={p.cy} r={p.r} {...common} />;
  if (p.k === 'ellipse') return <ellipse cx={p.cx} cy={p.cy} rx={p.rx} ry={p.ry} {...common} />;
  return <path d={p.d} {...common} />;
}

function Scene({ scene, viewBox }) {
  return (
    <svg viewBox={viewBox} className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
      {scene.parts.map((p, i) => (
        <ScenePart key={`${scene.id}-${i}`} p={p} />
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ بازل */

const ROUNDS = [
  { cols: 2, rows: 2, scene: 0 },
  { cols: 2, rows: 2, scene: 1 },
  { cols: 3, rows: 2, scene: 2 },
  { cols: 3, rows: 2, scene: 3 },
];

/* كل قطعة بتبدأ بعيدة عن مكانها — مفيش قطعة بتبدأ في مكانها الصح،
   فالعدّاد بيبدأ من صفر والمستوى بيتحل بالشغل مش بالصدفة */
function makeCells(cols, rows) {
  const total = cols * rows;
  const right = Array.from({ length: total }, (_, i) => i);
  let order = right;
  for (let tries = 0; tries < 60; tries += 1) {
    const shuffled = shuffle(right);
    if (shuffled.every((v, i) => v !== i)) {
      order = shuffled;
      break;
    }
  }
  return order;
}

export function PuzzleActivity({ onStar, onComplete, onBack }) {
  const [round, setRound] = useState(0);
  const cfg = ROUNDS[round];
  const scene = SCENES[cfg.scene];
  const total = cfg.cols * cfg.rows;
  const [order, setOrder] = useState(() => makeCells(cfg.cols, cfg.rows));
  const [locked, setLocked] = useState([]); /* الخانات اللي قطعتهم في مكانها الصح */
  const [picked, setPicked] = useState(null);
  const [shake, setShake] = useState(null);
  const [pulse, setPulse] = useState(null);
  const [flash, setFlash] = useState(false);
  const [drag, setDrag] = useState(null); /* {cell, dx, dy} */
  const boardRef = useRef(null);
  const dragRef = useRef(null);
  const advancedRef = useRef(-1);

  const pw = 200 / cfg.cols;
  const ph = 200 / cfg.rows;

  /* الفوز محسوب من الحالة نفسها في كل رندر: كل الخانات مقفولة */
  const solved = locked.length >= total;

  const newBoard = (nextRound) => {
    const next = ROUNDS[nextRound];
    setOrder(makeCells(next.cols, next.rows));
    setLocked([]);
    setPicked(null);
    setDrag(null);
    setShake(null);
    setPulse(null);
    setRound(nextRound);
  };

  /* التقدم للمستوى اللي بعده — مرة واحدة بس لكل مستوى */
  const advance = () => {
    if (advancedRef.current === round) return;
    advancedRef.current = round;
    setFlash(false);
    if (round + 1 >= ROUNDS.length) onComplete();
    else newBoard(round + 1);
  };

  /* الاحتفال + شبكة أمان: لو اللوحة محلولة ومحصلش تقدم، بنكمّل غصب عن أي حاجة */
  useEffect(() => {
    if (!solved) return undefined;
    setFlash(true);
    try {
      playPraise();
      onStar();
    } catch (e) {
      /* أي مشكلة في الصوت أو النجمة ماتوقفش التقدم */
    }
    const t = setTimeout(advance, 1100);
    return () => clearTimeout(t);
  }, [solved]);

  useEffect(() => {
    if (!solved) return undefined;
    const guard = setTimeout(advance, 1700);
    return () => clearTimeout(guard);
  }, [solved, round]);

  /* أي حاجة في الخانة دي صح؟ */
  const place = (from, to) => {
    if (from === to) return;
    if (locked.includes(from) || locked.includes(to)) return;
    const piece = order[from];
    if (piece === to) {
      /* صح: القطعة بتروح بيتها والخانة بتتقفل */
      const other = order[to];
      const next = order.slice();
      next[to] = piece;
      next[from] = other;
      setOrder(next);
      const nextLocked = locked.includes(to) ? locked : [...locked, to];
      if (other === from && !nextLocked.includes(from)) nextLocked.push(from);
      setLocked(nextLocked);
      setPicked(null);
      setPulse(to);
      setTimeout(() => setPulse(null), 520);
      playFile(clipUrl('ui/ok'));
      return;
    }
    /* غلط: رجّة خفيفة وترجع مكانها، بصوت ناعم */
    setPicked(null);
    setShake(to);
    setTimeout(() => setShake(null), 460);
    playFile(clipUrl('feedback/hmm-soft'));
  };

  /* الخانة اللي تحت الصباع — محسوبة من هندسة اللوحة (مش elementFromPoint،
     لأن القطعة المسحوبة نفسها بتبقى تحت الصباع) */
  const cellFromPoint = (x, y) => {
    const board = boardRef.current;
    if (!board) return null;
    const rect = board.getBoundingClientRect();
    if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) return null;
    const col = Math.floor(((x - rect.left) / rect.width) * cfg.cols);
    const row = Math.floor(((y - rect.top) / rect.height) * cfg.rows);
    if (col < 0 || col >= cfg.cols || row < 0 || row >= cfg.rows) return null;
    /* اللوحة نفسها مرسومة من الشمال لليمين (زي الصورة المرجعية)، فالعمود = مكان القطعة */
    return row * cfg.cols + col;
  };

  const onPointerDown = (event, cell) => {
    if (flash || locked.includes(cell)) return;
    playFile(clipUrl(TAP));
    dragRef.current = { cell, x: event.clientX, y: event.clientY, moved: false, prevPicked: picked };
    setDrag({ cell, dx: 0, dy: 0 });
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch (e) {
      /* ignore */
    }
  };

  const onPointerMove = (event) => {
    const info = dragRef.current;
    if (!info) return;
    const dx = event.clientX - info.x;
    const dy = event.clientY - info.y;
    if (Math.abs(dx) > 6 || Math.abs(dy) > 6) info.moved = true;
    setDrag({ cell: info.cell, dx, dy });
  };

  const onPointerUp = (event) => {
    const info = dragRef.current;
    dragRef.current = null;
    setDrag(null);
    if (!info) return;
    if (!info.moved) {
      /* دوسة: أول دوسة بتختار، التانية بتحط */
      const prev = info.prevPicked;
      if (prev === null || prev === undefined) setPicked(info.cell);
      else if (prev === info.cell) setPicked(null);
      else place(prev, info.cell);
      return;
    }
    const target = cellFromPoint(event.clientX, event.clientY);
    if (target === null || target === info.cell) {
      setPicked(null); /* رجعت مكانها */
      return;
    }
    place(info.cell, target);
  };

  return (
    <ActivityShell title="البازل" emoji="🧩" step={round + 1} total={ROUNDS.length} onBack={onBack}>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="block h-12 w-12 overflow-hidden rounded-lg border-[3px] border-ink">
            <Scene scene={scene} viewBox="0 0 200 200" />
          </span>
          <span className="flex flex-col">
            <span className="text-sm font-black">{`${scene.name} — ${ar(total)} قطع`}</span>
            <span className="text-[0.68rem] font-bold text-ink/50">اسحب القطعة لمكانها — أو دوس اتنين</span>
          </span>
        </div>
        <span className="pill bg-white">🧩</span>
      </div>

      <div className="brutal mb-3 flex items-center justify-between gap-2 bg-cream px-3 py-2">
        <span className="text-sm font-black">
          <NumText text={`${ar(locked.length)} من ${ar(total)} في مكانهم`} />
        </span>
        <span className="flex items-center gap-1">
          {Array.from({ length: total }).map((_, i) => (
            <span
              key={`d${i}`}
              className={`h-2.5 w-2.5 rounded-full border-2 border-ink ${i < locked.length ? 'bg-leaf' : 'bg-white'}`}
            />
          ))}
        </span>
      </div>

      <div className="brutal relative mx-auto mb-4 aspect-square w-full max-w-[340px] overflow-hidden bg-white p-1.5" ref={boardRef}>
        <div
          dir="ltr"
          className="relative grid h-full w-full touch-none gap-1"
          style={{ gridTemplateColumns: `repeat(${cfg.cols}, minmax(0,1fr))`, gridTemplateRows: `repeat(${cfg.rows}, minmax(0,1fr))` }}
        >
          {order.map((piece, cell) => {
            const px = (piece % cfg.cols) * pw;
            const py = Math.floor(piece / cfg.cols) * ph;
            const isPicked = picked === cell;
            const isDragging = drag && drag.cell === cell;
            const isLocked = locked.includes(cell);
            const isShaking = shake === cell;
            const isPulsing = pulse === cell;
            return (
              <button
                key={`c${cell}`}
                type="button"
                data-cell={cell}
                data-piece={piece}
                data-locked={isLocked ? '1' : '0'}
                onPointerDown={(e) => onPointerDown(e, cell)}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                style={
                  isDragging
                    ? {
                        transform: `translate(${drag.dx}px, ${drag.dy}px) scale(1.06)`,
                        zIndex: 20,
                        position: 'relative',
                        boxShadow: '0 10px 0 rgba(20,34,74,0.25)',
                        pointerEvents: 'none',
                      }
                    : undefined
                }
                className={`relative touch-none overflow-hidden rounded-md border-[3px] transition-transform ${
                  isLocked ? 'border-leaf ring-4 ring-leaf/40' : isPicked ? 'border-sun ring-4 ring-sun' : 'border-ink'
                } ${flash ? 'ring-4 ring-leaf' : ''} ${isShaking ? 'animate-shake' : ''} ${isPulsing ? 'animate-pop' : ''}`}
              >
                <Scene scene={scene} viewBox={`${px} ${py} ${pw} ${ph}`} />
                {isLocked ? (
                  <span className="absolute left-1 top-1 flex h-6 w-6 items-center justify-center rounded-full border-[3px] border-ink bg-leaf text-xs font-black text-white">
                    ✓
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      <Toast kind={flash ? 'good' : null} text="خلصت الصورة! ⭐" />
    </ActivityShell>
  );
}

/* -------------------------------------------------------------- الآلة */

const NOTES = [
  { i: 1, name: 'دو', color: '#FF6B6B' },
  { i: 2, name: 'ري', color: '#FF9E3D' },
  { i: 3, name: 'مي', color: '#FFD233' },
  { i: 4, name: 'فا', color: '#17A97C' },
  { i: 5, name: 'صول', color: '#3E6FC4' },
  { i: 6, name: 'لا', color: '#8B5CF6' },
  { i: 7, name: 'سي', color: '#F06BA8' },
  { i: 8, name: 'دو', color: '#5BD3F5' },
];

export function MusicActivity({ onStar, onComplete, onBack }) {
  const [played, setPlayed] = useState([]);
  const [active, setActive] = useState(null);
  const [flash, setFlash] = useState(false);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  /* العمود بيشغّل نغمته وبس: النجمة بتتحسب من غير صوت مدح، عشان المدح
     ميقاطعش النغمة على المشغل المشترك. المدح مرة واحدة في آخر اللحن. */
  const play = (note) => {
    playFile(clipUrl(`music/note-${note.i}`));
    setActive(note.i);
    const t = setTimeout(() => setActive(null), 220);
    timers.current.push(t);
    if (!played.includes(note.i)) {
      const next = [...played, note.i];
      setPlayed(next);
      onStar({ silent: true });
      if (next.length === NOTES.length) {
        setFlash(true);
        const praise = setTimeout(() => playPraise(), 1200);
        timers.current.push(praise);
        const done = setTimeout(() => {
          setFlash(false);
          onComplete();
        }, 2200);
        timers.current.push(done);
      }
    }
  };

  /* اللحن: الثمانية ورا بعض، كل نغمة بعد ما اللي قبلها تخلص */
  const melody = () => {
    playSequence(NOTES.map((note) => clipUrl(`music/note-${note.i}`)));
  };

  return (
    <ActivityShell title="الآلة الموسيقية" emoji="🎹" onBack={onBack}>
      <p className="mb-2 text-center text-base font-black text-ink/65">دوس على أي عمود تسمع نغمته</p>
      <p className="mb-3 text-center text-sm font-black text-ink/60"><NumText text={`عزفت ${ar(played.length)} من ${ar(NOTES.length)} نغمات`} /></p>

      <div className="brutal mb-4 flex items-end justify-center gap-1.5 bg-cream p-3">
        {NOTES.map((note) => (
          <button
            key={note.i}
            type="button"
            onClick={() => play(note)}
            className="flex flex-1 flex-col items-center"
            style={{ height: `${170 - note.i * 12}px` }}
          >
            <span
              className="flex w-full flex-1 items-start justify-center rounded-lg border-[3px] border-ink pt-1 text-[0.62rem] font-black transition-transform active:translate-y-[3px]"
              style={{
                backgroundColor: note.color,
                color: note.i <= 3 ? INK : '#FFFFFF',
                transform: active === note.i ? 'translateY(4px)' : 'none',
                boxShadow: active === note.i ? 'none' : '3px 3px 0 #0E1730',
              }}
            >
              {note.name}
            </span>
          </button>
        ))}
      </div>

      <button type="button" onClick={melody} className="brutal-btn w-full bg-sun py-3 text-base font-black">
        🎵 اسمع النغمة
      </button>

      <Toast kind={flash ? 'good' : null} text="عزفت كل النغمات! ⭐" />
    </ActivityShell>
  );
}
