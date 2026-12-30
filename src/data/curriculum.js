/* ترتيب الحروف: الترتيب الأبجدي القياسي (أ ب ت ث ج ح خ ... ي) — مش ترتيب تدريس المنهج.
   أسماء ملفات الصوت مربوطة بالحرف نفسه (letter-alif، letter-sin ...) مش برقم مكانه في القائمة،
   فأي إعادة ترتيب للقائمة مش بتبدّل الصوت اللي الطفل بيسمعه. */

import { EN_LETTERS, EN_NUMBERS, EN_SPELL } from '@/data/english';

export const AUDIO = { ext: 'mp3', dir: '/audio' };

export const LETTERS = [
  { id: 1, l: 'أ', name: 'أَلِف', sound: 'أَ', word: 'أَسَد', emoji: '🦁', audio: 'letter-alif', wordAudio: 'word-alif' },
  { id: 2, l: 'ب', name: 'بَاء', sound: 'بَ', word: 'بَطَّة', emoji: '🦆', audio: 'letter-ba', wordAudio: 'word-ba' },
  { id: 3, l: 'ت', name: 'تَاء', sound: 'تَ', word: 'تُفَّاحَة', emoji: '🍎', audio: 'letter-ta', wordAudio: 'word-ta' },
  { id: 4, l: 'ث', name: 'ثَاء', sound: 'ثَ', word: 'ثَعْلَب', emoji: '🦊', audio: 'letter-tha', wordAudio: 'word-tha' },
  { id: 5, l: 'ج', name: 'جِيم', sound: 'جَ', word: 'جَمَل', emoji: '🐪', audio: 'letter-jim', wordAudio: 'word-jim' },
  { id: 6, l: 'ح', name: 'حَاء', sound: 'حَ', word: 'حُصَان', emoji: '🐴', audio: 'letter-ha', wordAudio: 'word-ha' },
  { id: 7, l: 'خ', name: 'خَاء', sound: 'خَ', word: 'خَرُوف', emoji: '🐑', audio: 'letter-kha', wordAudio: 'word-kha' },
  { id: 8, l: 'د', name: 'دَال', sound: 'دَ', word: 'دَجَاجَة', emoji: '🐔', audio: 'letter-dal', wordAudio: 'word-dal' },
  { id: 9, l: 'ذ', name: 'ذَال', sound: 'ذَ', word: 'ذُرَة', emoji: '🌽', audio: 'letter-dhal', wordAudio: 'word-dhal' },
  { id: 10, l: 'ر', name: 'رَاء', sound: 'رَ', word: 'رِيشَة', emoji: '🪶', audio: 'letter-ra', wordAudio: 'word-ra' },
  { id: 11, l: 'ز', name: 'زَاي', sound: 'زَ', word: 'زَرَافَة', emoji: '🦒', audio: 'letter-zay', wordAudio: 'word-zay' },
  { id: 12, l: 'س', name: 'سِين', sound: 'سَ', word: 'سَمَكَة', emoji: '🐟', audio: 'letter-sin', wordAudio: 'word-sin' },
  { id: 13, l: 'ش', name: 'شِين', sound: 'شَ', word: 'شَمْس', emoji: '☀️', audio: 'letter-shin', wordAudio: 'word-shin' },
  { id: 14, l: 'ص', name: 'صَاد', sound: 'صَ', word: 'صَقْر', emoji: '🦅', audio: 'letter-sad', wordAudio: 'word-sad' },
  { id: 15, l: 'ض', name: 'ضَاد', sound: 'ضَ', word: 'ضِفْدَع', emoji: '🐸', audio: 'letter-dad', wordAudio: 'word-dad' },
  { id: 16, l: 'ط', name: 'طَاء', sound: 'طَ', word: 'طَيَّارَة', emoji: '✈️', audio: 'letter-tah', wordAudio: 'word-tah' },
  { id: 17, l: 'ظ', name: 'ظَاء', sound: 'ظَ', word: 'ظَرْف', emoji: '✉️', audio: 'letter-zah', wordAudio: 'word-zah' },
  { id: 18, l: 'ع', name: 'عَيْن', sound: 'عَ', word: 'عِنَب', emoji: '🍇', audio: 'letter-ayn', wordAudio: 'word-ayn' },
  { id: 19, l: 'غ', name: 'غَيْن', sound: 'غَ', word: 'غَزَالَة', emoji: '🦌', audio: 'letter-ghayn', wordAudio: 'word-ghayn' },
  { id: 20, l: 'ف', name: 'فَاء', sound: 'فَ', word: 'فِيل', emoji: '🐘', audio: 'letter-fa', wordAudio: 'word-fa' },
  { id: 21, l: 'ق', name: 'قَاف', sound: 'قَ', word: 'قَمَر', emoji: '🌙', audio: 'letter-qaf', wordAudio: 'word-qaf' },
  { id: 22, l: 'ك', name: 'كَاف', sound: 'كَ', word: 'كِتَاب', emoji: '📖', audio: 'letter-kaf', wordAudio: 'word-kaf' },
  { id: 23, l: 'ل', name: 'لَام', sound: 'لَ', word: 'لَيْمُون', emoji: '🍋', audio: 'letter-lam', wordAudio: 'word-lam' },
  { id: 24, l: 'م', name: 'مِيم', sound: 'مَ', word: 'مَوْز', emoji: '🍌', audio: 'letter-mim', wordAudio: 'word-mim' },
  { id: 25, l: 'ن', name: 'نُون', sound: 'نَ', word: 'نَحْلَة', emoji: '🐝', audio: 'letter-nun', wordAudio: 'word-nun' },
  { id: 26, l: 'ه', name: 'هَاء', sound: 'هَ', word: 'هُدْهُد', emoji: '🐦', audio: 'letter-haa', wordAudio: 'word-haa' },
  { id: 27, l: 'و', name: 'وَاو', sound: 'وَ', word: 'وَرْدَة', emoji: '🌹', audio: 'letter-waw', wordAudio: 'word-waw' },
  { id: 28, l: 'ي', name: 'يَاء', sound: 'يَ', word: 'يَد', emoji: '✋', audio: 'letter-ya', wordAudio: 'word-ya' },
];

