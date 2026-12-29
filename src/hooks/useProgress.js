'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ACTIVITIES } from '@/data/curriculum';
import { SAFE_FOR_STICKER } from '@/config/constants';
import { emptyProgress, readProgress, saveProgress } from '@/lib/progress';
import { STICKERS, unlockedIds } from '@/features/rewards/stickers';
import { dailyGame, dayKey, isTodayDone, streakDays } from '@/features/rewards/daily';

export function useProgress(screen) {
  const [progress, setProgress] = useState(emptyProgress);
  const [newSticker, setNewSticker] = useState(null);
  const [stickerQueue, setStickerQueue] = useState([]);
  const [today, setToday] = useState(null);
  const loaded = useRef(false);

  useEffect(() => {
    setProgress(readProgress());
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    saveProgress(progress);
  }, [progress]);

  /* كل ما تقدّم الطفل يتغيّر: نشوف لو فتح ستيكر جديد ونحتفل بيه مرة واحدة */
  useEffect(() => {
    if (!loaded.current) return;
    const saved = progress.stickers || {};
    const fresh = unlockedIds(progress).filter((id) => !saved[id]);
    if (!fresh.length) return;
    const stamped = { ...saved };
    fresh.forEach((id) => {
      stamped[id] = Date.now();
    });
    setProgress((p) => ({ ...p, stickers: { ...(p.stickers || {}), ...stamped } }));
    setStickerQueue((q) => [...q, ...fresh.filter((id) => !q.includes(id))]);
  }, [progress]);

  /* شاشات آمنة: مش بنقطع لعبة شغالة باحتفال ستيكر — بنستنّى الطفل يخلص */
  useEffect(() => {
    if (newSticker || !stickerQueue.length) return;
    if (!SAFE_FOR_STICKER.includes(screen)) return;
    const id = stickerQueue[0];
    setNewSticker({ sticker: STICKERS.find((item) => item.id === id), extra: stickerQueue.length - 1 });
    setStickerQueue([]);
  }, [stickerQueue, screen, newSticker]);

  /* مهمة اليوم: بتتحسب بعد التحميل عشان التاريخ مايبقاش مختلف بين السيرفر والمتصفح */
  useEffect(() => {
    if (!loaded.current) return;
    const key = dailyGame();
    setToday({
      key,
      activity: key,
      name: ACTIVITIES[key] ? ACTIVITIES[key].name : key,
      emoji: ACTIVITIES[key] ? ACTIVITIES[key].emoji : '🎯',
      done: isTodayDone(progress),
      streak: streakDays(progress),
    });
  }, [progress]);

  const addStar = useCallback(() => {
    setProgress((p) => ({ ...p, stars: p.stars + 1, lastAt: Date.now() }));
  }, []);

  const recordGameComplete = useCallback((activity) => {
    setProgress((p) => {
      const plays = { ...(p.plays || {}) };
      if (activity) plays[activity] = (Number(plays[activity]) || 0) + 1;
      const days = { ...(p.days || {}) };
      if (activity && activity === dailyGame()) days[dayKey()] = Date.now();
      return { ...p, plays, days, lastAt: Date.now() };
    });
  }, []);

  const setLevelPos = useCallback((levelId, position) => {
    setProgress((p) => ({ ...p, pos: { ...p.pos, [levelId]: position } }));
  }, []);

  const markLevelComplete = useCallback((levelId) => {
    setProgress((p) => {
      const pos = { ...p.pos };
      delete pos[levelId];
      return { ...p, completed: { ...p.completed, [levelId]: true }, pos };
    });
  }, []);

  const setChildName = useCallback((name) => {
    setProgress((p) => ({ ...p, name }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(emptyProgress());
    setStickerQueue([]);
    setNewSticker(null);
  }, []);

  const dismissSticker = useCallback(() => {
    setNewSticker(null);
  }, []);

  return {
    progress,
    today,
    newSticker,
    addStar,
    recordGameComplete,
    setLevelPos,
    markLevelComplete,
    setChildName,
    resetProgress,
    dismissSticker,
  };
}
