'use client';

/* قسم الألوان + التلوين الحر.
   كل لون له اسمه ومربوط بملف صوته في public/audio/colors/.
   الرسم كله SVG مولّد هنا (مسارات وأشكال) — مفيش صور خارجية. */

import { useEffect, useMemo, useRef, useState } from 'react';
import { COLORS, arabicNumber } from '@/data/curriculum';
import { clipUrl, playAfterCurrent, playFile, playPraise, playWrong, useClip } from '@/lib/audio';
import { ActivityShell, BackButton, Celebration, ScreenShell, SectionTitle, Toast } from '@/components/ui';
import { useSafeTimeout } from '@/hooks/useSafeTimeout';

const INK = '#14224A';
const PAPER = '#FFFFFF';

/* ------------------------------------------------------------------ أدوات */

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

function colorByKey(key) {
  return COLORS.find((c) => c.key === key) || COLORS[0];
}

function playColor(color) {
  playFile(clipUrl(color.audio));
}

/* --------------------------------------------------------------- شبكة الألوان */

function ColorTile({ color, onPick }) {
  return (
    <button type="button" onClick={() => onPick(color)} className="tile bg-white min-h-[6.4rem]">
      <span className="flex w-full items-center justify-center px-2 py-2">
        <span
          className="block h-12 w-full rounded-xl border-[3px] border-ink"
          style={{ backgroundColor: color.hex }}
        />
      </span>
      <span className="tile-band py-1.5">
        <span className="block text-sm font-black">{color.name}</span>
      </span>
    </button>
  );
}

export function ColorsScreen({ colors = COLORS, onPick, onColoring, onBack }) {
  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="section-title">الألوان</h2>
          <p className="section-sub">١٢ لون بالاسم والصوت</p>
        </div>
        <BackButton onClick={onBack} />
      </div>

      <button type="button" onClick={onColoring} className="tile mb-2.5 flex min-h-[4.6rem] w-full flex-row items-center justify-between bg-leaf px-4">
        <span className="flex items-center gap-3">
          <span className="text-3xl">🎨</span>
          <span className="flex flex-col text-right">
            <span className="text-base font-black text-white">التلوين الحر</span>
            <span className="text-[0.66rem] font-bold text-white/80">١٢ صفحة تلوّنها بنفسك</span>
          </span>
        </span>
        <span className="rounded-full border-[3px] border-ink bg-white px-3 py-1 text-xs font-black">افتح</span>
      </button>

      <div className="grid grid-cols-2 gap-2.5">
        {colors.map((color) => (
          <ColorTile key={color.key} color={color} onPick={onPick} />
        ))}
      </div>
    </ScreenShell>
  );
}

/* ------------------------------------------------------------- كارت اللون */

