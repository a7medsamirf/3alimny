'use client';

/* نصوص الواجهة في مكان واحد + بعد اللغة.
   العربي كامل. الإنجليزي محجوز لحد ما يتحط المحتوى — مفيش نص نص-نص. */

import { createContext, useContext } from 'react';

export const DEFAULT_LANG = 'ar';

export const LANGS = [
  { code: 'ar', name: 'العربي', short: 'ع', dir: 'rtl', ready: true },
  { code: 'en', name: 'English', short: 'EN', dir: 'ltr', ready: false },
];

export const STRINGS = {
  ar: {
    'lang.soon': 'قريب',
    'lang.label': 'اللغة',
    'nav.home': 'الرئيسية',
    'nav.arabic': 'العربي',
    'nav.english': 'English',
    'nav.letters': 'الحروف',
    'nav.numbers': 'الأرقام',
    'nav.games': 'الألعاب',
    'nav.path': 'رحلتي',
    'area.arabic': 'العربي',
    'area.arabic.sub': 'حروف وأرقام ونطق',
    'area.english': 'English',
    'area.english.sub': 'حروف وأرقام وكلمات',
    'area.english.soon': 'قريبًا',
    'english.letters': 'الحروف الإنجليزية',
    'english.numbers': 'الأرقام الإنجليزية',
    'english.words': 'كلمات أولى',
    'english.heard': 'سمعت {done} من {total} حرف',
    'english.trace': 'اكتب الحرف',
    'area.games': 'الألعاب',
    'area.games.sub': 'ألعاب تنمية مهارات',
    'english.title': 'قسم الإنجليزي',
    'english.lead': 'هنا هيتعلم الحروف والأرقام بالإنجليزي، بالنطق، وبنفس طريقة العربي.',
    'english.item1': '٢٦ حرف بالإنجليزي مع النطق',
    'english.item2': 'الأرقام من ٠ لـ ٢٠',
    'english.item3': 'نفس الأنشطة والألعاب',
    'english.note': 'القسم ده لسه بيتجهز — العربي شغال كامل من دلوقتي.',
    'arabic.title': 'قسم العربي',
    'arabic.sub': 'حروف وأرقام ونطق — منهج رياض الأطفال',
    'games.skills': 'ألعاب المهارات',
    'home.letters.unit': 'حرف',
    'home.letters.tag': 'من أ لـ ي',
    'home.numbers.unit': 'رقم',
    'home.numbers.tag': 'عدّ',
    'home.madd.unit': 'حروف مد',
    'home.madd.tag': 'با · بو · بي',
    'top.parents': 'للأهل',
    'common.back': 'رجوع',
    'common.start': 'ابدأ',
    'common.done': 'اتعمل',
    'common.all': 'الكل',
    'common.listen': 'دوس تسمع',
    'home.pill': 'رياض الأطفال',
    'home.title1': 'تعلّم باللعب',
    'home.title2': 'واكتشف كل يوم',
    'home.sub': '{letters} حرف و{numbers} رقم و{games} لعبة — بصوت مصري حقيقي، ومن غير نت ولا إعلانات.',
    'home.cta': 'يلا نبدأ',
    'home.quick': 'لعبة سريعة',
    'home.daily': 'تحدي اليوم',
    'home.daily.play': 'العب الآن',
    'home.stars': 'نجوم',
    'home.levels': 'مستويات',
    'home.games': 'لعبة',
    'home.paths': 'مسارات التعلّم',
    'home.paths.sub': 'اختار مسارك المفضل',
    'home.open': 'كلهم مفتوحين',
    'home.quickgames': 'ألعاب سريعة',
    'home.quickgames.sub': 'دوس على أي لعبة وابدأ',
    'home.allgames': 'كل الألعاب ←',
    'home.journey': 'رحلة المنهج',
    'home.journey.sub': '{done} من {total} مستويات خلصوها',
    'letters.title': 'الحروف',
    'letters.sub': '٢٨ حرف بالترتيب الأبجدي',
    'numbers.title': 'الأرقام',
    'numbers.sub': 'من صفر لعشرين',
    'colors.title': 'الألوان',
    'animals.title': 'الحيوانات',
    'colors.sub': '١٢ لون — اسم وصوت ولعب',
    'home.colors.unit': 'لون',
    'home.colors.tag': 'ألوان',
    'madd.title': 'المد',
    'madd.sub': '٦ حروف بالمد',
    'games.title': 'الأنشطة',
    'games.sub': '{n} لعبة — اختار أي لعبة تحبها',
    'games.most': 'الأكثر لعبًا',
    'games.all': 'كل الألعاب',
    'games.f.all': 'الكل',
    'games.f.letters': 'حروف',
    'games.f.numbers': 'أرقام',
    'games.f.madd': 'مد وألوان',
    'games.f.logic': 'تفكير',
    'path.title': 'رحلتي',
    'path.sub': 'كل المستويات مفتوحة — افتح أي واحد فيهم.',
    'progress.title': 'تقدمي',
    'progress.stars': 'النجوم',
    'progress.levels': 'المستويات',
    'progress.next': 'واصل فين',
    'progress.all': 'خلّصت كل حاجة 🏆',
    'progress.coming': 'اللي جاي',
    'letter.name': 'اسمه',
    'letter.sound': 'صوته',
    'letter.word': 'كلمته',
    'letter.play': 'العب بالحرف ده',
    'letter.prev': 'اللي قبله',
    'letter.next': 'اللي بعده',
    'number.count': 'عدّ',
  },
  en: {},
};

export function t(lang, key, vars) {
  const table = STRINGS[lang] || {};
  let out = table[key];
  if (out === undefined) out = STRINGS[DEFAULT_LANG][key];
  if (out === undefined) out = key;
  if (vars) {
    Object.keys(vars).forEach((k) => {
      out = out.replace(`{${k}}`, String(vars[k]));
    });
  }
  return out;
}

export function dirOf(lang) {
  const found = LANGS.find((l) => l.code === lang);
  return found ? found.dir : 'rtl';
}

export function isReady(lang) {
  const found = LANGS.find((l) => l.code === lang);
  return Boolean(found && found.ready);
}

const fallback = { lang: DEFAULT_LANG, dir: 'rtl', setLang: () => {}, t: (key, vars) => t(DEFAULT_LANG, key, vars) };

export const LangContext = createContext(fallback);

export function useLang() {
  return useContext(LangContext);
}
