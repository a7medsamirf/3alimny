/* موديل المحتوى: كل منهج معلّق على لغة.
   العربي جاهز. الإنجليزي محجوز بنفس الشكل — بيتضاف من غير ما نلمس الشاشات. */

import { ACTIVITIES, ANIMALS, BABY_PAIRS, COLORS, LETTERS, LEVELS, MADD, NUMBERS, arabicNumber } from '@/data/curriculum';
import { DEFAULT_LANG, LANGS } from '@/lib/i18n';

export const CURRICULUM = {
  ar: {
    lang: 'ar',
    dir: 'rtl',
    status: 'ready',
    letters: LETTERS,
    numbers: NUMBERS,
    madd: MADD,
    colors: COLORS,
    animals: ANIMALS,
    babyPairs: BABY_PAIRS,
    levels: LEVELS,
    activities: ACTIVITIES,
    digits: arabicNumber,
  },
  en: {
    lang: 'en',
    dir: 'ltr',
    status: 'pending',
    letters: [],
    numbers: [],
    madd: [],
    colors: [],
    animals: [],
    babyPairs: [],
    levels: [],
    activities: ACTIVITIES,
    digits: (n) => String(n),
  },
};

export function getCurriculum(lang) {
  const found = CURRICULUM[lang];
  if (!found || found.status !== 'ready') return CURRICULUM[DEFAULT_LANG];
  return found;
}

export function curriculumStatus(lang) {
  const found = CURRICULUM[lang];
  return found ? found.status : 'missing';
}

export function languageList() {
  return LANGS.map((l) => ({ ...l, status: curriculumStatus(l.code) }));
}
