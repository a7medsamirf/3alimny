/* بيولّد manifest الأصوات من src/data/english.js — نفس الملفات اللي الكود بيدوّر عليها.
   الاستخدام: node scripts/en-audio-manifest.mjs > /downloads/audio-manifest.md */
import { writeFileSync } from 'node:fs';
import {
  EN_LETTERS,
  EN_NUMBERS,
  EN_WORDS,
  EN_WORD_GROUPS,
  enLetterSpeech,
  enNameSpeech,
  enSoundSpeech,
} from '../src/data/english.js';

const rows = [];
function add(path, text, where, note = '') {
  rows.push({ path, text, where, note });
}

for (const L of EN_LETTERS) {
  add(L.audio, enLetterSpeech(L), `حرف ${L.upper}`, 'الحرف + الكلمة');
  add(L.nameAudio, enNameSpeech(L), `اسم حرف ${L.upper}`, 'الحرف الكبير + نقطة (W: Double you.)');
  add(L.soundAudio, enSoundSpeech(L), `صوت حرف ${L.upper}`, 'صيغة X says …');
  add(L.wordAudio, L.word, `كلمة ${L.upper}`);
}

for (const N of EN_NUMBERS) {
  add(N.audio, N.word, `رقم ${N.n}`);
}

for (const key of EN_WORD_GROUPS) {
  const g = EN_WORDS[key];
  for (const item of g.items) add(item.audio, item.en, `${g.title} · ${item.en}`);
}

const lines = [];
lines.push('# manifest أصوات مسار الإنجليزي');
lines.push('');
lines.push('كل ملف بيتحط في `public/audio/<المسار>.mp3` بنفس الاسم بالظبط.');
lines.push('عمود «النص» هو اللي يتقال في التسجيل بالحرف.');
lines.push('');
lines.push('| # | الملف (public/audio/…) | النص الإنجليزي بالظبط | فين بيستخدم | ملاحظة |');
lines.push('| --- | --- | --- | --- | --- |');
rows.forEach((r, i) => {
  lines.push(`| ${i + 1} | \`${r.path}.mp3\` | ${r.text} | ${r.where} | ${r.note} |`);
});

/* تعليمات الواجهة اللي المستخدم طلب تسجيلها بصوت مصري */
lines.push('');
lines.push('## تعليمات واجهة (مصري) — اختياري بس مفيد');
lines.push('');
lines.push('| الملف | النص |');
lines.push('| --- | --- |');
[
  ['en/ui/tap-letter', 'دوس على الحرف'],
  ['en/ui/listen-choose', 'اسمع واختار الحرف الصح'],
  ['en/ui/connect', 'وصّل الحرف بصورته'],
  ['en/ui/trace', 'ارسم الحرف بصباعك'],
  ['en/ui/good', 'برافو! صح كده'],
  ['en/ui/try-again', 'قربت خالص، جرّب تاني'],
  ['en/ui/finished', 'خلصت الحروف كلها! مبروك'],
].forEach(([p, t]) => lines.push(`| \`${p}.mp3\` | ${t} |`));

lines.push('');
lines.push(`إجمالي ملفات المحتوى: ${rows.length} ملف.`);
lines.push('');

writeFileSync(process.argv[2] || '/tmp/audio-manifest.md', lines.join('\n'));

const csv = ['file,text,where'];
rows.forEach((r) => csv.push(`"${r.path}.mp3","${r.text.replace(/"/g, "'")}","${r.where}"`));
writeFileSync(process.argv[3] || '/tmp/audio-manifest.csv', csv.join('\n'));

console.log(`manifest: ${rows.length} ملفات محتوى`);
