/* محتوى مسار الإنجليزي — في ملف لوحده عشان العربي يفضل زي ما هو.
   كل حرف ليه: الشكل الكبير والصغير، اسم الحرف، صوته الصوتي (phonics)،
   كلمة تبدأ بيه + معناها بالعربي + طريقة نطقها بالحروف العربي، وإيموجي الصورة.
   أسماء ملفات الصوت مربوطة بالحرف نفسه (en/letter-a) مش بترتيبه،
   فأي إعادة ترتيب مش بتبدّل الصوت. */

export const EN_AUDIO_DIR = 'en';

export const EN_LETTERS = [
  { id: 1, upper: 'A', lower: 'a', l: 'A', latin: true, name: 'ay', nameAr: 'إيه', sound: 'ah', soundAr: 'آ', word: 'Apple', wordAr: 'تفاحة', pron: 'آبل', emoji: '🍎', audio: 'en/letter-a', nameAudio: 'en/name-a', soundAudio: 'en/sound-a', wordAudio: 'en/word-a' },
  { id: 2, upper: 'B', lower: 'b', l: 'B', latin: true, name: 'bee', nameAr: 'بي', sound: 'buh', soundAr: 'بَ', word: 'Ball', wordAr: 'كورة', pron: 'بول', emoji: '⚽', audio: 'en/letter-b', nameAudio: 'en/name-b', soundAudio: 'en/sound-b', wordAudio: 'en/word-b' },
  { id: 3, upper: 'C', lower: 'c', l: 'C', latin: true, name: 'see', nameAr: 'سي', sound: 'kuh', soundAr: 'كَ', word: 'Cat', wordAr: 'قطة', pron: 'كات', emoji: '🐱', audio: 'en/letter-c', nameAudio: 'en/name-c', soundAudio: 'en/sound-c', wordAudio: 'en/word-c' },
  { id: 4, upper: 'D', lower: 'd', l: 'D', latin: true, name: 'dee', nameAr: 'دي', sound: 'duh', soundAr: 'دَ', word: 'Dog', wordAr: 'كلب', pron: 'دوج', emoji: '🐶', audio: 'en/letter-d', nameAudio: 'en/name-d', soundAudio: 'en/sound-d', wordAudio: 'en/word-d' },
  { id: 5, upper: 'E', lower: 'e', l: 'E', latin: true, name: 'ee', nameAr: 'إي', sound: 'eh', soundAr: 'إِ', word: 'Egg', wordAr: 'بيضة', pron: 'إيج', emoji: '🥚', audio: 'en/letter-e', nameAudio: 'en/name-e', soundAudio: 'en/sound-e', wordAudio: 'en/word-e' },
  { id: 6, upper: 'F', lower: 'f', l: 'F', latin: true, name: 'ef', nameAr: 'إف', sound: 'fff', soundAr: 'فِ', word: 'Fish', wordAr: 'سمكة', pron: 'فيش', emoji: '🐟', audio: 'en/letter-f', nameAudio: 'en/name-f', soundAudio: 'en/sound-f', wordAudio: 'en/word-f' },
  { id: 7, upper: 'G', lower: 'g', l: 'G', latin: true, name: 'jee', nameAr: 'جي', sound: 'guh', soundAr: 'جَ', word: 'Grapes', wordAr: 'عنب', pron: 'جريبس', emoji: '🍇', audio: 'en/letter-g', nameAudio: 'en/name-g', soundAudio: 'en/sound-g', wordAudio: 'en/word-g' },
  { id: 8, upper: 'H', lower: 'h', l: 'H', latin: true, name: 'aitch', nameAr: 'إيتش', sound: 'huh', soundAr: 'هَ', word: 'Hat', wordAr: 'قبعة', pron: 'هات', emoji: '🎩', audio: 'en/letter-h', nameAudio: 'en/name-h', soundAudio: 'en/sound-h', wordAudio: 'en/word-h' },
  { id: 9, upper: 'I', lower: 'i', l: 'I', latin: true, name: 'eye', nameAr: 'آي', sound: 'ih', soundAr: 'إِ', word: 'Ice cream', wordAr: 'آيس كريم', pron: 'آيس كريم', emoji: '🍦', audio: 'en/letter-i', nameAudio: 'en/name-i', soundAudio: 'en/sound-i', wordAudio: 'en/word-i' },
  { id: 10, upper: 'J', lower: 'j', l: 'J', latin: true, name: 'jay', nameAr: 'جيه', sound: 'juh', soundAr: 'جِ', word: 'Juice', wordAr: 'عصير', pron: 'جوس', emoji: '🧃', audio: 'en/letter-j', nameAudio: 'en/name-j', soundAudio: 'en/sound-j', wordAudio: 'en/word-j' },
  { id: 11, upper: 'K', lower: 'k', l: 'K', latin: true, name: 'kay', nameAr: 'كيه', sound: 'kuh', soundAr: 'كَ', word: 'Key', wordAr: 'مفتاح', pron: 'كي', emoji: '🔑', audio: 'en/letter-k', nameAudio: 'en/name-k', soundAudio: 'en/sound-k', wordAudio: 'en/word-k' },
  { id: 12, upper: 'L', lower: 'l', l: 'L', latin: true, name: 'el', nameAr: 'إل', sound: 'lll', soundAr: 'لِ', word: 'Lion', wordAr: 'أسد', pron: 'لايون', emoji: '🦁', audio: 'en/letter-l', nameAudio: 'en/name-l', soundAudio: 'en/sound-l', wordAudio: 'en/word-l' },
  { id: 13, upper: 'M', lower: 'm', l: 'M', latin: true, name: 'em', nameAr: 'إم', sound: 'mmm', soundAr: 'مِ', word: 'Moon', wordAr: 'قمر', pron: 'مون', emoji: '🌙', audio: 'en/letter-m', nameAudio: 'en/name-m', soundAudio: 'en/sound-m', wordAudio: 'en/word-m' },
  { id: 14, upper: 'N', lower: 'n', l: 'N', latin: true, name: 'en', nameAr: 'إن', sound: 'nnn', soundAr: 'نِ', word: 'Nose', wordAr: 'مناخير', pron: 'نوز', emoji: '👃', audio: 'en/letter-n', nameAudio: 'en/name-n', soundAudio: 'en/sound-n', wordAudio: 'en/word-n' },
  { id: 15, upper: 'O', lower: 'o', l: 'O', latin: true, name: 'oh', nameAr: 'أو', sound: 'oh', soundAr: 'أو', word: 'Orange', wordAr: 'برتقانة', pron: 'أورنج', emoji: '🍊', audio: 'en/letter-o', nameAudio: 'en/name-o', soundAudio: 'en/sound-o', wordAudio: 'en/word-o' },
  { id: 16, upper: 'P', lower: 'p', l: 'P', latin: true, name: 'pee', nameAr: 'بي', sound: 'puh', soundAr: 'پَ', word: 'Pizza', wordAr: 'بيتزا', pron: 'بيتزا', emoji: '🍕', audio: 'en/letter-p', nameAudio: 'en/name-p', soundAudio: 'en/sound-p', wordAudio: 'en/word-p' },
  { id: 17, upper: 'Q', lower: 'q', l: 'Q', latin: true, name: 'kyoo', nameAr: 'كيو', sound: 'kwuh', soundAr: 'كْوُه', word: 'Queen', wordAr: 'ملكة', pron: 'كوين', emoji: '👑', audio: 'en/letter-q', nameAudio: 'en/name-q', soundAudio: 'en/sound-q', wordAudio: 'en/word-q' },
  { id: 18, upper: 'R', lower: 'r', l: 'R', latin: true, name: 'ar', nameAr: 'آر', sound: 'rrr', soundAr: 'رِ', word: 'Rabbit', wordAr: 'أرنب', pron: 'رابِت', emoji: '🐰', audio: 'en/letter-r', nameAudio: 'en/name-r', soundAudio: 'en/sound-r', wordAudio: 'en/word-r' },
  { id: 19, upper: 'S', lower: 's', l: 'S', latin: true, name: 'ess', nameAr: 'إس', sound: 'sss', soundAr: 'سِ', word: 'Sun', wordAr: 'شمس', pron: 'صَن', emoji: '☀️', audio: 'en/letter-s', nameAudio: 'en/name-s', soundAudio: 'en/sound-s', wordAudio: 'en/word-s' },
  { id: 20, upper: 'T', lower: 't', l: 'T', latin: true, name: 'tee', nameAr: 'تي', sound: 'tuh', soundAr: 'تَ', word: 'Tree', wordAr: 'شجرة', pron: 'تري', emoji: '🌳', audio: 'en/letter-t', nameAudio: 'en/name-t', soundAudio: 'en/sound-t', wordAudio: 'en/word-t' },
  { id: 21, upper: 'U', lower: 'u', l: 'U', latin: true, name: 'you', nameAr: 'يو', sound: 'uh', soundAr: 'أَ', word: 'Umbrella', wordAr: 'شمسية', pron: 'أمبريلا', emoji: '☂️', audio: 'en/letter-u', nameAudio: 'en/name-u', soundAudio: 'en/sound-u', wordAudio: 'en/word-u' },
  { id: 22, upper: 'V', lower: 'v', l: 'V', latin: true, name: 'vee', nameAr: 'ڤي', sound: 'vvv', soundAr: 'ڤِ', word: 'Van', wordAr: 'عربية', pron: 'ڤان', emoji: '🚐', audio: 'en/letter-v', nameAudio: 'en/name-v', soundAudio: 'en/sound-v', wordAudio: 'en/word-v' },
  { id: 23, upper: 'W', lower: 'w', l: 'W', latin: true, name: 'double you', nameAr: 'دابل يو', sound: 'wuh', soundAr: 'وُه', word: 'Watermelon', wordAr: 'بطيخ', pron: 'ووتر ميلون', emoji: '🍉', audio: 'en/letter-w', nameAudio: 'en/name-w', soundAudio: 'en/sound-w', wordAudio: 'en/word-w' },
  { id: 24, upper: 'X', lower: 'x', l: 'X', latin: true, name: 'ex', nameAr: 'إكس', sound: 'ks', soundAr: 'كس', word: 'Box', wordAr: 'صندوق', pron: 'بوكس', emoji: '📦', audio: 'en/letter-x', nameAudio: 'en/name-x', soundAudio: 'en/sound-x', wordAudio: 'en/word-x' },
  { id: 25, upper: 'Y', lower: 'y', l: 'Y', latin: true, name: 'why', nameAr: 'واي', sound: 'yuh', soundAr: 'يَ', word: 'Yo-yo', wordAr: 'يويو', pron: 'يو يو', emoji: '🪀', audio: 'en/letter-y', nameAudio: 'en/name-y', soundAudio: 'en/sound-y', wordAudio: 'en/word-y' },
  { id: 26, upper: 'Z', lower: 'z', l: 'Z', latin: true, name: 'zee', nameAr: 'زي', sound: 'zzz', soundAr: 'زِ', word: 'Zebra', wordAr: 'حمار وحشي', pron: 'زيبرا', emoji: '🦓', audio: 'en/letter-z', nameAudio: 'en/name-z', soundAudio: 'en/sound-z', wordAudio: 'en/word-z' },
];

