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

export function stopVoice() {
  const el = voice();
  if (!el) return;
  try {
    el.pause();
    el.currentTime = 0;
  } catch (e) {
    /* ignore */
  }
}

let seqToken = 0;

export function playFile(src) {
  if (!src) return;
  const el = voice();
  if (!el) return;
  seqToken += 1;
  try {
    el.pause();
    el.currentTime = 0;
    el.src = src;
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

export function playWrong() {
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