export const NUMBERS = [
  { n: 0, word: 'صِفْر', audio: 'num-00' },
  { n: 1, word: 'وَاحِد', audio: 'num-01' },
  { n: 2, word: 'اتنين', audio: 'num-02' },
  { n: 3, word: 'تلاتة', audio: 'num-03' },
  { n: 4, word: 'أربعة', audio: 'num-04' },
  { n: 5, word: 'خمسة', audio: 'num-05' },
  { n: 6, word: 'ستة', audio: 'num-06' },
  { n: 7, word: 'سبعة', audio: 'num-07' },
  { n: 8, word: 'تمانية', audio: 'num-08' },
  { n: 9, word: 'تسعة', audio: 'num-09' },
  { n: 10, word: 'عشرة', audio: 'num-10' },
  { n: 11, word: 'حداشر', audio: 'num-11' },
  { n: 12, word: 'اتناشر', audio: 'num-12' },
  { n: 13, word: 'تلتاشر', audio: 'num-13' },
  { n: 14, word: 'أربعتاشر', audio: 'num-14' },
  { n: 15, word: 'خمستاشر', audio: 'num-15' },
  { n: 16, word: 'ستاشر', audio: 'num-16' },
  { n: 17, word: 'سبعتاشر', audio: 'num-17' },
  { n: 18, word: 'تمنتاشر', audio: 'num-18' },
  { n: 19, word: 'تسعتاشر', audio: 'num-19' },
  { n: 20, word: 'عشرين', audio: 'num-20' },
];