export const EN_NUMBERS = [
  { n: 1, word: 'One', wordAr: 'واحد', audio: 'en/num-01' },
  { n: 2, word: 'Two', wordAr: 'اتنين', audio: 'en/num-02' },
  { n: 3, word: 'Three', wordAr: 'تلاتة', audio: 'en/num-03' },
  { n: 4, word: 'Four', wordAr: 'أربعة', audio: 'en/num-04' },
  { n: 5, word: 'Five', wordAr: 'خمسة', audio: 'en/num-05' },
  { n: 6, word: 'Six', wordAr: 'ستة', audio: 'en/num-06' },
  { n: 7, word: 'Seven', wordAr: 'سبعة', audio: 'en/num-07' },
  { n: 8, word: 'Eight', wordAr: 'تمانية', audio: 'en/num-08' },
  { n: 9, word: 'Nine', wordAr: 'تسعة', audio: 'en/num-09' },
  { n: 10, word: 'Ten', wordAr: 'عشرة', audio: 'en/num-10' },
  { n: 11, word: 'Eleven', wordAr: 'حداشر', audio: 'en/num-11' },
  { n: 12, word: 'Twelve', wordAr: 'اتناشر', audio: 'en/num-12' },
  { n: 13, word: 'Thirteen', wordAr: 'تلتاشر', audio: 'en/num-13' },
  { n: 14, word: 'Fourteen', wordAr: 'أربعتاشر', audio: 'en/num-14' },
  { n: 15, word: 'Fifteen', wordAr: 'خمستاشر', audio: 'en/num-15' },
  { n: 16, word: 'Sixteen', wordAr: 'ستاشر', audio: 'en/num-16' },
  { n: 17, word: 'Seventeen', wordAr: 'سبعتاشر', audio: 'en/num-17' },
  { n: 18, word: 'Eighteen', wordAr: 'تمنتاشر', audio: 'en/num-18' },
  { n: 19, word: 'Nineteen', wordAr: 'تسعتاشر', audio: 'en/num-19' },
  { n: 20, word: 'Twenty', wordAr: 'عشرين', audio: 'en/num-20' },
];

