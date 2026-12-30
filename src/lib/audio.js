'use client';

import { useCallback, useEffect, useState } from 'react';
import { AUDIO } from '@/data/curriculum';

export function clipUrl(name) {
  if (!name) return null;
  return `${AUDIO.dir}/${name}.${AUDIO.ext}`;
}

/* ------------------------------------------------------------------ صوت واحد
   كل clip بيشتغل على عنصر صوت واحد مشترك: أي صوت جديد بيقطع اللي قبله،
   فمفيش صوتين بيركبوا على بعض. */

let voiceEl = null;

function voice() {
  if (voiceEl) return voiceEl;
  try {
    voiceEl = new Audio();
    voiceEl.preload = 'auto';
  } catch (e) {
    voiceEl = null;
  }
  return voiceEl;
}

let seqToken = 0;

/* كتم عام للتطبيق من الهيدر */
const MUTE_KEY = '3alimny-muted-v1';
let globalMuted = false;
const muteListeners = new Set();

if (typeof window !== 'undefined') {
  try {
    globalMuted = window.localStorage.getItem(MUTE_KEY) === '1';
  } catch (e) {
    globalMuted = false;
  }
}

export function isMuted() {
  return globalMuted;
}

export function setMuted(value) {
  globalMuted = Boolean(value);
  try {
    window.localStorage.setItem(MUTE_KEY, globalMuted ? '1' : '0');
  } catch (e) {
    /* ignore */
  }
  if (globalMuted) stopVoice();
  muteListeners.forEach((fn) => fn(globalMuted));
}

export function toggleMuted() {
  setMuted(!globalMuted);
  return globalMuted;
}

export function useMute() {
  const [muted, setLocal] = useState(false);

  useEffect(() => {
    setLocal(globalMuted);
    const handler = (val) => setLocal(val);
    muteListeners.add(handler);
    return () => {
      muteListeners.delete(handler);
    };
  }, []);

  const toggle = useCallback(() => toggleMuted(), []);
  return { muted, toggle, setMuted };
}

function cancelSpeech() {
  if (typeof window === 'undefined' || !window.speechSynthesis) return;
  try {
    window.speechSynthesis.cancel();
  } catch (e) {
    /* ignore */
  }
}

export function stopVoice() {
  seqToken += 1;
  cancelSpeech();
  const el = voice();
  if (!el) return;
  try {
    el.pause();
    el.currentTime = 0;
  } catch (e) {
    /* ignore */
  }
}

export function playFile(src) {
  if (!src || globalMuted) return;
  cancelSpeech();
  const el = voice();
  if (!el) return;
  seqToken += 1;
  /* كل خطوة في try لوحدها: أي محرك بيرفض خطوة معينة (زي currentTime على عنصر
     لسه من غير ميديا في سفاري) ميكونش بيمنع التشغيل نفسه. الترتيب مهم:
     المصدر الأول، وبعد كده نصفّر الوقت، وبعد كده نشغّل. */
  try {
    if (!el.paused) el.pause();
  } catch (e) {
    /* ignore */
  }
  try {
    el.src = src;
  } catch (e) {
    return;
  }
  try {
    if (el.currentTime !== 0) el.currentTime = 0;
  } catch (e) {
    /* لسه مفيش ميديا: التشغيل هيبدأ من أول الملف برضه */
  }
  try {
    const promise = el.play();
    if (promise && promise.catch) promise.catch(() => {});
  } catch (e) {
    /* silence: audio must never break the lesson */
  }
}

/* بيشغّل ملف بعد ما اللي شغال دلوقتي يخلص — بدل ما يقطعه أو يتراكب معاه.
   لو حصل أي تشغيل جديد في النص، الطلب القديم بيتلغي. */
export function playAfterCurrent(src) {
  if (!src) return;
  const el = voice();
  if (!el || el.paused || el.ended) {
    playFile(src);
    return;
  }
  const token = seqToken;
  const onEnd = () => {
    if (seqToken !== token) return;
    playFile(src);
  };
  el.addEventListener('ended', onEnd, { once: true });
}

/* سلسلة أصوات ورا بعض: كل ملف بيبدأ بعد ما اللي قبله يخلص، مفيش قطع ومفيش تراكب.
   أي تشغيل تاني في النص بيلغي السلسلة (نفس قاعدة الصوت الواحد). */