export const COLORS = [
  { key: 'ahmar', name: 'أحمر', hex: '#E23B3B', text: '#FFFFFF', audio: 'colors/color-ahmar' },
  { key: 'azraq', name: 'أزرق', hex: '#2F6FE0', text: '#FFFFFF', audio: 'colors/color-azraq' },
  { key: 'asfar', name: 'أصفر', hex: '#F5C518', text: '#14224A', audio: 'colors/color-asfar' },
  { key: 'akhdar', name: 'أخضر', hex: '#21A55B', text: '#FFFFFF', audio: 'colors/color-akhdar' },
  { key: 'burtuqali', name: 'برتقالي', hex: '#F08A24', text: '#14224A', audio: 'colors/color-burtuqali' },
  { key: 'banafsagi', name: 'بنفسجي', hex: '#8B5CF6', text: '#FFFFFF', audio: 'colors/color-banafsagi' },
  { key: 'wardi', name: 'وردي', hex: '#F06BA8', text: '#14224A', audio: 'colors/color-wardi' },
  { key: 'bunni', name: 'بني', hex: '#8B5A2B', text: '#FFFFFF', audio: 'colors/color-bunni' },
  { key: 'aswad', name: 'أسود', hex: '#14224A', text: '#FFFFFF', audio: 'colors/color-aswad' },
  { key: 'abyad', name: 'أبيض', hex: '#FFFFFF', text: '#14224A', audio: 'colors/color-abyad' },
  { key: 'rumadi', name: 'رمادي', hex: '#9AA3AE', text: '#14224A', audio: 'colors/color-rumadi' },
  { key: 'samawi', name: 'سماوي', hex: '#7FD3F7', text: '#14224A', audio: 'colors/color-samawi' },
];

/* الحيوانات: صوت الاسم من animals/animal-XX، وصوت الحيوان نفسه من animals/sounds/sound-<slug>
   لو موجود. اللي ملهوش ملف مسجّل مش بيظهر له زرار صوت. */
export const ANIMALS = [
  { n: 1, slug: 'cow', name: 'بقرة', emoji: '🐄', home: 'farm', audio: 'animals/animal-01', sound: 'animals/sounds/sound-cow' },
  { n: 2, slug: 'horse', name: 'حصان', emoji: '🐴', home: 'farm', audio: 'animals/animal-02', sound: 'animals/sounds/sound-horse' },
  { n: 3, slug: 'sheep', name: 'خروف', emoji: '🐑', home: 'farm', audio: 'animals/animal-03', sound: 'animals/sounds/sound-sheep' },
  { n: 4, slug: 'goat', name: 'ماعز', emoji: '🐐', home: 'farm', audio: 'animals/animal-04', sound: 'animals/sounds/sound-goat' },
  { n: 5, slug: 'chicken', name: 'دجاجة', emoji: '🐔', home: 'farm', audio: 'animals/animal-05', sound: 'animals/sounds/sound-chicken' },
  { n: 6, slug: 'rooster', name: 'ديك', emoji: '🐓', home: 'farm', audio: 'animals/animal-06', sound: 'animals/sounds/sound-rooster' },
  { n: 7, slug: 'duck', name: 'بطة', emoji: '🦆', home: 'farm', audio: 'animals/animal-07', sound: 'animals/sounds/sound-duck' },
  { n: 8, slug: 'dog', name: 'كلب', emoji: '🐕', home: 'farm', audio: 'animals/animal-08', sound: 'animals/sounds/sound-dog' },
  { n: 9, slug: 'cat', name: 'قطة', emoji: '🐈', home: 'farm', audio: 'animals/animal-09', sound: 'animals/sounds/sound-cat' },
  { n: 10, slug: 'rabbit', name: 'أرنب', emoji: '🐇', home: 'farm', audio: 'animals/animal-10', sound: 'animals/sounds/sound-rabbit' },
  { n: 11, slug: 'donkey', name: 'حمار', emoji: '🐎', home: 'farm', audio: 'animals/animal-11', sound: 'animals/sounds/sound-donkey' },
  { n: 12, slug: 'lion', name: 'أسد', emoji: '🦁', home: 'wild', audio: 'animals/animal-12' },
  { n: 13, slug: 'elephant', name: 'فيل', emoji: '🐘', home: 'wild', audio: 'animals/animal-13', sound: 'animals/sounds/sound-elephant' },
  { n: 14, slug: 'giraffe', name: 'زرافة', emoji: '🦒', home: 'wild', audio: 'animals/animal-14' },
  { n: 15, slug: 'monkey', name: 'قرد', emoji: '🐒', home: 'wild', audio: 'animals/animal-15' },
  { n: 16, slug: 'bear', name: 'دب', emoji: '🐻', home: 'wild', audio: 'animals/animal-16', sound: 'animals/sounds/sound-bear' },
  { n: 17, slug: 'crocodile', name: 'تمساح', emoji: '🐊', home: 'wild', audio: 'animals/animal-17', sound: 'animals/sounds/sound-crocodile' },
  { n: 18, slug: 'snake', name: 'ثعبان', emoji: '🐍', home: 'wild', audio: 'animals/animal-18', sound: 'animals/sounds/sound-snake' },
  { n: 19, slug: 'turtle', name: 'سلحفاة', emoji: '🐢', home: 'wild', audio: 'animals/animal-19' },
  { n: 20, slug: 'frog', name: 'ضفدع', emoji: '🐸', home: 'wild', audio: 'animals/animal-20', sound: 'animals/sounds/sound-frog' },
  { n: 21, slug: 'owl', name: 'بومة', emoji: '🦉', home: 'wild', audio: 'animals/animal-21', sound: 'animals/sounds/sound-owl' },
  { n: 22, slug: 'fox', name: 'ثعلب', emoji: '🦊', home: 'wild', audio: 'animals/animal-22', sound: 'animals/sounds/sound-fox' },
];

