'use client';

/* مهمة اليوم وسلسلة الأيام.
   كل حاجة محسوبة من تاريخ الجهاز نفسه — مفيش سيرفر ومفيش حساب. */

import { SKILL_GAMES } from '@/data/curriculum';

/* مفتاح اليوم المحلي: YYYY-MM-DD */
export function dayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/* رقم اليوم من بداية السنة — بيحدد لعبة اليوم، ونفس اللعبة طول اليوم */
export function dayNumber(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start;
  return Math.floor(diff / 86400000);
}

/* لعبة اليوم: ثابتة طول اليوم وبتتغير كل يوم */
export function dailyGame(date = new Date()) {
  const pool = SKILL_GAMES && SKILL_GAMES.length ? SKILL_GAMES : ['quiz'];
  return pool[dayNumber(date) % pool.length];
}

/* هل الطفل خلّص مهمة اليوم؟ */
export function isTodayDone(progress, date = new Date()) {
  const days = (progress && progress.days) || {};
  return Boolean(days[dayKey(date)]);
}

/* سلسلة الأيام المتتالية: بتحسب من النهارده (أو من إمبارح لو النهارده لسه) */
export function streakDays(progress, date = new Date()) {
  const days = (progress && progress.days) || {};
  const cursor = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  if (!days[dayKey(cursor)]) cursor.setDate(cursor.getDate() - 1);
  let count = 0;
  for (let i = 0; i < 400; i += 1) {
    if (!days[dayKey(cursor)]) break;
    count += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}

/* عدد الأيام اللي لعب فيها من الأول */
export function totalDays(progress) {
  return Object.keys((progress && progress.days) || {}).length;
}

/* «يوم واحد / يومين / ٣ أيام» */
export function daysText(n) {
  const ar = (x) => String(x).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
  if (n <= 0) return 'لسه مفيش أيام';
  if (n === 1) return 'يوم واحد';
  if (n === 2) return 'يومين';
  if (n <= 10) return `${ar(n)} أيام`;
  return `${ar(n)} يوم`;
}
