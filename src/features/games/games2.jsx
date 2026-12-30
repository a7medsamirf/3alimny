'use client';

/* أنشطة إضافية — كلها باللمس، بنفس لغة التصميم */

import { useMemo, useState } from 'react';
import { LETTERS, NUMBERS, arabicNumber, letterPool, levelItems, pickOne, shuffle, spellAlphabet, spellPool } from '@/data/curriculum';
import { ActivityShell, Toast } from '@/components/ui';
import { playWrong } from '@/lib/audio';
import { TraceBoard } from '@/features/games/activities';
import { useSafeTimeout } from '@/hooks/useSafeTimeout';

/* ------------------------------------------------------------ helpers */

function useQuiz(total, make, onStar, onComplete) {
  const [round, setRound] = useState(0);
  const [data, setData] = useState(make);
  const [flash, setFlash] = useState(false);
  const [wrong, setWrong] = useState(null);
  const later = useSafeTimeout();

  const good = () => {
    if (flash) return;
    setFlash(true);
    onStar();
    later(() => {
      setFlash(false);
      if (round + 1 >= total) {
        onComplete();
      } else {
        setRound(round + 1);
        setData(make());
      }
    }, 820);
  };

  const bad = (key) => {
    if (flash) return;
    playWrong();
    setWrong(key);
    later(() => setWrong(null), 500);
  };

  return { round, data, flash, wrong, good, bad };
}

function OptionCard({ children, state, onClick, className = '' }) {
  const tone =
    state === 'good' ? 'bg-leaf text-white' : state === 'bad' ? 'bg-bubble text-white' : 'bg-white';
  return (
    <button
      type="button"
      onClick={onClick}
      className={`brutal-btn flex items-center justify-center gap-2 px-2 py-4 text-2xl font-black ${tone} ${className}`}
    >
      {children}
    </button>
  );
}

function numOptions(answer, max = 20) {
  const pool = new Set([answer]);
  let guard = 0;
  while (pool.size < 3 && guard < 60) {
    guard += 1;
    const delta = pickOne([-2, -1, 1, 2]);
    const cand = answer + delta;
    if (cand >= 0 && cand <= max) pool.add(cand);
  }
  return shuffle([...pool]).map((n) => ({ key: `n${n}`, n, right: n === answer }));
}

/* ------------------------------------------------ 1) هجّي الكلمة */

const SPELL = [
  { w: 'باب', emoji: '🚪' },
  { w: 'قلم', emoji: '✏️' },
  { w: 'شمس', emoji: '☀️' },
  { w: 'جمل', emoji: '🐪' },
  { w: 'سمك', emoji: '🐟' },
  { w: 'ورد', emoji: '🌹' },
  { w: 'يد', emoji: '✋' },
  { w: 'قمر', emoji: '🌙' },
  { w: 'دب', emoji: '🐻' },
];

function makeSpell(words = SPELL, alphabet = 'بتلمنكسرحجدفص', isEn = false) {
  const item = pickOne(words);
  const rawWord = isEn ? item.w.toUpperCase() : item.w;
  const letters = rawWord.split('');
  const alpha = isEn ? alphabet.toUpperCase() : alphabet;
  const pool = alpha.split('').filter((c) => !letters.includes(c));
  const tiles = shuffle([...letters, pickOne(pool)].map((c, i) => ({ key: `${c}-${i}`, c })));
  return { item, letters, tiles };
}