export const BABY_PAIRS = [
  { mother: 'بقرة', baby: 'عجل', emoji: '🐄', babyEmoji: '🐄' },
  { mother: 'دجاجة', baby: 'كتكوت', emoji: '🐔', babyEmoji: '🐥' },
  { mother: 'قطة', baby: 'قطة صغيرة', emoji: '🐈', babyEmoji: '🐱' },
  { mother: 'كلب', baby: 'جرو', emoji: '🐕', babyEmoji: '🐶' },
  { mother: 'خروف', baby: 'حمل', emoji: '🐑', babyEmoji: '🐑' },
  { mother: 'حصان', baby: 'مهر', emoji: '🐴', babyEmoji: '🐴' },
  { mother: 'بطة', baby: 'بطة صغيرة', emoji: '🦆', babyEmoji: '🦆' },
  { mother: 'ماعز', baby: 'جدي', emoji: '🐐', babyEmoji: '🐐' },
];

export const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
/* عدد النجوم بالكلام: ١ نجمة واحدة، ٢ نجمتين، ٣-١٠ نجوم، وأكتر من كده نجمة */
export function starsText(n) {
  if (n === 1) return 'نجمة واحدة';
  if (n === 2) return 'نجمتين';
  const word = n >= 3 && n <= 10 ? 'نجوم' : 'نجمة';
  return `${arabicNumber(n)} ${word}`;
}

export function arabicNumber(n) {
  return String(n).split('').map((d) => ARABIC_DIGITS[Number(d)] ?? d).join('');
}

export const MADD = [
  { id: 1, letter: 'ب', forms: ['بَا', 'بُو', 'بِي'], audio: 'madd-01' },
  { id: 2, letter: 'م', forms: ['مَا', 'مُو', 'مِي'], audio: 'madd-02' },
  { id: 3, letter: 'ح', forms: ['حَا', 'حُو', 'حِي'], audio: 'madd-03' },
  { id: 4, letter: 'ج', forms: ['جَا', 'جُو', 'جِي'], audio: 'madd-04' },
  { id: 5, letter: 'د', forms: ['دَا', 'دُو', 'دِي'], audio: 'madd-05' },
  { id: 6, letter: 'ل', forms: ['لَا', 'لُو', 'لِي'], audio: 'madd-06' },
];

