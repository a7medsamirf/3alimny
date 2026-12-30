'use client';

/* «الحرف فين؟»: كلمة واحدة والحرف المطلوب متعلّم عليه، والطفل يقول الحرف
   في أول الكلمة ولا وسطها ولا آخرها.

   العلامة بتترسم ورا الحرف جوه نفس سطر الكلمة، مش بنقسّم الكلمة لقطع:
   التقسيم بيكسر اتصال الحروف في العربي ويطلّع الحرف في شكل منفصل عن اللي
   جنبه، والطفل لازم يشوف الحرف بشكله الحقيقي في الكلمة. */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { LETTERS, levelItems, letterPositions, shuffle, stripDiacritics } from '@/data/curriculum';
import { ActivityShell, Toast } from '@/components/ui';
import { clipUrl, playFile, playPraise, playWrong } from '@/lib/audio';
import { useSafeTimeout } from '@/hooks/useSafeTimeout';
import { useEnVoice } from '@/features/english/EnglishScreens';

const ROUNDS = 6;

const POSITIONS = [
  { key: 'first', label: 'أول الكلمة' },
  { key: 'middle', label: 'وسط الكلمة' },
  { key: 'last', label: 'آخر الكلمة' },
];

const LABEL = { first: 'أول الكلمة', middle: 'وسط الكلمة', last: 'آخر الكلمة' };

const DIACRITICS = /[\u064B-\u065F\u0670\u06D6-\u06ED]/;

/* مكان الحرف جوه الكلمة: بنعدّ الحروف من غير التشكيل، فأول واحد في العدّة
   هو أول الكلمة وآخر واحد هو آخرها، والباقي وسطها. نهاية الحرف بتيجي عند
   أول حرف بعده، فالتشكيل اللي عليه بيفضل معاه. */
function letterSpan(word, letterChar) {
  const chars = Array.from(word);
  const base = [];
  chars.forEach((ch, i) => {
    if (!DIACRITICS.test(ch)) base.push(i);
  });
  const at = base.findIndex((i) => chars[i] === letterChar);
  if (at < 0) return null;
  return {
    start: base[at],
    end: at + 1 < base.length ? base[at + 1] : chars.length,
  };
}

function makeRounds(level) {
  const buckets = { first: [], middle: [], last: [] };
  levelItems(level).forEach((letter) => {
    letterPositions(letter).forEach((entry) => {
      const span = letterSpan(entry.word, letter.l);
      if (!span) return;
      buckets[entry.pos].push({
        key: `${letter.id}-${entry.pos}`,
        letter,
        word: entry.word,
        pos: entry.pos,
        span,
      });
    });
  });
  Object.keys(buckets).forEach((pos) => {
    buckets[pos] = shuffle(buckets[pos]);
  });
  /* الأوضاع التلاتة بالتبادل: لو سابنا الاختيار للخلط ممكن الطفل ياخد ست
     كلمات كلها «أول الكلمة» ويجاوب بنفس الزرار من غير ما يفكر. */
  const rounds = [];
  while (rounds.length < ROUNDS) {
    const before = rounds.length;
    POSITIONS.forEach((p) => {
      if (rounds.length < ROUNDS && buckets[p.key].length) rounds.push(buckets[p.key].pop());
    });
    if (rounds.length === before) break;
  }
  return shuffle(rounds);
}

/* الكلمة كاملة في سطر واحد، والعلامة مستطيل بيتحسب مكانه من الحرف نفسه
   (Range على نص الكلمة) — فالخط بيفضل زي ما هو والحرف مش بيتقطّع. */
function PositionWord({ word, span }) {
  const wrapRef = useRef(null);
  const textRef = useRef(null);
  const [box, setBox] = useState(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const el = textRef.current;
    if (!wrap || !el) return undefined;
    let alive = true;

    const measure = () => {
      if (!alive) return;
      const node = el.firstChild;
      if (!node || node.nodeType !== 3) {
        setBox(null);
        return;
      }
      try {
        const range = document.createRange();
        range.setStart(node, span.start);
        range.setEnd(node, span.end);
        const rects = range.getClientRects();
        const base = wrap.getBoundingClientRect();
        if (!rects || !rects.length || !base.width) {
          setBox(null);
          return;
        }
        let left = Infinity;
        let top = Infinity;
        let right = -Infinity;
        let bottom = -Infinity;
        for (let i = 0; i < rects.length; i += 1) {
          const r = rects[i];
          if (!r.width && !r.height) continue;
          left = Math.min(left, r.left);
          top = Math.min(top, r.top);
          right = Math.max(right, r.right);
          bottom = Math.max(bottom, r.bottom);
        }
        if (left === Infinity) {
          setBox(null);
          return;
        }
        setBox({
          left: left - base.left,
          top: top - base.top,
          width: right - left,
          height: bottom - top,
        });
      } catch (e) {
        setBox(null);
      }
    };

    measure();
    const raf = requestAnimationFrame(measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure).catch(() => {});
    window.addEventListener('resize', measure);
    let observer = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(measure);
      observer.observe(wrap);
    }
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', measure);
      if (observer) observer.disconnect();
    };
  }, [word, span]);

  return (
    <span ref={wrapRef} className="relative inline-flex items-center">
      {box ? (
        <span
          aria-hidden="true"
          className="absolute inset-y-0 rounded-md bg-sun"
          style={{ left: box.left - 3, width: box.width + 6 }}
        />
      ) : null}
      <span ref={textRef} className="relative block py-1 text-5xl font-black leading-[1.2]">
        {word}
      </span>
    </span>
  );
}