/* الكلمات الأولى: ألوان · حيوانات · جسم الإنسان · فاكهة وخضار */
export const EN_WORDS = {
  colors: {
    key: 'colors',
    title: 'الألوان',
    emoji: '🎨',
    color: 'bg-bubble',
    items: [
      { en: 'Red', ar: 'أحمر', emoji: '🔴', hex: '#E23B3B', audio: 'en/words/color-red' },
      { en: 'Blue', ar: 'أزرق', emoji: '🔵', hex: '#2F6FE0', audio: 'en/words/color-blue' },
      { en: 'Yellow', ar: 'أصفر', emoji: '🟡', hex: '#F5C518', audio: 'en/words/color-yellow' },
      { en: 'Green', ar: 'أخضر', emoji: '🟢', hex: '#21A55B', audio: 'en/words/color-green' },
      { en: 'Orange', ar: 'برتقالي', emoji: '🟠', hex: '#F08A24', audio: 'en/words/color-orange' },
      { en: 'Purple', ar: 'بنفسجي', emoji: '🟣', hex: '#8B5CF6', audio: 'en/words/color-purple' },
      { en: 'Pink', ar: 'وردي', emoji: '🌸', hex: '#F06BA8', audio: 'en/words/color-pink' },
      { en: 'Brown', ar: 'بني', emoji: '🟤', hex: '#8B5A2B', audio: 'en/words/color-brown' },
      { en: 'Black', ar: 'أسود', emoji: '⚫', hex: '#14224A', audio: 'en/words/color-black' },
      { en: 'White', ar: 'أبيض', emoji: '⚪', hex: '#FFFFFF', audio: 'en/words/color-white' },
    ],
  },
  animals: {
    key: 'animals',
    title: 'الحيوانات',
    emoji: '🦁',
    color: 'bg-leaf',
    items: [
      { en: 'Cat', ar: 'قطة', emoji: '🐱', audio: 'en/words/animal-cat' },
      { en: 'Dog', ar: 'كلب', emoji: '🐶', audio: 'en/words/animal-dog' },
      { en: 'Cow', ar: 'بقرة', emoji: '🐄', audio: 'en/words/animal-cow' },
      { en: 'Horse', ar: 'حصان', emoji: '🐴', audio: 'en/words/animal-horse' },
      { en: 'Sheep', ar: 'خروف', emoji: '🐑', audio: 'en/words/animal-sheep' },
      { en: 'Duck', ar: 'بطة', emoji: '🦆', audio: 'en/words/animal-duck' },
      { en: 'Lion', ar: 'أسد', emoji: '🦁', audio: 'en/words/animal-lion' },
      { en: 'Elephant', ar: 'فيل', emoji: '🐘', audio: 'en/words/animal-elephant' },
      { en: 'Monkey', ar: 'قرد', emoji: '🐒', audio: 'en/words/animal-monkey' },
      { en: 'Rabbit', ar: 'أرنب', emoji: '🐰', audio: 'en/words/animal-rabbit' },
      { en: 'Fish', ar: 'سمكة', emoji: '🐟', audio: 'en/words/animal-fish' },
      { en: 'Bird', ar: 'عصفورة', emoji: '🐦', audio: 'en/words/animal-bird' },
    ],
  },
  body: {
    key: 'body',
    title: 'جسم الإنسان',
    emoji: '🧒',
    color: 'bg-tangerine',
    items: [
      { en: 'Head', ar: 'راس', emoji: '🙂', audio: 'en/words/body-head' },
      { en: 'Eye', ar: 'عين', emoji: '👁️', audio: 'en/words/body-eye' },
      { en: 'Ear', ar: 'ودن', emoji: '👂', audio: 'en/words/body-ear' },
      { en: 'Nose', ar: 'مناخير', emoji: '👃', audio: 'en/words/body-nose' },
      { en: 'Mouth', ar: 'بق', emoji: '👄', audio: 'en/words/body-mouth' },
      { en: 'Hand', ar: 'إيد', emoji: '✋', audio: 'en/words/body-hand' },
      { en: 'Foot', ar: 'رِجل', emoji: '🦶', audio: 'en/words/body-foot' },
      { en: 'Hair', ar: 'شعر', emoji: '💇', audio: 'en/words/body-hair' },
      { en: 'Teeth', ar: 'سنان', emoji: '🦷', audio: 'en/words/body-teeth' },
      { en: 'Arm', ar: 'دراع', emoji: '💪', audio: 'en/words/body-arm' },
      { en: 'Leg', ar: 'ساق', emoji: '🦵', audio: 'en/words/body-leg' },
      { en: 'Face', ar: 'وش', emoji: '😊', audio: 'en/words/body-face' },
    ],
  },
  fruits: {
    key: 'fruits',
    title: 'فاكهة وخضار',
    emoji: '🍎',
    color: 'bg-grape',
    items: [
      { en: 'Apple', ar: 'تفاحة', emoji: '🍎', audio: 'en/words/fruit-apple' },
      { en: 'Banana', ar: 'موزة', emoji: '🍌', audio: 'en/words/fruit-banana' },
      { en: 'Orange', ar: 'برتقانة', emoji: '🍊', audio: 'en/words/fruit-orange' },
      { en: 'Grapes', ar: 'عنب', emoji: '🍇', audio: 'en/words/fruit-grapes' },
      { en: 'Watermelon', ar: 'بطيخ', emoji: '🍉', audio: 'en/words/fruit-watermelon' },
      { en: 'Strawberry', ar: 'فراولة', emoji: '🍓', audio: 'en/words/fruit-strawberry' },
      { en: 'Mango', ar: 'مانجا', emoji: '🥭', audio: 'en/words/fruit-mango' },
      { en: 'Lemon', ar: 'ليمون', emoji: '🍋', audio: 'en/words/fruit-lemon' },
      { en: 'Carrot', ar: 'جزر', emoji: '🥕', audio: 'en/words/veg-carrot' },
      { en: 'Tomato', ar: 'طماطم', emoji: '🍅', audio: 'en/words/veg-tomato' },
      { en: 'Potato', ar: 'بطاطس', emoji: '🥔', audio: 'en/words/veg-potato' },
      { en: 'Onion', ar: 'بصل', emoji: '🧅', audio: 'en/words/veg-onion' },
      { en: 'Cucumber', ar: 'خيار', emoji: '🥒', audio: 'en/words/veg-cucumber' },
      { en: 'Pepper', ar: 'فلفل', emoji: '🫑', audio: 'en/words/veg-pepper' },
      { en: 'Corn', ar: 'درة', emoji: '🌽', audio: 'en/words/veg-corn' },
      { en: 'Eggplant', ar: 'بتنجان', emoji: '🍆', audio: 'en/words/veg-eggplant' },
    ],
  },
};