/* مكان الحرف في الكلمة: لكل حرف الكلمات اللي بنسأل عليها «الحرف فين؟»،
   وكل كلمة معاها مكان الحرف فيها: first = أول الكلمة، middle = وسطها، last = آخرها.
   شرط الكلمات: الحرف بيظهر فيها مرة واحدة بس (مش مرتين)، والشكل اللي بيظهر بيه
   هو نفس الحرف، و«ال» التعريف ما بتتحسبش بداية كلمة.
   الحرف اللي ملقيناش له كلمة طبيعية في مكان معيّن، المكان ده بيتشال بدل ما نحط
   كلمة غريبة على طفل. */
export const LETTER_POSITIONS = [
  { id: 1, words: [{ word: 'أَسَد', pos: 'first' }, { word: 'رَأْس', pos: 'middle' }] },
  { id: 2, words: [{ word: 'بَطَّة', pos: 'first' }, { word: 'خُبْز', pos: 'middle' }, { word: 'قَلْب', pos: 'last' }] },
  { id: 3, words: [{ word: 'تُفَّاحَة', pos: 'first' }, { word: 'كِتَاب', pos: 'middle' }, { word: 'بِنْت', pos: 'last' }] },
  { id: 4, words: [{ word: 'ثَعْلَب', pos: 'first' }] },
  { id: 5, words: [{ word: 'جَمَل', pos: 'first' }, { word: 'نَجْمَة', pos: 'middle' }, { word: 'ثَلْج', pos: 'last' }] },
  { id: 6, words: [{ word: 'حُصَان', pos: 'first' }, { word: 'سَحَاب', pos: 'middle' }, { word: 'مِفْتَاح', pos: 'last' }] },
  { id: 7, words: [{ word: 'خَرُوف', pos: 'first' }, { word: 'نَخْلَة', pos: 'middle' }, { word: 'مِطْبَخ', pos: 'last' }] },
  { id: 8, words: [{ word: 'دَجَاجَة', pos: 'first' }, { word: 'مَدْرَسَة', pos: 'middle' }, { word: 'وَلَد', pos: 'last' }] },
  { id: 9, words: [{ word: 'ذُرَة', pos: 'first' }, { word: 'أُذُن', pos: 'middle' }] },
  { id: 10, words: [{ word: 'رِيشَة', pos: 'first' }, { word: 'قِرْد', pos: 'middle' }, { word: 'بَحْر', pos: 'last' }] },
  { id: 11, words: [{ word: 'زَرَافَة', pos: 'first' }, { word: 'جَزَر', pos: 'middle' }, { word: 'مَوْز', pos: 'last' }] },
  { id: 12, words: [{ word: 'سَمَكَة', pos: 'first' }, { word: 'مِسْطَرَة', pos: 'middle' }, { word: 'جَرَس', pos: 'last' }] },
  { id: 13, words: [{ word: 'شَمْس', pos: 'first' }, { word: 'فَرَاشَة', pos: 'middle' }, { word: 'قِرْش', pos: 'last' }] },
  { id: 14, words: [{ word: 'صَقْر', pos: 'first' }, { word: 'عُصْفُور', pos: 'middle' }, { word: 'مِقَصّ', pos: 'last' }] },
  { id: 15, words: [{ word: 'ضِفْدَع', pos: 'first' }, { word: 'بَيْضَة', pos: 'middle' }, { word: 'أَرْض', pos: 'last' }] },
  { id: 16, words: [{ word: 'طَيَّارَة', pos: 'first' }, { word: 'قِطَّة', pos: 'middle' }, { word: 'خَطّ', pos: 'last' }] },
  { id: 17, words: [{ word: 'ظَرْف', pos: 'first' }, { word: 'نَظَّارَة', pos: 'middle' }, { word: 'حَظّ', pos: 'last' }] },
  { id: 18, words: [{ word: 'عِنَب', pos: 'first' }, { word: 'لُعْبَة', pos: 'middle' }, { word: 'شَارِع', pos: 'last' }] },
  { id: 19, words: [{ word: 'غَزَالَة', pos: 'first' }, { word: 'أُغْنِيَة', pos: 'middle' }] },
  { id: 20, words: [{ word: 'فِيل', pos: 'first' }, { word: 'خُفَّاش', pos: 'middle' }, { word: 'هَاتِف', pos: 'last' }] },
  { id: 21, words: [{ word: 'قَمَر', pos: 'first' }, { word: 'بَقَرَة', pos: 'middle' }, { word: 'وَرَق', pos: 'last' }] },
  { id: 22, words: [{ word: 'كَلْب', pos: 'first' }, { word: 'سُكَّر', pos: 'middle' }, { word: 'دِيك', pos: 'last' }] },
  { id: 23, words: [{ word: 'لَيْمُون', pos: 'first' }, { word: 'قَلَم', pos: 'middle' }, { word: 'عَسَل', pos: 'last' }] },
  { id: 24, words: [{ word: 'مِلْعَقَة', pos: 'first' }, { word: 'نَمْلَة', pos: 'middle' }, { word: 'فَم', pos: 'last' }] },
  { id: 25, words: [{ word: 'نَحْلَة', pos: 'first' }, { word: 'شَنْطَة', pos: 'middle' }, { word: 'لِسَان', pos: 'last' }] },
  { id: 26, words: [{ word: 'هَدِيَّة', pos: 'first' }, { word: 'نَهْر', pos: 'middle' }, { word: 'وَجْه', pos: 'last' }] },
  { id: 27, words: [{ word: 'وَرْدَة', pos: 'first' }, { word: 'لَوْن', pos: 'middle' }, { word: 'جِرْو', pos: 'last' }] },
  { id: 28, words: [{ word: 'يَد', pos: 'first' }, { word: 'بَيْت', pos: 'middle' }, { word: 'كُرْسِي', pos: 'last' }] },
];