/* مربعات صغيرة بتوضّح المكان: في العربي أول الكلمة على اليمين، فالمربع
   الأول هو أول الكلمة. الطفل يقدر يجاوب من غير ما يقرأ. */
function PosDots({ pos }) {
  const at = pos === 'first' ? 0 : pos === 'middle' ? 1 : 2;
  return (
    <span className="flex shrink-0 items-center gap-1" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={`h-4 w-4 rounded-[5px] border-[2px] border-ink ${i === at ? 'bg-ink' : 'bg-white'}`}
        />
      ))}
    </span>
  );
}

export function PositionActivity({ level, onStar, onComplete, onBack }) {
  const rounds = useMemo(() => makeRounds(level), [level]);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState('idle');
  const [wrongPos, setWrongPos] = useState(null);
  const [triedWrong, setTriedWrong] = useState(false);
  const later = useSafeTimeout();

  const round = rounds[index];
  const last = !round || index + 1 >= rounds.length;

  /* كلمة من المنهج نفسها: بنستخدم ملفها المسجّل. كلمة جديدة ملهاش ملف:
     بنستخدم البديل الموجود في التطبيق — نطق الجهاز بالعربي. */
  const wordClip = useMemo(() => {
    if (!round) return null;
    const letter = LETTERS.find((x) => x.id === round.letter.id);
    if (!letter || !letter.wordAudio) return null;
    return stripDiacritics(letter.word) === stripDiacritics(round.word) ? letter.wordAudio : null;
  }, [round]);

  const wordVoice = useEnVoice(wordClip || `position/${round ? round.key : 'none'}`, round ? round.word : '');

  const playLetter = useCallback(() => {
    if (round && round.letter.audio) playFile(clipUrl(round.letter.audio));
  }, [round]);

  useEffect(() => {
    if (!round) return undefined;
    const id = later(playLetter, 420);
    return () => clearTimeout(id);
  }, [round, playLetter, later]);

  const nextRound = () => {
    if (last) {
      onComplete();
      return;
    }
    setPhase('idle');
    setWrongPos(null);
    setTriedWrong(false);
    setIndex(index + 1);
  };

  const tap = (pos) => {
    if (!round || phase !== 'idle') return;
    if (pos === round.pos) {
      setPhase('good');
      if (triedWrong) playPraise();
      else onStar();
      later(nextRound, 950);
      return;
    }
    playWrong();
    setTriedWrong(true);
    setWrongPos(pos);
    setPhase('wrong');
    /* الغلط الهادي الأول، وبعده الإجابة الصح بتظهر لوحدها قبل ما نكمّل */
    later(() => setPhase('reveal'), 650);
    later(nextRound, 2100);
  };

  if (!round) {
    return (
      <ActivityShell title="الحرف فين؟" emoji="📍" onBack={onBack}>
        <p className="text-lg font-black text-ink/70">مفيش كلمات جاهزة للحروف دي</p>
      </ActivityShell>
    );
  }

  const toast =
    phase === 'good'
      ? { kind: 'good', text: 'برافو! ⭐' }
      : phase === 'reveal'
        ? { kind: 'wrong', text: `الحرف في ${LABEL[round.pos]}` }
        : null;

  return (
    <ActivityShell
      title="الحرف فين؟"
      emoji="📍"
      step={index + 1}
      total={rounds.length}
      onBack={onBack}
    >
      <p className="mb-2 text-base font-black text-ink/70">الحرف ده فين في الكلمة؟ 👇</p>

      <button
        type="button"
        onClick={playLetter}
        className="brutal-btn relative mb-2.5 flex w-full items-center justify-center bg-sun py-1"
      >
        <span className="block text-5xl font-black leading-[1.3]">{round.letter.l}</span>
        <span className="pill absolute bottom-1.5 left-1.5 bg-white text-[0.68rem]">🔊 دوس تسمع</span>
      </button>

      <button
        type="button"
        onClick={wordVoice.say}
        className="brutal-btn relative mb-3 flex w-full items-center justify-center bg-white px-10 py-2"
      >
        <PositionWord word={round.word} span={round.span} />
        <span
          aria-hidden="true"
          className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-ink bg-cream text-sm"
        >
          🔊
        </span>
      </button>

      <div className="flex flex-col gap-2">
        {POSITIONS.map((p) => {
          const right = (phase === 'good' || phase === 'reveal') && p.key === round.pos;
          const wrong = wrongPos === p.key;
          return (
            <button
              key={p.key}
              type="button"
              onClick={() => tap(p.key)}
              className={`brutal-btn flex min-h-[64px] items-center justify-between gap-3 px-4 py-2 ${
                right ? 'bg-leaf text-white' : wrong ? 'bg-bubble text-white' : 'bg-white'
              } ${wrong ? 'animate-shake' : ''}`}
            >
              <span className="text-2xl font-black">{p.label}</span>
              <PosDots pos={p.key} />
            </button>
          );
        })}
      </div>

      <Toast kind={toast ? toast.kind : null} text={toast ? toast.text : ''} />
    </ActivityShell>
  );
}
