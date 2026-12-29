'use client';

/* تثبيت التطبيق على الشاشة الرئيسية.
   أندرويد/كروم: بنلتقط beforeinstallprompt ونستخدمه عند الضغط.
   آيفون/سفاري: الحدث مش موجود خالص، فبنعرض تعليمات قصيرة بصور. */

import { useCallback, useEffect, useState } from 'react';

const KEY_DISMISSED = '3alimny.install.dismissed';
const KEY_SHOWN = '3alimny.install.shown';

export function isStandalone() {
  if (typeof window === 'undefined') return false;
  try {
    const mq = (q) => window.matchMedia && window.matchMedia(q).matches;
    return Boolean(mq('(display-mode: standalone)') || mq('(display-mode: fullscreen)') || mq('(display-mode: minimal-ui)')) || window.navigator.standalone === true;
  } catch (e) {
    return false;
  }
}

export function isMobileLike() {
  if (typeof navigator === 'undefined') return false;
  return /Android|iPhone|iPad|iPod|Mobile|Windows Phone/i.test(navigator.userAgent || '');
}

export function isIOS() {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  if (/iPad|iPhone|iPod/.test(ua)) return true;
  /* آيباد حديث بيعرّف نفسه كـ Mac */
  return navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
}

function readFlag(key) {
  try {
    return window.localStorage.getItem(key) === '1';
  } catch (e) {
    return false;
  }
}

function writeFlag(key) {
  try {
    window.localStorage.setItem(key, '1');
  } catch (e) {
    /* ignore */
  }
}

export function useInstall() {
  const [ready, setReady] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [deferred, setDeferred] = useState(null);
  const [ios, setIos] = useState(false);
  const [dismissed, setDismissed] = useState(true);
  const [shown, setShown] = useState(true);

  useEffect(() => {
    setInstalled(isStandalone());
    setIos(isIOS());
    setDismissed(readFlag(KEY_DISMISSED));
    setShown(readFlag(KEY_SHOWN));
    setReady(true);

    const onPrompt = (event) => {
      /* منع الشريط الافتراضي: القرار بتاعنا */
      event.preventDefault();
      setDeferred(event);
    };
    const onInstalled = () => {
      setInstalled(true);
      setDeferred(null);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);

    let mq = null;
    const onMode = () => setInstalled(isStandalone());
    try {
      mq = window.matchMedia('(display-mode: standalone)');
      if (mq && mq.addEventListener) mq.addEventListener('change', onMode);
    } catch (e) {
      mq = null;
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
      if (mq && mq.removeEventListener) mq.removeEventListener('change', onMode);
    };
  }, []);

  const promptInstall = useCallback(async () => {
    if (!deferred) return 'unavailable';
    try {
      deferred.prompt();
      const choice = await deferred.userChoice;
      setDeferred(null);
      if (choice && choice.outcome === 'accepted') {
        setInstalled(true);
        return 'accepted';
      }
      return 'declined';
    } catch (e) {
      setDeferred(null);
      return 'error';
    }
  }, [deferred]);

  const dismiss = useCallback(() => {
    writeFlag(KEY_DISMISSED);
    setDismissed(true);
  }, []);

  const markShown = useCallback(() => {
    writeFlag(KEY_SHOWN);
    setShown(true);
  }, []);

  /* mode: prompt = المتصفح بيدعم beforeinstallprompt، ios = تعليمات سفاري،
     menu = المتصفح مش باعت الحدث لسه، فالتعليمات من قائمة المتصفح */
  let mode = 'menu';
  if (deferred) mode = 'prompt';
  else if (ios) mode = 'ios';

  return {
    ready,
    installed,
    ios,
    mode,
    hasPrompt: Boolean(deferred),
    canInstall: ready && !installed,
    dismissed,
    shown,
    promptInstall,
    dismiss,
    markShown,
  };
}