export function SpellActivity({ level, onStar, onComplete, onBack }) {
  const isEn = level && level.kind === 'enLetters';
  const TOTAL = 4;
  const [round, setRound] = useState(0);
  const [pos, setPos] = useState(0);
  const words = useMemo(() => spellPool(level) || SPELL, [level]);
  const alphabet = useMemo(() => spellAlphabet(level), [level]);
  const [data, setData] = useState(() => makeSpell(spellPool(level) || SPELL, spellAlphabet(level), isEn));
  const [used, setUsed] = useState([]);
  const [wrong, setWrong] = useState(null);
  const [flash, setFlash] = useState(false);
  const later = useSafeTimeout();

  const tap = (tile) => {
    if (flash || used.includes(tile.key)) return;
    if (tile.c !== data.letters[pos]) {
      playWrong();
      setWrong(tile.key);
      later(() => setWrong(null), 450);
      return;
    }
    const next = pos + 1;
    setPos(next);
    setUsed([...used, tile.key]);
    if (next < data.letters.length) return;
    setFlash(true);
    onStar();
    later(() => {
      setFlash(false);
      if (round + 1 >= TOTAL) {
        onComplete();
        return;
      }
      setRound(round + 1);
      setPos(0);
      setUsed([]);
      setData(makeSpell(words, alphabet, isEn));
    }, 820);
  };

  return (
    <ActivityShell title="هجّي الكلمة" emoji="🔤" step={round + 1} total={TOTAL} onBack={onBack}>
      <div className="brutal mb-4 bg-white p-4 text-center">
        <div className="text-6xl leading-none">{data.item.emoji}</div>
        <div className="mt-3 flex items-center justify-center gap-2" dir={isEn ? 'ltr' : 'rtl'}>
          {data.letters.map((c, i) => (
            <span
              key={`slot-${i}`}
              className={`flex h-14 w-12 items-center justify-center rounded-xl border-[3px] border-ink text-3xl font-black ${
                i < pos ? 'bg-leaf text-white' : 'bg-cream text-ink/25'
              }`}
            >
              {i < pos ? c : ''}
            </span>
          ))}
        </div>
      </div>

      <p className="mb-2 text-center text-base font-black text-ink/65">دوس على الحروف بالترتيب</p>
      <div className="grid grid-cols-4 gap-2.5">
        {data.tiles.map((tile) => (
          <button
            key={tile.key}
            type="button"
            onClick={() => tap(tile)}
            className={`brutal-btn py-3 text-3xl font-black ${
              wrong === tile.key
                ? 'bg-bubble text-white'
                : used.includes(tile.key)
                  ? 'bg-cream text-ink/25'
                  : 'bg-white'
            }`}
          >
            {tile.c}
          </button>
        ))}
      </div>
      <Toast kind={flash ? 'good' : null} text="كتبتها! ⭐" />
    </ActivityShell>
  );
}

/* ------------------------------------------------ 2) حرف وكلمة */

function makeWordPic(items, pool = LETTERS) {
  const eligible = items.filter((x) => !x.latin || (x.word && x.word.toUpperCase().startsWith(x.l.toUpperCase())));
  const target = pickOne(eligible.length ? eligible : items);
  const others = shuffle(pool.filter((x) => x.l !== target.l && x.word !== target.word)).slice(0, 2);
  const options = shuffle([
    { key: 'right', emoji: target.emoji, word: target.word, right: true },
    ...others.map((o, i) => ({ key: `d${i}`, emoji: o.emoji, word: o.word, right: false })),
  ]);
  return { target, options };
}

export function WordPicActivity({ level, onStar, onComplete, onBack }) {
  const items = useMemo(() => levelItems(level), [level]);
  const TOTAL = 4;
  const { round, data, flash, wrong, good, bad } = useQuiz(TOTAL, () => makeWordPic(items, letterPool(level)), onStar, onComplete);

  return (
    <ActivityShell title="حرف وكلمة" emoji="🖼️" step={round + 1} total={TOTAL} onBack={onBack}>
      <div className="brutal mb-4 flex items-center justify-center gap-4 bg-sun p-4">
        <span className="text-6xl font-black leading-none">{data.target.l}</span>
        <span className="text-lg font-black leading-tight">
          إيه اللي يبدأ
          <br />
          بحرف {data.target.l}؟
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2.5">
        {data.options.map((opt) => (
          <OptionCard
            key={opt.key}
            state={wrong === opt.key ? 'bad' : flash && opt.right ? 'good' : null}
            onClick={() => (opt.right ? good() : bad(opt.key))}
            className="flex-col py-3"
          >
            <span className="text-4xl leading-none">{opt.emoji}</span>
            <span className="mt-1 text-base font-black leading-tight">{opt.word}</span>
          </OptionCard>
        ))}
      </div>
      <Toast kind={flash ? 'good' : null} text="صح! ⭐" />
    </ActivityShell>
  );
}

