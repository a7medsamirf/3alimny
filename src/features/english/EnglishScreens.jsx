'use client';

/* شاشات مسار الإنجليزي: الحروف A-Z، الأرقام ١-٢٠، والكلمات الأولى.
   نفس ستايل علّمني: كروت سميكة، إيموجي هو الرسم، صوت على كل حاجة. */

import { useCallback, useEffect, useState } from 'react';
import { ACTIVITIES, arabicNumber } from '@/data/curriculum';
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
import { playFile, playSequence, stopVoice } from '@/lib/audio';
import { BackButton, ScreenShell, SectionTitle } from '@/components/ui';
import { letterTint } from '@/config/constants';
import { Mascot } from '@/components/Mascot';
import { PathTile } from '@/features/home/HomeScreen';
import { TraceBoard } from '@/features/games/activities';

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
  if (typeof window === 'undefined' || !window.speechSynthesis) return;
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

function EnGameButtons({ list, onPlay }) {
  const tints = ['bg-sun', 'bg-bubble', 'bg-aqua', 'bg-grape'];
  return (
    <div className="grid grid-cols-2 gap-3">
      {list.map((key, i) => {
        const game = ACTIVITIES[key];
        if (!game) return null;
        return (
          <button key={key} type="button" onClick={() => onPlay(key)} className="brutal-btn bg-white px-3 py-3 text-center">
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

export function EnglishScreen({ onLetters, onNumbers, onWords, onBack, heardCount = 0 }) {
  const tiles = [
    { key: 'letters', color: 'bg-bubble', art: 'Aa', title: 'الحروف', sub: `${arabicNumber(EN_LETTERS.length)} حرف`, tag: <span dir="ltr">A-Z</span> },
    { key: 'numbers', color: 'bg-aqua', art: '1', title: 'الأرقام', sub: `${arabicNumber(EN_NUMBERS.length)} رقم`, tag: <span dir="ltr">1-20</span> },
    { key: 'words', color: 'bg-leaf', art: '🍎', title: 'كلمات أولى', sub: '٤ مجموعات', tag: 'كلمات' },
  ];
  const go = { letters: onLetters, numbers: onNumbers, words: onWords };

  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="section-title">English</h2>
          <p className="section-sub">حروف وأرقام وكلمات — بترتيب إنجليزي</p>
        </div>
        <BackButton onClick={onBack} />
      </div>

      <div className="brutal mb-3 flex items-center gap-3 bg-aqua p-3 text-white">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-[3px] border-ink bg-white text-2xl font-black text-ink">
          Aa
        </span>
        <div className="min-w-0">
          <p className="text-base font-black leading-tight">يلا نتعلّم إنجليزي</p>
          <p className="text-[0.72rem] font-bold text-white/85">
            سمعت {arabicNumber(heardCount)} من {arabicNumber(EN_LETTERS.length)} حرف — كل حرف فيه صوته وصورته
          </p>
        </div>
      </div>

      <Mascot className="mb-2.5" mood="happy" line="أنا بومة علّمني — يلا نتعلّم إنجليزي مع بعض" />

      <div className="grid grid-cols-2 gap-2.5">
        {tiles.map((tile) => (
          <PathTile key={tile.key} {...tile} onClick={go[tile.key]} />
        ))}
        <PathTile color="bg-tangerine" art="🎮" title="ألعاب إنجليزي" sub="افتح أي حرف والعب" tag="العب" onClick={onLetters} />
      </div>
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

export function EnLetterScreen({ letterId, onStep, onPlay, onBack, onStar, heard = {}, onHear }) {
  const item = EN_LETTERS[letterId - 1] || EN_LETTERS[0];
  const tintHex = letterTint(item.id - 1);
  const [resetKey, setResetKey] = useState(0);
  const [flash, setFlash] = useState(false);
  const praise = useEnVoice('en/ui/good', 'برافو! صح كده');
  const { speak } = useEnSpeaker(item.audio, enLetterSpeech(item));

  useEffect(() => {
    let alive = true;
    const timer = setTimeout(async () => {
      if (!alive) return;
      if (onHear) onHear(item.id);
      const set = await loadAudioSet();
      if (!alive) return;
      const letterSrc = `/audio/${item.audio}.mp3`;
      const traceSrc = '/audio/en/ui/trace.mp3';
      if (set.has(letterSrc) && set.has(traceSrc)) {
        playSequence([letterSrc, traceSrc]);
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

  const traced = useCallback(() => {
    praise.say();
    setFlash(true);
    if (onStar) onStar();
    setTimeout(() => setFlash(false), 1200);
  }, [onStar, praise.say]);

  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="section-title">حرف {item.upper}</h2>
          <p className="section-sub">
            {heard[item.id] ? 'سمعته ✓' : 'لسه ما سمعتوش'} · {arabicNumber(item.id)} من {arabicNumber(EN_LETTERS.length)}
          </p>
        </div>
        <BackButton onClick={onBack} />
      </div>

      {/* كارت الحرف: فوق ملوّن والحرف أبيض كبير، وتحت أبيض فيه الكلمة والصوت */}
      <div className="brutal overflow-hidden bg-white p-0">
        <div className="flex items-center justify-between gap-2 px-4 py-4" style={{ backgroundColor: tintHex }}>
          <span className="text-[4.6rem] font-black leading-none text-white">
            {item.upper}
            <span className="text-[3.6rem]">{item.lower}</span>
          </span>
          <span className="text-[4rem] leading-none">{item.emoji}</span>
        </div>
        <div className="px-4 py-3">
          <p className="text-[1.7rem] font-black leading-tight">{item.word}</p>
          <p className="mt-0.5 text-sm font-bold text-ink/60">
            {item.wordAr} · بتتنطق: {item.pron}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <span className="pill bg-cream text-[0.66rem]">🗣️ صوته: {item.sound}</span>
            <span className="pill bg-cream text-[0.66rem]">🔤 اسمه: {item.name}</span>
          </div>
        </div>
      </div>

      <div className="mt-2.5 grid grid-cols-3 gap-2">
        <EnSpeakerButton name={item.soundAudio} text={enSoundSpeech(item)} label="صوته" tone="bg-sun" />
        <EnSpeakerButton name={item.nameAudio} text={enNameSpeech(item)} label="اسمه" tone="bg-grape" />
        <EnSpeakerButton name={item.wordAudio} text={item.word} label="الكلمة" tone="bg-leaf" />
      </div>

      <div className="mt-2.5">
        <EnSpeakerButton name={item.audio} text={enLetterSpeech(item)} label="اسمع الصوت كله" tone="bg-aqua" big />
      </div>

      <SectionTitle title="اكتب الحرف" sub="ارسم بصباعك فوق الحرف" />
      <TraceBoard letter={item} onDone={traced} resetKey={resetKey} />
      <div className="mt-2 flex items-center justify-between gap-2">
        <button type="button" onClick={() => setResetKey((k) => k + 1)} className="brutal-btn-sm bg-white px-4 py-2 text-sm font-black">
          ↺ اكتبه تاني
        </button>
        {flash ? <span className="pill bg-leaf text-white">برافو! ⭐</span> : null}
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={item.id <= 1}
          onClick={() => onStep(item.id - 1)}
          className="brutal-btn-sm bg-white px-4 py-2 text-lg font-black disabled:opacity-30"
        >
          ← اللي قبله
        </button>
        <button
          type="button"
          disabled={item.id >= EN_LETTERS.length}
          onClick={() => onStep(item.id + 1)}
          className="brutal-btn-sm bg-white px-4 py-2 text-lg font-black disabled:opacity-30"
        >
          اللي بعده →
        </button>
      </div>
      <SectionTitle title="العب بالحرف" sub="توصيل · مطابقة · ترتيب" />
      <EnGameButtons list={EN_LETTER_GAMES} onPlay={(game) => onPlay(game, item.id - 1)} />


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