export function playSequence(sources) {
  const list = (sources || []).filter(Boolean);
  if (!list.length || globalMuted) return;
  cancelSpeech();
  const el = voice();
  if (!el) return;
  seqToken += 1;
  const myToken = seqToken;
  let i = 0;

  const next = () => {
    if (myToken !== seqToken) return;
    if (i >= list.length) return;
    const src = list[i];
    i += 1;
    try {
      el.pause();
    } catch (e) {
      /* ignore */
    }
    try {
      el.src = src;
    } catch (e) {
      return;
    }
    try {
      if (el.currentTime !== 0) el.currentTime = 0;
    } catch (e) {
      /* لسه مفيش ميديا */
    }
    const handler = () => {
      el.removeEventListener('ended', handler);
      next();
    };
    el.addEventListener('ended', handler);
    try {
      const promise = el.play();
      if (promise && promise.catch) {
        promise.catch(() => {
          /* لو التشغيل اتلغى (وقف أو صوت تاني) بنفكّ المستمع عشان ما يفضلش معلّق */
          el.removeEventListener('ended', handler);
        });
      }
    } catch (e) {
      /* ignore */
    }
  };

  next();
}

/* ------------------------------------------------------- تشجيع وتصحيح */

const PRAISE = ['praise-1', 'praise-2', 'praise-3', 'praise-4', 'praise-5'];
const WRONG = ['wrong-1', 'wrong-2', 'wrong-3', 'wrong-4'];
const FEEDBACK_DIR = `${AUDIO.dir}/feedback`;

let lastPraise = '';
let lastWrong = '';

function pickDifferent(list, last) {
  if (list.length <= 1) return list[0];
  let name = list[Math.floor(Math.random() * list.length)];
  let guard = 0;
  while (name === last && guard < 20) {
    name = list[Math.floor(Math.random() * list.length)];
    guard += 1;
  }
  return name;
}

export function playPraise() {
  lastPraise = pickDifferent(PRAISE, lastPraise);
  playFile(`${FEEDBACK_DIR}/${lastPraise}.${AUDIO.ext}`);
  return lastPraise;
}

/* احتفال نهاية المستوى: ملفين بالتبادل */
const CELEBRATE = ['celebrate/celebrate-01', 'celebrate/celebrate-02'];
let celebrateCount = 0;

export function playCelebrate() {
  const name = CELEBRATE[celebrateCount % CELEBRATE.length];
  celebrateCount += 1;
  playFile(clipUrl(name));
}

/* الغلط الهادي: في مسار الإنجليزي بنسكت صوت الخطأ ونسيب اللمسة الحمرا بس */
let wrongMuted = false;

export function setWrongMuted(value) {
  wrongMuted = Boolean(value);
}

export function playWrong() {
  if (wrongMuted) return null;
  lastWrong = pickDifferent(WRONG, lastWrong);
  playFile(`${FEEDBACK_DIR}/${lastWrong}.${AUDIO.ext}`);
  return lastWrong;
}

export function lastFeedback() {
  return { praise: lastPraise, wrong: lastWrong };
}

/* remember which clips the device could actually load, so a missing file
   never shows up as a broken button more than once */
const known = new Map();

export function useClip(name) {
  const src = clipUrl(name);
  const [status, setStatus] = useState(() => (name ? known.get(name) || 'unknown' : 'missing'));

  useEffect(() => {
    if (!src) {
      setStatus('missing');
      return undefined;
    }
    if (known.has(name)) {
      setStatus(known.get(name));
      return undefined;
    }
    let alive = true;
    let probe;
    try {
      probe = new Audio();
      probe.preload = 'auto';
    } catch (e) {
      setStatus('missing');
      return undefined;
    }
    const ok = () => {
      known.set(name, 'ready');
      if (alive) setStatus('ready');
    };
    const bad = () => {
      known.set(name, 'missing');
      if (alive) setStatus('missing');
    };
    probe.addEventListener('canplaythrough', ok);
    probe.addEventListener('error', bad);
    probe.src = src;
    probe.load();
    return () => {
      alive = false;
      probe.removeEventListener('canplaythrough', ok);
      probe.removeEventListener('error', bad);
    };
  }, [name, src]);

  const play = useCallback(() => {
    if (!src) return;
    known.set(name, 'ready');
    playFile(src);
  }, [name, src]);

  return { status, play, src };
}