/* ------------------------------------------------ 3) لوحة الأرقام */

function makeNumpad(items) {
  const pool = items.filter((x) => x.n >= 0 && x.n <= 9);
  const item = pool.length ? pickOne(pool) : NUMBERS[Math.floor(Math.random() * 10)];
  return { item };
}

export function NumberPadActivity({ level, onStar, onComplete, onBack }) {
  const items = useMemo(() => levelItems(level), [level]);
  const TOTAL = 4;
  const { round, data, flash, wrong, good, bad } = useQuiz(TOTAL, () => makeNumpad(items), onStar, onComplete);
  const keys = ['١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩', '٠'];

  return (
    <ActivityShell title="لوحة الأرقام" emoji="🔢" step={round + 1} total={TOTAL} onBack={onBack}>
      <div className="brutal mb-3 bg-aqua p-3 text-center text-white">
        <p className="text-sm font-black text-white/80">دوس على الرقم ده</p>
        <p className="text-5xl font-black leading-none">{arabicNumber(data.item.n)}</p>
        <p className="text-lg font-black text-white/90">{data.item.word}</p>
      </div>
      <div className="grid grid-cols-3 gap-2.5">
        {keys.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => (k === arabicNumber(data.item.n) ? good() : bad(k))}
            className={`brutal-btn py-4 text-3xl font-black ${
              wrong === k ? 'bg-bubble text-white' : 'bg-white'
            }`}
          >
            {k}
          </button>
        ))}
      </div>
      <Toast kind={flash ? 'good' : null} text="تمام! ⭐" />
    </ActivityShell>
  );
}

/* ------------------------------------------------ 4) بالونات الأرقام */

function makeBalloons() {
  const count = 3 + Math.floor(Math.random() * 6);
  return { count, options: numOptions(count, 10) };
}

