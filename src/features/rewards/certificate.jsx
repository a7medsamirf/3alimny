'use client';

/* شهادة إنجاز: صفحة واحدة قابلة للطباعة، فيها ملخّص اللي الطفل عمله.
   بتتفتح من شاشة الأهل، والاسم اختياري — لو مفيش اسم بتكتب «بطل علّمني». */

import { useState } from 'react';
import { LETTERS, NUMBERS, arabicNumber } from '@/data/curriculum';
import { BackButton, NumText, ScreenShell } from '@/components/ui';
import { daysText, streakDays, totalDays } from '@/features/rewards/daily';
import { STICKERS } from '@/features/rewards/stickers';

const MONTHS = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
];

const arNum = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);

function todayText() {
  const d = new Date();
  return `${arNum(d.getDate())} ${MONTHS[d.getMonth()]} ${arNum(d.getFullYear())}`;
}

function Stat({ emoji, value, label, color }) {
  return (
    <div className={`rounded-xl border-[3px] border-ink ${color} px-2 py-2 text-center`}>
      <p className="text-lg leading-none">{emoji}</p>
      <p className="mt-1 text-[1.4rem] font-black leading-none">{value}</p>
      <p className="mt-1 text-[0.62rem] font-black text-ink/60">{label}</p>
    </div>
  );
}

export function CertificateScreen({ progress, levels = [], onBack, onName }) {
  const [name, setName] = useState(progress.name || '');
  const doneLevels = levels.filter((l) => progress.completed[l.id]).length;
  const stickers = STICKERS.filter((s) => (progress.stickers || {})[s.id]).length;
  const lettersDone = levels
    .filter((l) => l.kind === 'letters' && progress.completed[l.id])
    .reduce((n, l) => n + (l.letters ? l.letters.length : 0), 0);
  const numbersDone = levels
    .filter((l) => l.kind === 'numbers' && progress.completed[l.id])
    .reduce((n, l) => n + (l.numbers ? l.numbers.length : 0), 0);

  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2 no-print">
        <div className="min-w-0">
          <h2 className="section-title">شهادة إنجاز</h2>
          <p className="section-sub">اطبعها أو صوّرها وعلّقها للطفل</p>
        </div>
        <BackButton onClick={onBack} />
      </div>

      <div className="brutal mb-3 bg-white p-3 no-print">
        <label className="block text-sm font-black" htmlFor="kid-name">
          اسم الطفل (اختياري)
        </label>
        <div className="mt-1.5 flex gap-2">
          <input
            id="kid-name"
            value={name}
            onChange={(e) => setName(e.target.value.slice(0, 24))}
            placeholder="اكتب الاسم هنا"
            className="min-w-0 flex-1 rounded-xl border-[3px] border-ink bg-cream px-3 py-2 text-base font-black outline-none"
          />
          <button
            type="button"
            onClick={() => onName && onName(name.trim())}
            className="brutal-btn shrink-0 bg-leaf px-4 py-2 text-sm font-black text-white"
          >
            احفظ
          </button>
        </div>
        <p className="mt-1 text-[0.68rem] font-bold text-ink/50">
          الاسم بيتحفظ على الجهاز وبس، ومش بيتبعت لأي مكان.
        </p>
      </div>

      {/* الشهادة نفسها */}
      <div className="print-sheet rounded-2xl border-[3px] border-ink bg-cream p-4 text-center shadow-hard">
        <div className="rounded-xl border-[3px] border-dashed border-ink/35 p-4">
          <p className="text-2xl font-black leading-none">🏅</p>
          <p className="mt-1 text-[1.35rem] font-black leading-tight">شهادة إنجاز</p>
          <p className="mt-0.5 text-[0.7rem] font-black text-ink/55">علّمني · رياض الأطفال</p>

          <p className="mt-4 text-[0.72rem] font-bold text-ink/55">الشهادة دي لـ</p>
          <p className="mt-1 text-2xl font-black leading-tight">{progress.name ? progress.name : 'بطل علّمني'}</p>
          <p className="mt-2 text-[0.75rem] font-bold leading-relaxed text-ink/60">
            <NumText
              text={`عشان خلّص ${arabicNumber(doneLevels)} من ${arabicNumber(levels.length)} مستويات، وجمع ${arabicNumber(
                progress.stars
              )} نجمة`}
            />
          </p>

          <div className="mt-3 grid grid-cols-3 gap-2">
            <Stat emoji="⭐" value={arabicNumber(progress.stars)} label="نجمة" color="bg-sun" />
            <Stat emoji="🔤" value={`${arabicNumber(lettersDone)}/${arabicNumber(LETTERS.length)}`} label="حرف" color="bg-bubble" />
            <Stat emoji="🔢" value={`${arabicNumber(numbersDone)}/${arabicNumber(NUMBERS.length)}`} label="رقم" color="bg-aqua" />
            <Stat emoji="🏁" value={`${arabicNumber(doneLevels)}/${arabicNumber(levels.length)}`} label="مستوى" color="bg-leaf" />
            <Stat emoji="🏅" value={`${arabicNumber(stickers)}/${arabicNumber(STICKERS.length)}`} label="ستيكر" color="bg-grape" />
            <Stat emoji="🎯" value={arabicNumber(Object.keys(progress.plays || {}).length)} label="لعبة" color="bg-tangerine" />
          </div>

          <p className="mt-3 text-[0.75rem] font-bold text-ink/60">
            <NumText text={`سلسلة الأيام: ${daysText(streakDays(progress))} ورا بعض`} />
          </p>
          <p className="mt-1 text-[0.75rem] font-bold text-ink/60">
            <NumText text={`لعب ${daysText(totalDays(progress))} في التطبيق`} />
          </p>
          <p className="mt-3 text-[0.7rem] font-black text-ink/60">{todayText()}</p>
          <p className="mt-1 text-[0.58rem] font-bold leading-relaxed text-ink/40">
            ماشي على ترتيب ومواضيع منهج رياض الأطفال المصري — مش تابع لأي جهة رسمية
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          try {
            window.print();
          } catch (e) {
            /* ignore */
          }
        }}
        className="brutal-btn mt-3 w-full bg-sun py-3 text-base font-black no-print"
      >
        🖨️ اطبع الشهادة
      </button>
    </ScreenShell>
  );
}