export function letterPositions(letter) {
  if (!letter) return [];
  const found = LETTER_POSITIONS.find((x) => x.id === letter.id);
  return found ? found.words : [];
}

export const LEVELS = [
  {
    id: 'letters-1', kind: 'letters', activity: 'trace', title: 'المستوى الأول',
    sub: 'أ · ب · ت · ث · ج · ح', color: 'bg-sun', emoji: '✍️', letters: [1, 2, 3, 4, 5, 6],
  },
  {
    id: 'letters-2', kind: 'letters', activity: 'match', title: 'المستوى الثاني',
    sub: 'خ · د · ذ · ر · ز · س', color: 'bg-aqua', emoji: '🧩', letters: [7, 8, 9, 10, 11, 12],
  },
  {
    id: 'letters-3', kind: 'letters', activity: 'memory', title: 'المستوى الثالث',
    sub: 'ش · ص · ض · ط · ظ · ع', color: 'bg-leaf', emoji: '🃏', letters: [13, 14, 15, 16, 17, 18],
  },
  {
    id: 'letters-4', kind: 'letters', activity: 'odd', title: 'المستوى الرابع',
    sub: 'غ · ف · ق · ك · ل · م', color: 'bg-bubble', emoji: '🔍', letters: [19, 20, 21, 22, 23, 24],
  },
  {
    id: 'letters-5', kind: 'letters', activity: 'word', title: 'المستوى الخامس',
    sub: 'ن · ه · و · ي', color: 'bg-tangerine', emoji: '🔤', letters: [25, 26, 27, 28],
  },
  {
    id: 'letters-6', kind: 'letters', activity: 'position', title: 'المستوى السادس',
    sub: 'ب · ج · س · ع · ك · ن', color: 'bg-grape', emoji: '📍', letters: [2, 5, 12, 18, 22, 25],
  },
  {
    id: 'madd-1', kind: 'madd', activity: 'listen', title: 'المد الأول',
    sub: 'با · بو · بي', color: 'bg-grape', emoji: '🎵', madd: [1, 2, 3],
  },
  {
    id: 'madd-2', kind: 'madd', activity: 'color', title: 'المد التاني',
    sub: 'جا · جو · جي', color: 'bg-aqua', emoji: '🎨', madd: [4, 5, 6],
  },
  {
    id: 'numbers-1', kind: 'numbers', activity: 'tapcount', title: 'الأرقام الأولى',
    sub: 'من صفر لعشرة', color: 'bg-sun', emoji: '🔢', numbers: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  },
  {
    id: 'numbers-2', kind: 'numbers', activity: 'dots', title: 'الأرقام التانية',
    sub: 'من حداشر لعشرين', color: 'bg-leaf', emoji: '✏️', numbers: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
  },
];