export const EN_WORD_GROUPS = ['colors', 'animals', 'body', 'fruits'];

/* ألوان مجموعات الحروف: خمس مجموعات زي الترتيب الإنجليزي */
export const EN_LETTER_TINTS = ['bg-bubble', 'bg-aqua', 'bg-leaf', 'bg-grape', 'bg-tangerine'];

/* نص النطق: اسم الحرف لوحده («A.») وW استثناء («Double you.»)،
   وصوت الحرف بصيغة «A says ah.» لأن «ah. ah.» لوحدها مش بتتنطق صح. */
export function enNameSpeech(letter) {
  if (!letter) return '';
  return letter.upper === 'W' ? 'Double you.' : `${letter.upper}.`;
}

export function enSoundSpeech(letter) {
  if (!letter) return '';
  return `${letter.upper} says ${letter.sound}. ${letter.upper} says ${letter.sound}.`;
}

export function enLetterSpeech(letter) {
  if (!letter) return '';
  return `${letter.upper}. ${letter.upper} for ${letter.word}.`;
}

export function enLetterTint(id) {
  return EN_LETTER_TINTS[Math.min(EN_LETTER_TINTS.length - 1, Math.floor((id - 1) / 6))];
}

/* ألعاب الحروف الإنجليزية — نفس محرّك ألعاب العربي */
export const EN_LETTER_GAMES = ['trace', 'match', 'memory', 'first', 'find', 'order', 'word', 'wordpic', 'odd', 'spell'];
export const EN_NUMBER_GAMES = ['tapcount', 'countmatch', 'ntrace', 'balloons'];