export function ColorCardScreen({ colors = COLORS, index = 0, onStep, onPlay, onColoring, onBack }) {
  const color = colors[index] || colors[0];
  const clip = useClip(color.audio);
  useEffect(() => {
    const timer = setTimeout(() => {
      clip.play();
    }, 320);
    return () => clearTimeout(timer);
  }, [color.key]);

  const games = ['findcolor', 'colortrain', 'colorcards'];

  return (
    <ScreenShell>
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-2xl font-black leading-snug sm:text-3xl">لون {color.name}</h2>
        <BackButton onClick={onBack} />
      </div>

      <button
        type="button"
        onClick={clip.play}
        className="brutal mb-3 flex w-full flex-col items-center justify-center gap-3 p-4"
        style={{ backgroundColor: color.hex }}
      >
        <span
          className="text-4xl font-black"
          style={{ color: color.text }}
        >
          {color.name}
        </span>
        <span className="rounded-full border-[3px] border-ink bg-white px-3 py-1 text-xs font-black text-ink">
          🔉 دوس تسمع
        </span>
      </button>

      <div className="brutal mb-4 flex items-center justify-between bg-white p-3">
        <p className="text-lg font-black">{color.name}</p>
        <button type="button" onClick={clip.play} className="brutal-btn-sm bg-sun px-4 py-2 text-sm font-black">
          اسمع 🔊
        </button>
      </div>

      <div className="mb-4 flex items-center justify-between gap-2">
        <button
          type="button"
          disabled={index <= 0}
          onClick={() => onStep(index - 1)}
          className="brutal-btn-sm bg-white px-4 py-2 text-lg font-black disabled:opacity-30"
        >
          → اللي قبله
        </button>
        <span className="pill flex items-center gap-1 bg-white" dir="ltr">
          <span>{String(index + 1).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)])}</span>
          <span>/</span>
          <span>{String(colors.length).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)])}</span>
        </span>
        <button
          type="button"
          disabled={index >= colors.length - 1}
          onClick={() => onStep(index + 1)}
          className="brutal-btn-sm bg-white px-4 py-2 text-lg font-black disabled:opacity-30"
        >
          اللي بعده ←
        </button>
      </div>

      <button type="button" onClick={onColoring} className="brutal-btn mb-4 w-full bg-leaf py-3 text-base font-black text-white">
        🎨 لوّن بنفسك
      </button>

      <p className="mb-3 text-base font-black text-ink/55">العب باللون ده</p>
      <div className="grid grid-cols-2 gap-3">
        {games.map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => onPlay(key)}
            className="brutal-btn bg-white px-3 py-3 text-center"
          >
            <span className="mb-1 block text-2xl">{key === 'findcolor' ? '🎨' : key === 'colortrain' ? '🚂' : '🃏'}</span>
            <span className="mt-1 block text-[0.95rem] font-black leading-tight">
              {key === 'findcolor' ? 'لاقي اللون' : key === 'colortrain' ? 'قطار الألوان' : 'بطاقات الألوان'}
            </span>
          </button>
        ))}
      </div>
    </ScreenShell>
  );
}

/* ------------------------------------------------------- قطار الألوان */

function TrainCar({ color, state, onClick }) {
  return (
    <button type="button" onClick={onClick} className="flex shrink-0 flex-col items-center">
      <span
        className={`relative block h-14 w-14 rounded-xl border-[3px] border-ink ${
          state === 'bad' ? 'animate-shake' : ''
        }`}
        style={{
          backgroundColor: color.hex,
          outline: state === 'good' ? `4px solid ${INK}` : 'none',
          outlineOffset: state === 'good' ? '3px' : '0',
        }}
      >
        <span className="absolute -bottom-2 left-2 h-4 w-4 rounded-full border-[3px] border-ink bg-white" />
        <span className="absolute -bottom-2 right-2 h-4 w-4 rounded-full border-[3px] border-ink bg-white" />
      </span>
    </button>
  );
}

function makeTrain() {
  const target = pickOne(COLORS);
  const others = shuffle(COLORS.filter((c) => c.key !== target.key)).slice(0, 3);
  return { target, cars: shuffle([target, ...others]) };
}

export function ColorTrainActivity({ onStar, onComplete, onBack }) {
  const TOTAL = 4;
  const [round, setRound] = useState(0);
  const [data, setData] = useState(makeTrain);
  const [wrong, setWrong] = useState(null);
  const [good, setGood] = useState(null);
  const [flash, setFlash] = useState(false);
  const later = useSafeTimeout();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      const timer = setTimeout(() => playColor(data.target), 400);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [data.target]);

  const tap = (color) => {
    if (flash) return;
    if (color.key === data.target.key) {
      setGood(color.key);
      setFlash(true);
      onStar();
      playAfterCurrent(clipUrl(color.audio));
      later(() => {
        setFlash(false);
        setGood(null);
        if (round + 1 >= TOTAL) {
          onComplete();
        } else {
          setRound(round + 1);
          setData(makeTrain());
        }
      }, 1500);
    } else {
      playWrong();
      setWrong(color.key);
      later(() => setWrong(null), 500);
    }
  };

  return (
    <ActivityShell title="قطار الألوان" emoji="🚂" step={round + 1} total={TOTAL} onBack={onBack}>
      <div className="brutal mb-4 flex items-center justify-between gap-2 bg-white p-3">
        <span className="text-sm font-black text-ink/60">دوس على العربية</span>
        <span className="flex items-center gap-2">
          <span className="text-lg font-black">لون {data.target.name}</span>
          <button
            type="button"
            onClick={() => playColor(data.target)}
            className="brutal-btn-sm bg-sun px-3 py-1.5 text-sm font-black"
          >
            🔊
          </button>
        </span>
      </div>

      <div className="brutal mb-5 bg-cream p-3">
        <div className="mb-2 flex items-end justify-center gap-1.5">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl border-[3px] border-ink bg-night text-2xl">
            🚂
          </span>
          {data.cars.map((color) => (
            <TrainCar
              key={color.key}
              color={color}
              state={good === color.key ? 'good' : wrong === color.key ? 'bad' : null}
              onClick={() => tap(color)}
            />
          ))}
        </div>
        <div className="mt-3 h-1.5 w-full rounded-full border-2 border-ink/25 bg-ink/10" />
      </div>

      <Toast kind={flash ? 'good' : null} text="عربية صح! ⭐" />
    </ActivityShell>
  );
}

