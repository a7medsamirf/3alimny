'use client';

/* شاشات مسار الإنجليزي: الحروف A-Z، الأرقام ١-٢٠، والكلمات الأولى.
   نفس ستايل علّمني: كروت سميكة، إيموجي هو الرسم، صوت على كل حاجة. */

import { useCallback, useEffect, useState } from 'react';
import { ACTIVITIES, LEVELS, arabicNumber } from '@/data/curriculum';
import {
  EN_LETTERS,
  EN_LETTER_GAMES,
  EN_NUMBER_GAMES,
  EN_NUMBERS,
  EN_WORD_GROUPS,
  EN_WORDS,
  enLetterSpeech,
  enNameSpeech,
  enSoundSpeech,
} from '@/data/english';
import { isMuted, playFile, playSequence, stopVoice } from '@/lib/audio';
import { BackButton, ScreenShell, SectionTitle } from '@/components/ui';
import { letterTint } from '@/config/constants';
import { Mascot } from '@/components/Mascot';
import { PathTile } from '@/features/home/HomeScreen';
import { TraceBoard } from '@/features/games/activities';
import { AppleArt, FeatureTile, GamepadArt, NumberOneArt, OwlArt, SparkleBadge } from '@/components/BrandArt';
import { Icon } from '@/components/icons';
/* الحروف اللي اتسمعت — محفوظة على الجهاز عشان شريط التقدم يفضل زي ما هو */
const HEARD_KEY = '3alimny-english-heard-v1';

export function useHeardLetters() {
  const [heard, setHeard] = useState({});

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(HEARD_KEY);
      if (raw) setHeard(JSON.parse(raw) || {});
    } catch (e) {
      /* التخزين مقفول: نكمل في الذاكرة */
    }
  }, []);

  const markHeard = useCallback((id) => {
    setHeard((prev) => {
      if (prev[id]) return prev;
      const next = { ...prev, [id]: true };
      try {
        window.localStorage.setItem(HEARD_KEY, JSON.stringify(next));
      } catch (e) {
        /* ignore */
      }
      return next;
    });
  }, []);

  const count = Object.keys(heard).length;
  return { heard, markHeard, count };
}

/* زرار صوت إنجليزي: بيشوف الأول لو الملف المسجّل موجود فعلًا (من precache.json)
   فمفيش طلبات 404 في الكونسول، ولو لسه مش متسجّل بينطق بصوت الجهاز عشان القسم يبقى بيتكلم. */

let audioSetPromise = null;

function loadAudioSet() {
  if (!audioSetPromise) {
    audioSetPromise = fetch('/precache.json')
      .then((res) => res.json())
      .then((data) => new Set((data.audio || []).map((x) => String(x))))
      .catch(() => new Set());
  }
  return audioSetPromise;
}

function speakText(text) {
  if (isMuted() || typeof window === 'undefined' || !window.speechSynthesis) return;
  try {
    stopVoice();
    const u = new window.SpeechSynthesisUtterance(text || '');
    u.lang = 'en-US';
    u.rate = 0.82;
    u.pitch = 1.05;
    window.speechSynthesis.speak(u);
  } catch (e) {
    /* الصوت ما ينفعش يكسر الشاشة */
  }
}

/* تعليمات الواجهة المصرية: نفس فكرة الأصوات — ملف لو متسجل، ونطق الجهاز لو لسه.
   المسارات جاهزة في المانيفست (en/ui/…). */
export function useEnVoice(name, text) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    loadAudioSet().then((set) => {
      if (alive) setReady(set.has(`/audio/${name}.mp3`));
    });
    return () => {
      alive = false;
    };
  }, [name]);

  const say = useCallback(async () => {
    if (isMuted()) return;
    const set = await loadAudioSet();
    if (set.has(`/audio/${name}.mp3`)) {
      playFile(`/audio/${name}.mp3`);
      return;
    }
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    try {
      stopVoice();
      const u = new window.SpeechSynthesisUtterance(text || '');
      u.lang = 'ar-EG';
      u.rate = 0.9;
      window.speechSynthesis.speak(u);
    } catch (e) {
      /* الصوت ما ينفعش يكسر الشاشة */
    }
  }, [name, text]);

  return { say, ready };
}