/* كلمات قصيرة للت هجية بالإنجليزي */
export const EN_SPELL = [
  { w: 'Cat', emoji: '🐱' },
  { w: 'Dog', emoji: '🐶' },
  { w: 'Sun', emoji: '☀️' },
  { w: 'Ball', emoji: '⚽' },
  { w: 'Fish', emoji: '🐟' },
  { w: 'Moon', emoji: '🌙' },
  { w: 'Egg', emoji: '🥚' },
  { w: 'Key', emoji: '🔑' },
  { w: 'Tree', emoji: '🌳' },
  { w: 'Box', emoji: '📦' },
];

export function enLetterLevel(activity, seed = 0) {
  const start = Math.max(0, Math.min(EN_LETTERS.length - 5, seed));
  return {
    id: `en-let-${activity}-${start}`,
    kind: 'enLetters',
    activity,
    letters: EN_LETTERS.slice(start, start + 5).map((x) => x.id),
    title: 'نشاط إنجليزي',
    sub: '',
    color: 'bg-aqua',
    emoji: '🔤',
  };
}

export function enNumberLevel(activity, seed = 0) {
  const start = Math.max(1, Math.min(EN_NUMBERS.length - 5, seed || 1));
  return {
    id: `en-num-${activity}-${start}`,
    kind: 'enNumbers',
    activity,
    numbers: EN_NUMBERS.slice(start - 1, start + 4).map((x) => x.n),
    title: 'نشاط أرقام إنجليزي',
    sub: '',
    color: 'bg-aqua',
    emoji: '🔢',
  };
}