export function BalloonsActivity({ level, onStar, onComplete, onBack }) {
  const isEn = level && level.kind === 'enNumbers';
  const fmt = (n) => (isEn ? String(n) : arabicNumber(n));
  const TOTAL = 4;
  const { round, data, flash, wrong, good, bad } = useQuiz(TOTAL, makeBalloons, onStar, onComplete);

  return (
    <ActivityShell title="بالونات الأرقام" emoji="🎈" step={round + 1} total={TOTAL} onBack={onBack}>
      <div className="brutal mb-4 bg-white p-4">
        <p className="mb-2 text-center text-base font-black text-ink/65">عد البالونات</p>
        <div className="flex flex-wrap items-center justify-center gap-1">
          {Array.from({ length: data.count }).map((_, i) => (
            <span key={`b${i}`} className="animate-float-up text-4xl leading-none">
              🎈
            </span>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2.5">
        {data.options.map((opt) => (
          <OptionCard
            key={opt.key}
            state={wrong === opt.key ? 'bad' : flash && opt.right ? 'good' : null}
            onClick={() => (opt.right ? good() : bad(opt.key))}
            className="py-5"
          >
            {fmt(opt.n)}
          </OptionCard>
        ))}
      </div>
      <Toast kind={flash ? 'good' : null} text="عدّيتهم صح! ⭐" />
    </ActivityShell>
  );
}

/* ------------------------------------------------ 5) الأرقام الناقصة */

function makeSeq() {
  const start = Math.floor(Math.random() * 8);
  const seq = [start, start + 1, start + 2, start + 3];
  const hole = 1 + Math.floor(Math.random() * 2);
  const missing = seq[hole];
  return { seq, hole, options: numOptions(missing, 20) };
}

export function SeqActivity({ onStar, onComplete, onBack }) {
  const TOTAL = 4;
  const { round, data, flash, wrong, good, bad } = useQuiz(TOTAL, makeSeq, onStar, onComplete);

  return (
    <ActivityShell title="الأرقام الناقصة" emoji="🪜" step={round + 1} total={TOTAL} onBack={onBack}>
      <p className="mb-3 text-center text-base font-black text-ink/65">كمّل السطر — مين الرقم الناقص؟</p>
      <div className="mb-4 flex items-center justify-center gap-2">
        {data.seq.map((n, i) => (
          <span
            key={`s${i}`}
            className={`flex h-16 w-14 items-center justify-center rounded-xl border-[3px] border-ink text-3xl font-black ${
              i === data.hole ? (flash ? 'bg-leaf text-white' : 'bg-sun') : 'bg-white'
            }`}
          >
            {i === data.hole ? (flash ? arabicNumber(n) : '؟') : arabicNumber(n)}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2.5">
        {data.options.map((opt) => (
          <OptionCard
            key={opt.key}
            state={wrong === opt.key ? 'bad' : flash && opt.right ? 'good' : null}
            onClick={() => (opt.right ? good() : bad(opt.key))}
            className="py-5"
          >
            {arabicNumber(opt.n)}
          </OptionCard>
        ))}
      </div>
      <Toast kind={flash ? 'good' : null} text="كمّلت السطر! ⭐" />
    </ActivityShell>
  );
}

/* ------------------------------------------------ 6) اجمع */

function makeAdd() {
  const a = 1 + Math.floor(Math.random() * 4);
  const b = 1 + Math.floor(Math.random() * 4);
  return { a, b, options: numOptions(a + b, 12) };
}

export function AddActivity({ onStar, onComplete, onBack }) {
  const TOTAL = 4;
  const { round, data, flash, wrong, good, bad } = useQuiz(TOTAL, makeAdd, onStar, onComplete);

  return (
    <ActivityShell title="اجمع" emoji="➕" step={round + 1} total={TOTAL} onBack={onBack}>
      <div className="brutal mb-4 bg-white p-4">
        <div className="flex flex-row-reverse items-center justify-center gap-2">
          <span className="flex flex-wrap items-center justify-center gap-0.5 text-3xl leading-none">
            {Array.from({ length: data.a }).map((_, i) => (
              <span key={`a${i}`}>🍎</span>
            ))}
          </span>
          <span className="text-3xl font-black">+</span>
          <span className="flex flex-wrap items-center justify-center gap-0.5 text-3xl leading-none">
            {Array.from({ length: data.b }).map((_, i) => (
              <span key={`b${i}`}>🍌</span>
            ))}
          </span>
          <span className="text-3xl font-black">=</span>
          <span className="text-3xl font-black text-ink/30">؟</span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2.5">
        {data.options.map((opt) => (
          <OptionCard
            key={opt.key}
            state={wrong === opt.key ? 'bad' : flash && opt.right ? 'good' : null}
            onClick={() => (opt.right ? good() : bad(opt.key))}
            className="py-5"
          >
            {arabicNumber(opt.n)}
          </OptionCard>
        ))}
      </div>
      <Toast kind={flash ? 'good' : null} text="مجموع صح! ⭐" />
    </ActivityShell>
  );
}

/* ------------------------------------------------ 7) مين أكتر؟ */

function makeMoreLess() {
  let a = 2 + Math.floor(Math.random() * 5);
  let b = 2 + Math.floor(Math.random() * 5);
  while (b === a) b = 2 + Math.floor(Math.random() * 5);
  const wantMore = Math.random() < 0.5;
  const right = wantMore ? Math.max(a, b) : Math.min(a, b);
  return { a, b, wantMore, right };
}

export function MoreLessActivity({ onStar, onComplete, onBack }) {
  const TOTAL = 4;
  const { round, data, flash, wrong, good, bad } = useQuiz(TOTAL, makeMoreLess, onStar, onComplete);

  const card = (n, side) => {
    const isRight = n === data.right;
    const tone = wrong === side ? 'bg-bubble text-white' : flash && isRight ? 'bg-leaf text-white' : 'bg-white';
    return (
      <button
        type="button"
        onClick={() => (isRight ? good() : bad(side))}
        className={`brutal-btn flex min-h-[7rem] flex-wrap items-center justify-center gap-1 p-3 ${tone}`}
      >
        {Array.from({ length: n }).map((_, i) => (
          <span key={`${side}${i}`} className="text-2xl leading-none">
            {side === 'a' ? '🍓' : '🐝'}
          </span>
        ))}
      </button>
    );
  };

  return (
    <ActivityShell title="مين أكتر؟" emoji="⚖️" step={round + 1} total={TOTAL} onBack={onBack}>
      <div className="brutal mb-4 bg-sun p-3 text-center text-lg font-black">
        دوس على اللي فيه {data.wantMore ? 'أكتر' : 'أقل'}
      </div>
      <div className="grid grid-cols-2 gap-3">
        {card(data.a, 'a')}
        {card(data.b, 'b')}
      </div>
      <Toast kind={flash ? 'good' : null} text="صح! ⭐" />
    </ActivityShell>
  );
}

/* ------------------------------------------------ 8) الأنماط */

const PATTERN_SETS = [
  ['🍎', '🍌', '🍇'],
  ['⭐', '🌙', '☀️'],
  ['🔴', '🔵', '🟡'],
  ['🐟', '🐙', '🦀'],
];

function makePattern() {
  const set = pickOne(PATTERN_SETS);
  const cycle = shuffle(set).slice(0, Math.random() < 0.5 ? 2 : 3);
  const shown = Array.from({ length: 4 }).map((_, i) => cycle[i % cycle.length]);
  const answer = cycle[4 % cycle.length];
  const options = shuffle(cycle).map((e, i) => ({ key: `p${i}`, emoji: e, right: e === answer }));
  return { shown, answer, options };
}

export function PatternActivity({ onStar, onComplete, onBack }) {
  const TOTAL = 4;
  const { round, data, flash, wrong, good, bad } = useQuiz(TOTAL, makePattern, onStar, onComplete);

  return (
    <ActivityShell title="الأنماط" emoji="🔁" step={round + 1} total={TOTAL} onBack={onBack}>
      <p className="mb-3 text-center text-base font-black text-ink/65">إيه اللي جاي بعد كده؟</p>
      <div className="brutal mb-4 flex items-center justify-center gap-2 bg-white p-4">
        {data.shown.map((e, i) => (
          <span key={`sh${i}`} className="text-4xl leading-none">
            {e}
          </span>
        ))}
        <span className="flex h-12 w-12 items-center justify-center rounded-xl border-[3px] border-ink bg-sun text-2xl font-black">
          ؟
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2.5">
        {data.options.map((opt) => (
          <OptionCard
            key={opt.key}
            state={wrong === opt.key ? 'bad' : flash && opt.right ? 'good' : null}
            onClick={() => (opt.right ? good() : bad(opt.key))}
            className="py-4"
          >
            <span className="text-4xl leading-none">{opt.emoji}</span>
          </OptionCard>
        ))}
      </div>
      <Toast kind={flash ? 'good' : null} text="كمّلت النمط! ⭐" />
    </ActivityShell>
  );
}

/* ------------------------------------------------ 9) الأشكال */

const SHAPES = [
  { key: 'circle', name: 'دايرة' },
  { key: 'square', name: 'مربع' },
  { key: 'triangle', name: 'مثلث' },
  { key: 'star', name: 'نجمة' },
  { key: 'heart', name: 'قلب' },
];

const SHAPE_FILL = { circle: '#FF6B6B', square: '#3E6FC4', triangle: '#FFD233', star: '#17A97C', heart: '#B4A4EE' };

function ShapeGlyph({ kind, size = 64 }) {
  const fill = SHAPE_FILL[kind];
  const common = { fill, stroke: '#14224A', strokeWidth: 6, strokeLinejoin: 'round' };
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      {kind === 'circle' && <circle cx="50" cy="50" r="40" {...common} />}
      {kind === 'square' && <rect x="12" y="12" width="76" height="76" rx="8" {...common} />}
      {kind === 'triangle' && <polygon points="50,10 92,88 8,88" {...common} />}
      {kind === 'star' && <polygon points="50,6 62,38 96,38 68,58 79,92 50,72 21,92 32,58 4,38 38,38" {...common} />}
      {kind === 'heart' && (
        <path d="M50 88 C10 60 10 26 32 20 C43 17 50 26 50 32 C50 26 57 17 68 20 C90 26 90 60 50 88 Z" {...common} />
      )}
    </svg>
  );
}

function makeShape() {
  const target = pickOne(SHAPES);
  const others = shuffle(SHAPES.filter((s) => s.key !== target.key)).slice(0, 3);
  const options = shuffle([
    { ...target, key2: 'right', right: true },
    ...others.map((s, i) => ({ ...s, key2: `o${i}`, right: false })),
  ]);
  return { target, options };
}

export function ShapesActivity({ onStar, onComplete, onBack }) {
  const TOTAL = 4;
  const { round, data, flash, wrong, good, bad } = useQuiz(TOTAL, makeShape, onStar, onComplete);

  return (
    <ActivityShell title="الأشكال" emoji="🔺" step={round + 1} total={TOTAL} onBack={onBack}>
      <div className="brutal mb-4 bg-sun p-3 text-center">
        <p className="text-sm font-black text-ink/60">دوس على</p>
        <p className="text-2xl font-black">{data.target.name}</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {data.options.map((opt) => (
          <button
            key={opt.key2}
            type="button"
            onClick={() => (opt.right ? good() : bad(opt.key2))}
            className={`brutal-btn flex items-center justify-center py-4 ${
              wrong === opt.key2 ? 'bg-bubble' : flash && opt.right ? 'bg-leaf' : 'bg-white'
            }`}
          >
            <ShapeGlyph kind={opt.key} />
          </button>
        ))}
      </div>
      <Toast kind={flash ? 'good' : null} text="شكل صح! ⭐" />
    </ActivityShell>
  );
}

/* ------------------------------------------------ 10) لاقي اللون */

const COLORS = [
  { name: 'أحمر', bg: 'bg-bubble' },
  { name: 'أزرق', bg: 'bg-aqua' },
  { name: 'أصفر', bg: 'bg-sun' },
  { name: 'أخضر', bg: 'bg-leaf' },
  { name: 'برتقالي', bg: 'bg-tangerine' },
  { name: 'بنفسجي', bg: 'bg-grape' },
];

function makeFindColor() {
  const target = pickOne(COLORS);
  const others = shuffle(COLORS.filter((c) => c.name !== target.name));
  const cells = [];
  for (let i = 0; i < 4; i += 1) cells.push({ key: `t${i}`, hit: true, bg: target.bg });
  for (let i = 0; i < 8; i += 1) cells.push({ key: `f${i}`, hit: false, bg: others[i % others.length].bg });
  return { target, cells: shuffle(cells) };
}

export function FindColorActivity({ onStar, onComplete, onBack }) {
  const TOTAL = 3;
  const [round, setRound] = useState(0);
  const [data, setData] = useState(makeFindColor);
  const [found, setFound] = useState([]);
  const [wrong, setWrong] = useState(null);
  const [flash, setFlash] = useState(false);
  const later = useSafeTimeout();

  const tap = (cell) => {
    if (flash) return;
    if (!cell.hit) {
      playWrong();
      setWrong(cell.key);
      later(() => setWrong(null), 450);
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
          setData(makeFindColor());
        }
      }, 820);
    }
  };

  return (
    <ActivityShell title="لاقي اللون" emoji="🎨" step={round + 1} total={TOTAL} onBack={onBack}>
      <div className="brutal mb-4 flex items-center justify-center gap-3 bg-white p-3">
        <span className={`h-10 w-10 rounded-full border-[3px] border-ink ${data.target.bg}`} />
        <span className="text-lg font-black">
          لاقي كل {data.target.name}
          <br />
          <span className="text-sm font-bold text-ink/60">لقيت {arabicNumber(found.length)} من ٤</span>
        </span>
      </div>
      <div className="grid grid-cols-4 gap-2.5">
        {data.cells.map((cell) => (
          <button
            key={cell.key}
            type="button"
            onClick={() => tap(cell)}
            className={`aspect-square rounded-xl border-[3px] border-ink shadow-hardsm transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
              found.includes(cell.key) ? 'bg-white ring-4 ring-inset ring-leaf' : cell.bg
            } ${wrong === cell.key ? 'animate-shake' : ''}`}
          >
            {found.includes(cell.key) ? <span className="text-2xl">✓</span> : null}
          </button>
        ))}
      </div>
      <Toast kind={flash ? 'good' : null} text="لقيتهم كلهم! ⭐" />
    </ActivityShell>
  );
}

/* ------------------------------------------------ 11) الكبير والصغير */

const SIZE_EMOJI = ['🐘', '🐟', '🎈', '🌟', '🐢', '🦋'];

function makeSize() {
  const emoji = pickOne(SIZE_EMOJI);
  const sizes = shuffle([2, 5, 8]);
  const wantBig = Math.random() < 0.5;
  const rightIndex = wantBig ? sizes.indexOf(Math.max(...sizes)) : sizes.indexOf(Math.min(...sizes));
  return { emoji, sizes, wantBig, rightIndex };
}

export function SizeCompareActivity({ onStar, onComplete, onBack }) {
  const TOTAL = 4;
  const { round, data, flash, wrong, good, bad } = useQuiz(TOTAL, makeSize, onStar, onComplete);
  const sizeClass = { 2: 'text-3xl', 5: 'text-6xl', 8: 'text-8xl' };

  return (
    <ActivityShell title="الكبير والصغير" emoji="📏" step={round + 1} total={TOTAL} onBack={onBack}>
      <div className="brutal mb-4 bg-sun p-3 text-center text-lg font-black">
        دوس على الشكل {data.wantBig ? 'الكبير' : 'الصغير'}
      </div>
      <div className="flex items-end justify-center gap-3">
        {data.sizes.map((s, i) => (
          <button
            key={`sz${i}`}
            type="button"
            onClick={() => (i === data.rightIndex ? good() : bad(`sz${i}`))}
            className={`brutal-btn flex min-h-[7.5rem] flex-1 items-end justify-center pb-3 ${
              wrong === `sz${i}` ? 'bg-bubble' : flash && i === data.rightIndex ? 'bg-leaf' : 'bg-white'
            }`}
          >
            <span className={`${sizeClass[s]} leading-none`}>{data.emoji}</span>
          </button>
        ))}
      </div>
      <Toast kind={flash ? 'good' : null} text="صح! ⭐" />
    </ActivityShell>
  );
}

/* ------------------------------------------------ 12) إيه الناقص؟ */

/* نمط متكرر (٢ أو ٣ عناصر) والخانة المخفية بتتحل من النمط نفسه، مش تخمين.
   كل العناصر من عيلة واحدة (فواكه مع فواكه، عربيات مع عربيات) عشان الطفل
   يستنتج بالقاعدة مش بالشكل. */

const PATTERN_FAMILIES = [
  ['🍎', '🍌', '🍇', '🍋', '🍉', '🍓', '🍊', '🍐'],
  ['🦁', '🐴', '🐑', '🐘', '🦒', '🐸', '🐔', '🐟', '🐝', '🦊'],
  ['🚗', '✈️', '🚕', '🚌', '🚲', '🚂', '🚀', '🚢'],
  ['🎈', '🧸', '🪀', '⚽', '🎮', '🪁', '📖', '✏️'],
  ['🌹', '🌻', '🌷', '🌼', '🌵', '🌳', '🍀'],
];

function makePatternRow(period, length) {
  const family = pickOne(PATTERN_FAMILIES);
  const cycle = shuffle(family).slice(0, period);
  const seq = Array.from({ length }, (_, i) => cycle[i % period]);
  /* الخانة المخفية لازم يكون عنصرها ظاهر في مكان تاني، وإلا يبقى فيه أكتر من إجابة صح */
  const holes = [];
  for (let i = 1; i < length - 1; i += 1) {
    if (seq.filter((e, j) => j !== i && e === seq[i]).length > 0) holes.push(i);
  }
  if (!holes.length) return null;
  const hole = pickOne(holes);
  const answer = seq[hole];
  const others = shuffle(family.filter((e) => !cycle.includes(e))).slice(0, 2);
  const options = shuffle([answer, ...others].map((e, i) => ({ key: `m${i}`, emoji: e, right: e === answer })));
  return { seq, hole, answer, options };
}

function makeMissing() {
  for (let attempt = 0; attempt < 12; attempt += 1) {
    const period = Math.random() < 0.6 ? 2 : 3;
    const length = period === 3 ? 5 : Math.random() < 0.5 ? 4 : 5;
    const round = makePatternRow(period, length);
    if (round) return round;
  }
  return makePatternRow(2, 4);
}

export function MissingActivity({ onStar, onComplete, onBack }) {
  const TOTAL = 4;
  const { round, data, flash, wrong, good, bad } = useQuiz(TOTAL, makeMissing, onStar, onComplete);

  return (
    <ActivityShell title="إيه الناقص؟" emoji="❓" step={round + 1} total={TOTAL} onBack={onBack}>
      <p className="mb-3 text-center text-base font-black text-ink/65">كمّل النمط — إيه اللي ناقص؟</p>
      <div className="brutal mb-4 flex items-center justify-center gap-2 bg-white p-4">
        {data.seq.map((e, i) => (
          <span
            key={`ms${i}`}
            className={`flex h-14 w-12 items-center justify-center rounded-xl border-[3px] border-ink text-3xl ${
              i === data.hole ? (flash ? 'bg-leaf' : 'bg-sun') : 'bg-cream'
            }`}
          >
            {i === data.hole ? (flash ? e : '❓') : e}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2.5">
        {data.options.map((opt) => (
          <OptionCard
            key={opt.key}
            state={wrong === opt.key ? 'bad' : flash && opt.right ? 'good' : null}
            onClick={() => (opt.right ? good() : bad(opt.key))}
            className="py-4"
          >
            <span className="text-4xl leading-none">{opt.emoji}</span>
          </OptionCard>
        ))}
      </div>
      <Toast kind={flash ? 'good' : null} text="كمّلت النمط! ⭐" />
    </ActivityShell>
  );
}

/* ------------------------------------------------ 13) اكتب الرقم */

export function NumTraceActivity({ level, onStar, onComplete, onBack }) {
  const isEn = level && level.kind === 'enNumbers';
  const items = useMemo(() => {
    const pool = levelItems(level).filter((x) => x && typeof x.n === 'number');
    const list = pool.length ? pool : NUMBERS.slice(0, 6);
    return list.slice(0, 3).map((x) => ({
      n: x.n,
      word: x.word,
      l: isEn ? String(x.n) : arabicNumber(x.n),
      latin: isEn,
      audio: x.audio,
    }));
  }, [level, isEn]);
  const [index, setIndex] = useState(0);
  const [flash, setFlash] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const later = useSafeTimeout();
  const item = items[index];

  const handleDone = () => {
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
    }, 900);
  };

  return (
    <ActivityShell title={`اكتب رقم ${item.word}`} emoji="✏️" step={index + 1} total={items.length} onBack={onBack}>
      <p className="mb-3 text-lg font-black text-ink/70">ارسم الرقم بصباعك على الشاشة 👇</p>
      <TraceBoard letter={item} onDone={handleDone} resetKey={resetKey} />
      <Toast kind={flash ? 'good' : null} text="برافو! ⭐" />
    </ActivityShell>
  );
}