export function useEnSpeaker(name, text) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    loadAudioSet().then((set) => {
      if (alive) setReady(set.has(`/audio/${name}.mp3`));
    });
    return () => {
      alive = false;
    };
  }, [name]);

  const speak = useCallback(async () => {
    const set = await loadAudioSet();
    if (set.has(`/audio/${name}.mp3`)) {
      playFile(`/audio/${name}.mp3`);
      return;
    }
    speakText(text);
  }, [name, text]);

  return { speak, ready };
}

export function EnSpeakerButton({ name, text, label = 'اسمع الصوت', tone = 'bg-sun', big = false }) {
  const { speak, ready } = useEnSpeaker(name, text);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    let alive = true;
    loadAudioSet().then(() => {
      if (alive) setChecked(true);
    });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <button
      type="button"
      onClick={speak}
      className={`brutal-btn flex items-center justify-center gap-2 ${tone} ${
        big ? 'w-full px-4 py-3.5 text-lg' : 'px-3.5 py-2 text-sm'
      } font-black`}
    >
      <span aria-hidden="true">🔊</span>
      <span>{label}</span>
      {!checked || ready ? null : <span className="text-[0.6rem] font-bold opacity-60">تجريبي</span>}
    </button>
  );
}

/* كروت ألعاب الحرف الملوّنة: نفس ترتيب الألوان المرح في التصميم المرجعي */
const EN_GAME_TINTS = [
  'bg-sun',
  'bg-[#FF9F8F]',
  'bg-[#C7B6F5]',
  'bg-[#7BC7F7]',
  'bg-[#48C78E]',
  'bg-[#FFA44D]',
];