/* تصنيفات الألعاب: كل لعبة ليها تصنيف أساسي واحد بس، وشرائح شاشة الأنشطة
   بتتبني من التصنيفات اللي موجودة فعلاً في الألعاب — مش من قائمة ثابتة. */
export const CATEGORIES = [
  { key: 'thinking', label: 'تفكير', color: 'bg-grape' },
  { key: 'math', label: 'حساب', color: 'bg-aqua' },
  { key: 'colors', label: 'ألوان', color: 'bg-leaf' },
  { key: 'puzzles', label: 'بازل وموسيقى', color: 'bg-tangerine' },
  { key: 'review', label: 'مراجعة', color: 'bg-bubble' },
];

export const ACTIVITIES = {
  trace: { name: 'تتبّع الحرف', emoji: '✍️', cat: 'thinking' },
  match: { name: 'وصّل الحرف بالصورة', emoji: '🧩', cat: 'thinking' },
  memory: { name: 'الذاكرة', emoji: '🃏', cat: 'thinking' },
  odd: { name: 'المختلف', emoji: '🔍', cat: 'thinking' },
  word: { name: 'رتّب الكلمة', emoji: '🔤', cat: 'review' },
  listen: { name: 'اسمع واختار', emoji: '👂', cat: 'review' },
  color: { name: 'لوّن', emoji: '🎨', cat: 'colors' },
  tapcount: { name: 'عدّ باللمس', emoji: '👆', cat: 'math' },
  dots: { name: 'وصّل النقط', emoji: '✏️', cat: 'math' },
  order: { name: 'رتّب الحروف', emoji: '🪜', cat: 'review' },
  find: { name: 'دور على الحرف', emoji: '🔎', cat: 'review' },
  first: { name: 'الحرف الأول', emoji: '🖼️', cat: 'review' },
  countmatch: { name: 'وصّل الرقم بالمجموعة', emoji: '🧮', cat: 'math' },
  spell: { name: 'هجّي الكلمة', emoji: '🔤', cat: 'review' },
  wordpic: { name: 'حرف وكلمة', emoji: '🖼️', cat: 'review' },
  position: { name: 'الحرف فين؟', emoji: '📍', cat: 'review' },
  numpad: { name: 'لوحة الأرقام', emoji: '⌨️', cat: 'math' },
  balloons: { name: 'بالونات الأرقام', emoji: '🎈', cat: 'math' },
  seq: { name: 'الأرقام الناقصة', emoji: '🔢', cat: 'math' },
  add: { name: 'اجمع', emoji: '➕', cat: 'math' },
  moreless: { name: 'مين أكتر؟', emoji: '⚖️', cat: 'math' },
  patterns: { name: 'الأنماط', emoji: '🔁', cat: 'thinking' },
  shapes: { name: 'الأشكال', emoji: '🔺', cat: 'thinking' },
  findcolor: { name: 'لاقي اللون', emoji: '🎨', cat: 'colors' },
  sizecmp: { name: 'الكبير والصغير', emoji: '📏', cat: 'thinking' },
  missing: { name: 'إيه الناقص؟', emoji: '❓', cat: 'thinking' },
  ntrace: { name: 'اكتب الرقم', emoji: '✏️', cat: 'math' },
  colortrain: { name: 'قطار الألوان', emoji: '🚂', cat: 'colors' },
  colorcards: { name: 'بطاقات الألوان', emoji: '🃏', cat: 'colors' },
  wildfarm: { name: 'البرية والمزرعة', emoji: '🌍', cat: 'review' },
  babymatch: { name: 'الأم وصغيرها', emoji: '🐣', cat: 'review' },
  animalsound: { name: 'اسمع الصوت واختار', emoji: '👂', cat: 'review' },
  puzzle: { name: 'البازل', emoji: '🧩', cat: 'puzzles' },
  music: { name: 'الآلة الموسيقية', emoji: '🎹', cat: 'puzzles' },
  quiz: { name: 'امتحان صغير', emoji: '🎯', cat: 'review' },
  firstsound: { name: 'أول صوت', emoji: '🗣️', cat: 'review' },
  soundhunt: { name: 'صوت الحرف', emoji: '👂', cat: 'review' },
};

