'use client';

import { useCallback, useEffect, useRef } from 'react';

/* يشغّل setTimeout ويلغيه تلقائيًا لو المكوّن اتشال من الشاشة (مثلاً لما الطفل يضغط رجوع) */
export function useSafeTimeout() {
  const timersRef = useRef([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => clearTimeout(id));
      timers.length = 0;
    };
  }, []);

  const schedule = useCallback((fn, delay) => {
    const id = setTimeout(() => {
      timersRef.current = timersRef.current.filter((item) => item !== id);
      fn();
    }, delay);
    timersRef.current.push(id);
    return id;
  }, []);

  return schedule;
}