function EnGameButtons({ list, onPlay }) {
  return (
    <div className="grid grid-cols-2 gap-2.5">
      {list.map((key, i) => {
        const game = ACTIVITIES[key];
        if (!game) return null;
        return (
          <button
            key={key}
            type="button"
            onClick={() => onPlay(key)}
            className={`brutal-btn flex min-h-[4.3rem] items-center gap-2.5 px-3 py-2.5 text-right ${
              EN_GAME_TINTS[i % EN_GAME_TINTS.length]
            }`}
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-[2.5px] border-ink bg-white text-xl shadow-hardsm">
              {game.emoji}
            </span>
            <span className="min-w-0 flex-1 text-[0.86rem] font-black leading-tight text-ink">
              {game.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* شريحة صوت صغيرة داخل كارت الحرف (صوته / اسمه / الكلمة) */
function AudioChip({ name, text, emoji, label, value }) {
  const { speak } = useEnSpeaker(name, text);
  return (
    <button
      type="button"
      onClick={speak}
      className="flex min-w-0 flex-1 items-center justify-center gap-1 rounded-full border-[2px] border-ink/80 bg-cream px-2 py-1.5 text-[0.65rem] font-black leading-none text-ink transition-transform active:scale-95"
    >
      <span aria-hidden="true">{emoji}</span>
      <span className="truncate">{label}</span>
      <span dir="ltr" className="hidden text-[0.6rem] font-bold text-ink/60 sm:inline">
        [{value}]
      </span>
    </button>
  );
}

/* زرار الصوت الكامل مع شكل موجات صوتية أنيق */
const WAVE_BARS = [8, 16, 12, 22, 14, 24, 10, 18, 13, 20, 8, 14];

function FullAudioBar({ name, text }) {
  const { speak } = useEnSpeaker(name, text);
  return (
    <button
      type="button"
      onClick={speak}
      className="flex w-full items-center justify-between gap-3 rounded-2xl border-[2.5px] border-ink bg-cream px-4 py-2.5 text-ink shadow-hardsm transition-transform active:translate-y-[1px]"
    >
      <span className="flex items-center gap-2 text-sm font-black">
        <span aria-hidden="true">🔊</span>
        <span>اسمع الحرف والكلمة</span>
      </span>
      <span className="flex items-center gap-[3px]" aria-hidden="true">
        {WAVE_BARS.map((h, i) => (
          <span
            key={i}
            className="w-[3px] rounded-full bg-aqua/75"
            style={{ height: `${h}px` }}
          />
        ))}
      </span>
    </button>
  );
}

function HeardBar({ count, total = EN_LETTERS.length }) {
  const pct = Math.round((count / total) * 100);
  return (
    <div className="mb-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-black text-ink/60">
          سمعت {arabicNumber(count)} من {arabicNumber(total)} حرف
        </p>
        <span className="pill bg-sun text-[0.62rem]">⭐ كمّل</span>
      </div>
      <div className="mt-1 h-3.5 overflow-hidden rounded-full border-[3px] border-ink bg-white">
        <div className="h-full bg-leaf" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------- قسم الإنجليزي */

export function EnglishScreen({ onLetters, onNumbers, onWords, onPath, onBack, heardCount = 0 }) {
  const totalLetters = EN_LETTERS.length;
  const pct = Math.max(0, Math.min(100, Math.round((heardCount / totalLetters) * 100)));

  const tiles = [
    {
      key: 'letters',
      color: 'bg-[#FF5A65]',
      art: <span dir="ltr" className="tracking-tight">Aa</span>,
      title: 'الحروف',
      sub: `${arabicNumber(totalLetters)} حرف مع الأصوات`,
      tag: <span dir="ltr">A-Z</span>,
      onClick: onLetters,
    },
    {
      key: 'numbers',
      color: 'bg-[#2563EB]',
      art: <NumberOneArt />,
      title: 'الأرقام',
      sub: `من ١ إلى ${arabicNumber(EN_NUMBERS.length)} مع العدّ`,
      tag: <span dir="ltr">1-20</span>,
      onClick: onNumbers,
    },
    {
      key: 'words',
      color: 'bg-[#10B981]',
      art: <AppleArt />,
      title: 'كلمات أولى',
      sub: '٤ مجموعات بالصوت والصورة',
      tag: 'كلمات',
      onClick: onWords,
    },
    {
      key: 'games',
      color: 'bg-[#FFD43B]',
      art: <GamepadArt />,
      title: 'ألعاب إنجليزي',
      sub: 'ألعاب ممتعة وتحديات',
      tag: 'ألعاب',
      onClick: onLetters,
    },
  ];

  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="section-title text-2xl">English</h2>
          <p className="section-sub">حروف وأرقام وكلمات — بترتيب إنجليزي</p>
        </div>
        <BackButton onClick={onBack} />
      </div>

      {/* بانر البداية بتدرّج أزرق + شريط التقدّم + البومة المرسومة */}
      <div className="brutal relative overflow-hidden rounded-[24px] bg-gradient-to-b from-[#4C98F7] to-[#2F75E6] px-4 pt-4 pb-0 text-white">
        <div className="flex items-start gap-3">
          <SparkleBadge>
            <span dir="ltr">Aa</span>
          </SparkleBadge>
          <div className="min-w-0 flex-1 pt-0.5">
            <p className="text-[1.35rem] font-black leading-tight">يلا نتعلّم إنجليزي!</p>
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
          <span>أنا بومة علّمني — يلا نتعلّم إنجليزي!</span>
        </div>
      </div>

      {/* شبكة الأقسام الأربعة (2x2) */}
      <div className="grid grid-cols-2 gap-3">
        {tiles.map(({ key, ...tile }) => (
          <FeatureTile key={key} {...tile} />
        ))}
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
          <button className="flex shrink-0 whitespace-nowrap rounded-full border-[2.5px] border-ink bg-white px-3.5 py-1.5 text-xs font-black text-ink shadow-hardsm">
            ابدأ
          </button>
        </button>
      ) : null}
    </ScreenShell>
  );
}

/* --------------------------------------------------------------- الحروف */

export function EnLettersScreen({ onPick, onBack, heard = {}, onHear }) {
  const intro = useEnVoice('en/ui/tap-letter', 'دوس على أي حرف تسمع صوته');

  useEffect(() => {
    const timer = setTimeout(intro.say, 700);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="section-title">الحروف الإنجليزية</h2>
          <p className="section-sub">{arabicNumber(EN_LETTERS.length)} حرف إنجليزي بترتيب الأبجدية</p>
        </div>
        <BackButton onClick={onBack} />
      </div>

      <HeardBar count={Object.keys(heard).length} />

      <div className="mb-2.5">
        <Mascot mood="happy" line="دوس على أي حرف تسمع صوته وتشوف صورته" />
      </div>

      <div className="grid grid-cols-4 gap-2.5" dir="ltr">
        {EN_LETTERS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              if (onHear) onHear(item.id);
              onPick(item.id);
            }}
            className="letter-tile"
            style={{ backgroundColor: letterTint(i) }}
          >
            {heard[item.id] ? (
              <span className="absolute right-1.5 top-1.5 text-[0.7rem] leading-none">⭐</span>
            ) : null}
            <span className="letter-tile-art">
              {item.upper}
              {item.lower}
            </span>
            <span className="letter-tile-emoji">{item.emoji}</span>
          </button>
        ))}
      </div>

      <p className="mt-3 text-center text-xs font-bold text-ink/55">دوس على أي حرف تسمع صوته وتشوف صورته 👆</p>
    </ScreenShell>
  );
}

export function EnLetterScreen({ letterId, onStep, onPlay, onBack, onStar, onTrace, heard = {}, onHear }) {
  const item = EN_LETTERS[letterId - 1] || EN_LETTERS[0];
  const prevItem = letterId > 1 ? EN_LETTERS[letterId - 2] : null;
  const nextItem = letterId < EN_LETTERS.length ? EN_LETTERS[letterId] : null;
  const tintHex = letterTint(item.id - 1);
  const { speak } = useEnSpeaker(item.audio, enLetterSpeech(item));

  useEffect(() => {
    let alive = true;
    const timer = setTimeout(async () => {
      if (!alive) return;
      if (onHear) onHear(item.id);
      const set = await loadAudioSet();
      if (!alive) return;
      const letterSrc = `/audio/${item.audio}.mp3`;
      if (set.has(letterSrc)) {
        playSequence([letterSrc]);
      } else {
        speak();
      }
    }, 380);
    return () => {
      alive = false;
      clearTimeout(timer);
      stopVoice();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.id]);

  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="section-title text-2xl">حرف {item.upper}</h2>
          <p className="section-sub">
            {arabicNumber(item.id)} من {arabicNumber(EN_LETTERS.length)} حرف
            {heard[item.id] ? ' · سمعته ✓' : ''}
          </p>
        </div>
        <BackButton onClick={onBack} />
      </div>

      {/* كارت الحرف الموحّد: فوق ملوّن بالحرف والصورة، وتحت الكلمة + بار الصوت + ٣ شرائح سريعة */}
      <div className="brutal overflow-hidden rounded-[22px] bg-white p-0">
        <div className="flex items-center justify-between gap-2 px-5 py-4" style={{ backgroundColor: tintHex }}>
          <span className="text-[4.6rem] font-black leading-none text-white drop-shadow-sm" dir="ltr">
            {item.upper}
            <span className="text-[3.7rem]">{item.lower}</span>
          </span>
          <span className="text-[4.2rem] leading-none">{item.emoji}</span>
        </div>

        <div className="px-4 py-3.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[1.7rem] font-black leading-tight text-ink" dir="ltr">
                {item.word}
              </p>
              <p className="mt-0.5 text-sm font-bold text-ink/65">
                {item.wordAr} — نطقها: {item.pron}
              </p>
            </div>
            <button
              type="button"
              onClick={speak}
              aria-label={`اسمع ${item.word}`}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-[2.5px] border-ink bg-sun text-xl shadow-hardsm transition-transform active:translate-y-[1px]"
            >
              🗣️
            </button>
          </div>

          <div className="mt-3">
            <FullAudioBar name={item.audio} text={enLetterSpeech(item)} />
          </div>

          <div className="mt-2.5 flex items-center gap-1.5">
            <AudioChip name={item.soundAudio} text={enSoundSpeech(item)} emoji="🗣️" label="صوته" value={item.sound} />
            <AudioChip name={item.nameAudio} text={enNameSpeech(item)} emoji="🔤" label="اسمه" value={item.name} />
            <AudioChip name={item.wordAudio} text={item.word} emoji="🔊" label="الكلمة" value={item.word} />
          </div>
        </div>
      </div>

      {/* زرار الرسم الأساسي */}
      <div className="mt-3">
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

      {/* أزرار اللي قبله / اللي بعده بوضوح اسم الحرف */}
      <div className="mt-2.5 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          disabled={!prevItem}
          onClick={() => prevItem && onStep(prevItem.id)}
          className="brutal-btn-sm bg-white px-3 py-2.5 text-sm font-black text-ink disabled:opacity-35"
        >
          {prevItem ? `→ حرف ${prevItem.upper} (اللي قبله)` : '→ اللي قبله'}
        </button>
        <button
          type="button"
          disabled={!nextItem}
          onClick={() => nextItem && onStep(nextItem.id)}
          className="brutal-btn-sm bg-white px-3 py-2.5 text-sm font-black text-ink disabled:opacity-35"
        >
          {nextItem ? `حرف ${nextItem.upper} (اللي بعده) ←` : 'اللي بعده ←'}
        </button>
      </div>

      <SectionTitle title="🎮 العب بالحرف" sub="توصيل · مطابقة · ترتيب" />
      <EnGameButtons list={EN_LETTER_GAMES} onPlay={(game) => onPlay(game, item.id - 1)} />
    </ScreenShell>
  );
}

/* شاشة الرسم لوحدها — الحرف بيتكتب بصباعك من غير ما يتخلط بقسم الصوت */
export function EnTraceScreen({ letterId, onStep, onBack, onStar }) {
  const item = EN_LETTERS[letterId - 1] || EN_LETTERS[0];
  const prevItem = letterId > 1 ? EN_LETTERS[letterId - 2] : null;
  const nextItem = letterId < EN_LETTERS.length ? EN_LETTERS[letterId] : null;
  const [flash, setFlash] = useState(false);
  const praise = useEnVoice('en/ui/good', 'برافو! صح كده');
  const prompt = useEnVoice('en/ui/trace', 'ارسم الحرف بصباعك');
  const { speak } = useEnSpeaker(item.audio, enLetterSpeech(item));

  useEffect(() => {
    const timer = setTimeout(() => prompt.say(), 320);
    return () => {
      clearTimeout(timer);
      stopVoice();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.id]);

  const traced = useCallback(() => {
    praise.say();
    setFlash(true);
    if (onStar) onStar();
    setTimeout(() => setFlash(false), 1400);
  }, [onStar, praise.say]);

  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="section-title text-2xl">اكتب حرف {item.upper}</h2>
          <p className="section-sub">ارسم بصباعك فوق الحرف</p>
        </div>
        <BackButton onClick={onBack} />
      </div>

      <TraceBoard key={item.id} letter={item} onDone={traced} onHear={speak} resetKey={item.id} />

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
          {prevItem ? `→ حرف ${prevItem.upper} (اللي قبله)` : '→ اللي قبله'}
        </button>
        <button
          type="button"
          disabled={!nextItem}
          onClick={() => nextItem && onStep(nextItem.id)}
          className="brutal-btn-sm bg-white px-3 py-2.5 text-sm font-black text-ink disabled:opacity-35"
        >
          {nextItem ? `حرف ${nextItem.upper} (اللي بعده) ←` : 'اللي بعده ←'}
        </button>
      </div>
    </ScreenShell>
  );
}

/* --------------------------------------------------------------- الأرقام */

export function EnNumbersScreen({ onPick, onBack }) {
  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="section-title">الأرقام الإنجليزية</h2>
          <p className="section-sub">من ١ لـ ٢٠</p>
        </div>
        <BackButton onClick={onBack} />
      </div>

      <div className="grid grid-cols-4 gap-2" dir="ltr">
        {EN_NUMBERS.map((item) => (
          <button
            key={item.n}
            type="button"
            onClick={() => onPick(item.n)}
            className={`tile ${item.n <= 10 ? 'bg-aqua' : 'bg-leaf'} min-h-[5.6rem]`}
          >
            <span className="tile-art py-2 text-[2rem] font-black text-white">{item.n}</span>
            <span className="tile-band py-1 text-[0.58rem]">{item.word}</span>
          </button>
        ))}
      </div>
    </ScreenShell>
  );
}

const COUNT_EMOJIS_EN = ['🍎', '⭐', '🐟', '🎈', '🍌', '🚗', '🐝', '🌹'];

export function EnNumberScreen({ n, onStep, onPlay, onBack }) {
  const item = EN_NUMBERS[n - 1] || EN_NUMBERS[0];
  const emoji = COUNT_EMOJIS_EN[(item.n - 1) % COUNT_EMOJIS_EN.length];
  const { speak } = useEnSpeaker(item.audio, item.word);

  useEffect(() => {
    const timer = setTimeout(speak, 380);
    return () => {
      clearTimeout(timer);
      stopVoice();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.n]);

  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="section-title">Number {item.n}</h2>
          <p className="section-sub">{item.wordAr}</p>
        </div>
        <BackButton onClick={onBack} />
      </div>

      <div className="brutal overflow-hidden bg-white p-0">
        <div className="flex items-center justify-between gap-2 bg-aqua px-4 py-4">
          <span className="text-[4.6rem] font-black leading-none text-white">{item.n}</span>
          <span className="text-3xl font-black text-white">{item.word}</span>
        </div>
        <div className="px-4 py-3">
          <p className="text-sm font-bold text-ink/60">{item.wordAr}</p>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            {Array.from({ length: item.n }).map((_, i) => (
              <span key={i} className="text-2xl leading-none">
                {emoji}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-2.5">
        <EnSpeakerButton name={item.audio} text={item.word} label={`اسمع ${item.word}`} tone="bg-sun" big />
      </div>

      <SectionTitle title="العب بالرقم" sub="عدّ · وصّل · اكتب" />
      <EnGameButtons list={EN_NUMBER_GAMES} onPlay={(game) => onPlay(game, item.n)} />

      <div className="mt-4 flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={item.n <= 1}
          onClick={() => onStep && onStep(item.n - 1)}
          className="brutal-btn-sm bg-white px-4 py-2 text-lg font-black disabled:opacity-30"
        >
          → اللي قبله
        </button>
        <span className="pill bg-white text-xs font-black" dir="ltr">
          {item.n} / {EN_NUMBERS.length}
        </span>
        <button
          type="button"
          disabled={item.n >= EN_NUMBERS.length}
          onClick={() => onStep && onStep(item.n + 1)}
          className="brutal-btn-sm bg-white px-4 py-2 text-lg font-black disabled:opacity-30"
        >
          اللي بعده ←
        </button>
      </div>
    </ScreenShell>
  );
}

/* -------------------------------------------------------------- الكلمات */

export function EnWordsScreen({ onPick, onBack }) {
  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="section-title">كلمات أولى</h2>
          <p className="section-sub">ألوان · حيوانات · جسم · فاكهة وخضار</p>
        </div>
        <BackButton onClick={onBack} />
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {EN_WORD_GROUPS.map((key) => {
          const group = EN_WORDS[key];
          return (
            <PathTile
              key={key}
              color={group.color}
              art={group.emoji}
              title={group.title}
              sub={`${arabicNumber(group.items.length)} كلمة`}
              tag="اسمع"
              onClick={() => onPick(key)}
            />
          );
        })}
      </div>
    </ScreenShell>
  );
}

function WordCard({ item, tint }) {
  const { speak } = useEnSpeaker(item.audio, item.en);
  return (
    <button type="button" onClick={speak} className={`tile ${tint} min-h-[7rem]`}>
      <span className="tile-art py-2 text-[2.2rem]">
        {item.hex ? (
          <span className="inline-block h-10 w-10 rounded-full border-[3px] border-ink" style={{ backgroundColor: item.hex }} />
        ) : (
          item.emoji
        )}
      </span>
      <span className="tile-band py-1">
        <span className="block text-[0.82rem] leading-tight">{item.en}</span>
        <span className="block text-[0.58rem] font-bold text-ink/55">{item.ar}</span>
      </span>
    </button>
  );
}

export function EnWordListScreen({ groupKey, onBack }) {
  const group = EN_WORDS[groupKey] || EN_WORDS.colors;
  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="section-title">{group.title}</h2>
          <p className="section-sub">دوس على أي كلمة تسمعها</p>
        </div>
        <BackButton onClick={onBack} />
      </div>

      <div className="grid grid-cols-3 gap-2">
        {group.items.map((item) => (
          <WordCard key={item.en} item={item} tint={group.color} />
        ))}
      </div>
    </ScreenShell>
  );
}