/* ----------------------------------------------------- بطاقات الألوان */

function makeCards() {
  const picks = shuffle(COLORS).slice(0, 4);
  const cards = picks.flatMap((color) => [
    { key: `s-${color.key}`, color, face: 'swatch' },
    { key: `n-${color.key}`, color, face: 'name' },
  ]);
  return shuffle(cards);
}

export function ColorCardsActivity({ onStar, onComplete, onBack }) {
  const [cards, setCards] = useState(makeCards);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [lock, setLock] = useState(false);
  const [flash, setFlash] = useState(false);
  const later = useSafeTimeout();

  const pairs = 4;
  const done = matched.length / 2;

  const tap = (card) => {
    if (lock || flipped.includes(card.key) || matched.includes(card.key)) return;
    const next = [...flipped, card.key];
    setFlipped(next);
    if (next.length < 2) return;
    const a = cards.find((c) => c.key === next[0]);
    const b = cards.find((c) => c.key === next[1]);
    if (a && b && a.color.key === b.color.key) {
      const nextMatched = [...matched, a.key, b.key];
      setMatched(nextMatched);
      setFlipped([]);
      setFlash(true);
      onStar();
      playAfterCurrent(clipUrl(a.color.audio));
      later(() => setFlash(false), 700);
      if (nextMatched.length === cards.length) {
        later(() => onComplete(), 900);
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
    <ActivityShell title="بطاقات الألوان" emoji="🃏" onBack={onBack}>
      <p className="mb-2 text-base font-black text-ink/70">اقلّب البطاقات ووصّل اللون باسمه 👇</p>
      <p className="mb-3 text-sm font-black text-ink/50">{`لقيت ${done} من ${pairs}`.replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)])}</p>

      <div className="grid grid-cols-4 gap-2.5">
        {cards.map((card) => {
          const open = flipped.includes(card.key) || matched.includes(card.key);
          const isDone = matched.includes(card.key);
          return (
            <button
              key={card.key}
              type="button"
              onClick={() => tap(card)}
              className={`flex aspect-[3/4] items-center justify-center rounded-xl border-[3px] border-ink shadow-hardsm transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
                isDone ? 'bg-leaf' : open ? 'bg-white' : 'bg-grape'
              }`}
            >
              {open ? (
                card.face === 'swatch' ? (
                  <span
                    className="block h-10 w-10 rounded-lg border-[3px] border-ink"
                    style={{ backgroundColor: card.color.hex }}
                  />
                ) : (
                  <span className="px-1 text-center text-[0.78rem] font-black leading-tight">{card.color.name}</span>
                )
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

/* ------------------------------------------------------- صفحات التلوين */

const star = (cx, cy, outer, inner) => {
  const pts = [];
  for (let i = 0; i < 10; i += 1) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join(' L')} Z`;
};

const rays = (cx, cy, r1, r2, count, spread) => {
  let d = '';
  for (let i = 0; i < count; i += 1) {
    const a = (Math.PI * 2 * i) / count - Math.PI / 2;
    const a1 = a - spread;
    const a2 = a + spread;
    d += `M${(cx + r1 * Math.cos(a1)).toFixed(1)} ${(cy + r1 * Math.sin(a1)).toFixed(1)} `;
    d += `L${(cx + r2 * Math.cos(a)).toFixed(1)} ${(cy + r2 * Math.sin(a)).toFixed(1)} `;
    d += `L${(cx + r1 * Math.cos(a2)).toFixed(1)} ${(cy + r1 * Math.sin(a2)).toFixed(1)} Z `;
  }
  return d.trim();
};

/* كل صفحة: مساحات ملوّنة (regions) وخطوط تزيين مش بتتلوّن (lines). */
const PAGES = [
  {
    id: 'house',
    name: 'بيت',
    emoji: '🏠',
    regions: [
      { k: 'rect', x: 132, y: 46, w: 18, h: 34, rx: 3 },
      { k: 'rect', x: 34, y: 92, w: 132, h: 84, rx: 5 },
      { k: 'path', d: 'M100 26 L178 94 L22 94 Z' },
      { k: 'rect', x: 82, y: 126, w: 34, h: 50, rx: 4 },
      { k: 'rect', x: 50, y: 106, w: 26, h: 26, rx: 4 },
      { k: 'rect', x: 126, y: 106, w: 26, h: 26, rx: 4 },
    ],
    lines: [
      'M63 106 V132 M50 119 H76',
      'M139 106 V132 M126 119 H152',
      'M99 126 V176',
    ],
  },
  {
    id: 'sun',
    name: 'شمس',
    emoji: '☀️',
    regions: [
      { k: 'path', d: rays(100, 100, 52, 84, 8, 0.13) },
      { k: 'circle', cx: 100, cy: 100, r: 46 },
    ],
    lines: ['M84 92 q6 -8 12 0', 'M104 92 q6 -8 12 0', 'M88 112 q12 12 24 0'],
  },
  {
    id: 'rose',
    name: 'وردة',
    emoji: '🌹',
    regions: [
      { k: 'rect', x: 94, y: 120, w: 12, h: 66, rx: 5 },
      { k: 'path', d: 'M100 148 Q70 136 60 160 Q86 172 100 148 Z' },
      { k: 'path', d: 'M100 162 Q130 150 140 174 Q114 186 100 162 Z' },
      { k: 'circle', cx: 100, cy: 56, r: 24 },
      { k: 'circle', cx: 68, cy: 80, r: 24 },
      { k: 'circle', cx: 132, cy: 80, r: 24 },
      { k: 'circle', cx: 78, cy: 106, r: 24 },
      { k: 'circle', cx: 122, cy: 106, r: 24 },
      { k: 'circle', cx: 100, cy: 86, r: 22 },
    ],
    lines: ['M100 78 q10 8 0 16 q-10 -8 0 -16'],
  },
  {
    id: 'fish',
    name: 'سمكة',
    emoji: '🐟',
    regions: [
      { k: 'path', d: 'M150 100 L190 70 L190 130 Z' },
      { k: 'path', d: 'M92 66 Q112 42 128 70 Z' },
      { k: 'ellipse', cx: 96, cy: 100, rx: 62, ry: 40 },
      { k: 'circle', cx: 176, cy: 46, r: 9 },
      { k: 'circle', cx: 190, cy: 24, r: 6 },
    ],
    lines: ['M56 92 q7 -7 14 0', 'M84 100 q10 10 22 0'],
  },
  {
    id: 'butterfly',
    name: 'فراشة',
    emoji: '🦋',
    regions: [
      { k: 'ellipse', cx: 62, cy: 74, rx: 36, ry: 28 },
      { k: 'ellipse', cx: 138, cy: 74, rx: 36, ry: 28 },
      { k: 'ellipse', cx: 66, cy: 128, rx: 30, ry: 24 },
      { k: 'ellipse', cx: 134, cy: 128, rx: 30, ry: 24 },
      { k: 'ellipse', cx: 100, cy: 104, rx: 10, ry: 52 },
    ],
    lines: ['M100 52 Q92 34 80 28', 'M100 52 Q108 34 120 28'],
  },
  {
    id: 'balloon',
    name: 'بالون',
    emoji: '🎈',
    regions: [
      { k: 'path', d: 'M92 140 L108 140 L100 152 Z' },
      { k: 'ellipse', cx: 100, cy: 82, rx: 46, ry: 56 },
    ],
    lines: ['M100 152 Q88 172 102 190'],
  },
  {
    id: 'car',
    name: 'عربية',
    emoji: '🚗',
    regions: [
      { k: 'rect', x: 24, y: 106, w: 152, h: 34, rx: 10 },
      { k: 'path', d: 'M60 106 L76 76 L124 76 L142 106 Z' },
      { k: 'rect', x: 78, y: 82, w: 20, h: 18, rx: 3 },
      { k: 'rect', x: 104, y: 82, w: 20, h: 18, rx: 3 },
      { k: 'circle', cx: 62, cy: 142, r: 16 },
      { k: 'circle', cx: 138, cy: 142, r: 16 },
    ],
    lines: ['M62 142 h0', 'M138 142 h0'],
  },
  {
    id: 'cat',
    name: 'قطة',
    emoji: '🐱',
    regions: [
      { k: 'path', d: 'M62 60 L52 20 L92 42 Z' },
      { k: 'path', d: 'M138 60 L148 20 L108 42 Z' },
      { k: 'ellipse', cx: 100, cy: 150, rx: 44, ry: 38 },
      { k: 'circle', cx: 100, cy: 84, r: 44 },
    ],
    lines: ['M84 78 q6 -7 12 0', 'M104 78 q6 -7 12 0', 'M96 96 h8', 'M60 88 l-18 -6 M60 96 l-18 6', 'M140 88 l18 -6 M140 96 l18 6'],
  },
  {
    id: 'star',
    name: 'نجمة',
    emoji: '⭐',
    regions: [
      { k: 'path', d: star(100, 96, 72, 30) },
      { k: 'path', d: star(168, 34, 18, 8) },
      { k: 'path', d: star(34, 42, 13, 6) },
    ],
    lines: [],
  },
  {
    id: 'tree',
    name: 'شجرة',
    emoji: '🌳',
    regions: [
      { k: 'rect', x: 88, y: 128, w: 24, h: 60, rx: 5 },
      { k: 'circle', cx: 62, cy: 104, r: 30 },
      { k: 'circle', cx: 138, cy: 104, r: 30 },
      { k: 'circle', cx: 100, cy: 68, r: 44 },
    ],
    lines: ['M100 158 V188'],
  },
  {
    id: 'apple',
    name: 'تفاحة',
    emoji: '🍎',
    regions: [
      { k: 'path', d: 'M100 62 Q60 40 44 78 Q30 118 62 150 Q84 172 100 160 Q116 172 138 150 Q170 118 156 78 Q140 40 100 62 Z' },
      { k: 'path', d: 'M102 58 Q120 28 150 32 Q146 62 110 62 Z' },
    ],
    lines: ['M100 60 Q98 42 108 30'],
  },
  {
    id: 'rocket',
    name: 'صاروخ',
    emoji: '🚀',
    regions: [
      { k: 'path', d: 'M72 96 L42 142 L72 130 Z' },
      { k: 'path', d: 'M128 96 L158 142 L128 130 Z' },
      { k: 'path', d: 'M100 16 Q130 60 130 122 L70 122 Q70 60 100 16 Z' },
      { k: 'path', d: 'M84 124 L100 182 L116 124 Z' },
      { k: 'circle', cx: 100, cy: 74, r: 18 },
    ],
    lines: ['M70 108 H130'],
  },
];

function Region({ region, fill, onTap }) {
  const common = {
    fill,
    stroke: INK,
    strokeWidth: 3,
    strokeLinejoin: 'round',
    onClick: onTap,
    style: { cursor: 'pointer' },
  };
  if (region.k === 'rect') {
    return <rect x={region.x} y={region.y} width={region.w} height={region.h} rx={region.rx || 0} {...common} />;
  }
  if (region.k === 'circle') {
    return <circle cx={region.cx} cy={region.cy} r={region.r} {...common} />;
  }
  if (region.k === 'ellipse') {
    return <ellipse cx={region.cx} cy={region.cy} rx={region.rx} ry={region.ry} {...common} />;
  }
  return <path d={region.d} {...common} />;
}

export function ColoringScreen({ onBack }) {
  const [pageIndex, setPageIndex] = useState(0);
  const [selected, setSelected] = useState(0);
  const [eraser, setEraser] = useState(false);
  const [painted, setPainted] = useState({});
  const [done, setDone] = useState(false);
  const [party, setParty] = useState(false);
  const celebrated = useRef([]);

  const page = PAGES[pageIndex];
  const fills = painted[page.id] || {};
  const color = COLORS[selected];

  const paintedCount = Object.values(fills).filter((hex) => hex && hex !== PAPER).length;
  const complete = paintedCount >= page.regions.length;

  useEffect(() => {
    if (complete && !done) {
      setDone(true);
      playPraise();
      if (!celebrated.current.includes(page.id)) {
        celebrated.current.push(page.id);
        setParty(true);
      }
    }
    if (!complete && done) setDone(false);
  }, [complete, done, page.id]);

  const paint = (region, index) => {
    const id = `${region.k}-${index}`;
    if (eraser) {
      setPainted((prev) => ({ ...prev, [page.id]: { ...(prev[page.id] || {}), [id]: PAPER } }));
      return;
    }
    setPainted((prev) => ({ ...prev, [page.id]: { ...(prev[page.id] || {}), [id]: color.hex } }));
    playColor(color);
  };

  const pickColor = (index) => {
    setSelected(index);
    setEraser(false);
    playColor(COLORS[index]);
  };

  const nextPage = () => {
    setPageIndex((i) => (i + 1) % PAGES.length);
  };

  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="section-title">التلوين الحر</h2>
          <p className="section-sub">
            {`${page.emoji} ${page.name} — ${pageIndex + 1} من ${PAGES.length}`.replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)])}
          </p>
        </div>
        <BackButton onClick={onBack} />
      </div>

      <div className="brutal mb-3 bg-white p-2">
        <svg viewBox="0 0 200 200" className="h-auto w-full">
          <rect x="0" y="0" width="200" height="200" fill={PAPER} />
          {page.regions.map((region, i) => (
            <Region
              key={`${page.id}-${i}`}
              region={region}
              fill={fills[`${region.k}-${i}`] || PAPER}
              onTap={() => paint(region, i)}
            />
          ))}
          {page.lines.map((d) => (
            <path key={d} d={d} fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          ))}
        </svg>
      </div>

      <div className="mb-3 grid grid-cols-6 gap-1.5">
        {COLORS.map((c, i) => (
          <button
            key={c.key}
            type="button"
            onClick={() => pickColor(i)}
            aria-label={c.name}
            className={`h-9 rounded-lg border-[3px] border-ink ${
              !eraser && selected === i ? 'ring-4 ring-ink/70' : ''
            }`}
            style={{ backgroundColor: c.hex }}
          />
        ))}
        <button
          type="button"
          onClick={() => setEraser(true)}
          aria-label="ممحاة"
          className={`flex h-9 items-center justify-center rounded-lg border-[3px] border-ink bg-white text-base ${
            eraser ? 'ring-4 ring-ink/70' : ''
          }`}
        >
          🧽
        </button>
      </div>

      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="pill flex items-center gap-1.5 bg-white">
          <span className="flex items-center gap-1" dir="ltr">
            <span>{String(paintedCount).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)])}</span>
            <span>/</span>
            <span>{String(page.regions.length).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)])}</span>
          </span>
          <span>مساحة</span>
        </span>
        <button type="button" onClick={nextPage} className="brutal-btn-sm bg-sun px-4 py-2 text-sm font-black">
          صفحة تانية ➡️
        </button>
      </div>

      {complete && !party ? (
        <div className="brutal mt-2 bg-leaf p-4 text-center text-white">
          <p className="text-2xl font-black">شاطر! 🎉</p>
          <p className="mt-1 text-sm font-black text-white/85">لوّنت {page.name} بالكامل</p>
        </div>
      ) : (
        <p className="mt-2 text-center text-xs font-bold text-ink/45">اختار لون ودوس على أي مساحة</p>
      )}

      {party ? (
        <Celebration
          title={`لوّنت ${page.name}`}
          subtitle={`${arabicNumber(paintedCount)} من ${arabicNumber(page.regions.length)} مساحة`}
          emoji={page.emoji}
          stars={3}
          nextLabel="صفحة تانية"
          onNext={() => {
            setParty(false);
            nextPage();
          }}
          backLabel="رجوع"
          onBack={() => {
            setParty(false);
            onBack();
          }}
        />
      ) : null}
    </ScreenShell>
  );
}