/* تصنيف اللعبة الأساسي — أي لعبة جديدة من غير تصنيف بتتحسب «تفكير» */
export function activityCat(key) {
  const found = ACTIVITIES[key];
  return found && found.cat ? found.cat : 'thinking';
}

/* التصنيفات الموجودة فعلاً في مجموعة ألعاب، بترتيب CATEGORIES */
export function categoriesOf(keys) {
  const present = new Set((keys || []).map((key) => activityCat(key)));
  return CATEGORIES.filter((cat) => present.has(cat.key));
}

/* عدد الألعاب في التطبيق كله: كل نوع نشاط مرة واحدة */
export const GAMES_TOTAL = Object.keys(ACTIVITIES).length;

/* الألعاب المعروضة في قسم الألعاب */
export const SKILL_GAMES = ['quiz', 'puzzle', 'music', 'patterns', 'shapes', 'findcolor', 'colortrain', 'colorcards', 'sizecmp', 'missing', 'memory', 'odd', 'order', 'countmatch', 'balloons', 'moreless', 'add', 'seq', 'firstsound', 'soundhunt', 'position', 'wildfarm', 'babymatch', 'animalsound'];


export const COUNT_EMOJIS = ['🍎', '⭐', '🐟', '🌹', '🍌', '🚗', '🐝', '🎈'];

export const ODD_SETS = [
  ['🦁', '🐴', '🐑', '🐘', '🦒', '🐸'],
  ['🍎', '🍌', '🍇', '🍋', '🍉', '🍓'],
  ['🚗', '✈️', '🚕', '🚌', '🚲', '🚂'],
  ['🎈', '🧸', '🪀', '⚽', '🎮', '🪁'],
  ['🌹', '🌻', '🌷', '🌼', '🌺', '🌸'],
];

export const PALETTE = ['#FF3B30', '#FFD93D', '#5BD3F5', '#22C55E', '#FF6BC1', '#B692F7', '#FF9A3D', '#8B5A2B'];

/* ------------------------------------------------------------------ utils */

export function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function pickOne(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

const DIACRITICS = /[\u064B-\u065F\u0670\u06D6-\u06ED]/g;

export function stripDiacritics(word) {
  return word.replace(DIACRITICS, '');
}

export function levelItems(level) {
  if (level.kind === 'letters') return level.letters.map((id) => LETTERS[id - 1]).filter(Boolean);
  if (level.kind === 'enLetters') return level.letters.map((id) => EN_LETTERS[id - 1]).filter(Boolean);
  if (level.kind === 'numbers') return level.numbers.map((n) => NUMBERS[n]).filter(Boolean);
  if (level.kind === 'enNumbers') return level.numbers.map((n) => EN_NUMBERS[n - 1]).filter(Boolean);
  return level.madd.map((id) => MADD[id - 1]).filter(Boolean);
}

/* مجمّع البدائل اللي الألعاب بتجيب منه الاختيارات الغلط:
   عربي للعربي وإنجليزي للإنجليزي، عشان الاختيارات تبقى من نفس اللغة. */
export function letterPool(level) {
  return level && level.kind === 'enLetters' ? EN_LETTERS : LETTERS;
}

export function numberPool(level) {
  return level && level.kind === 'enNumbers' ? EN_NUMBERS : NUMBERS;
}

/* كلمات التهجية الإنجليزية؛ العربي بيرجع null وبياخد قائمته من games2 */
export function spellPool(level) {
  return level && level.kind === 'enLetters' ? EN_SPELL : null;
}

export function spellAlphabet(level) {
  return level && level.kind === 'enLetters' ? 'abcdefghijklmnopqrstuvwxyz' : 'بتلمنكسرحجدفص';
}
