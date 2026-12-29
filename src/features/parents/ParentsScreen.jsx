'use client';

/* شاشة للأهل: تقرير تقدّم حقيقي من بيانات الطفل المحفوظة على الجهاز.
   مفيش أي حاجة بتتبعت للنت — كل الأرقام جاية من localStorage. */

import { useMemo, useState } from 'react';
import { clipUrl, playFile } from '@/lib/audio';
import { ACTIVITIES, arabicNumber, LETTERS, NUMBERS } from '@/data/curriculum';
import { BackButton, NumText, ScreenShell } from '@/components/ui';
import { STICKERS } from '@/features/rewards/stickers';
import { daysText, streakDays, totalDays } from '@/features/rewards/daily';

const TAP = 'ui/tap';
const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

const tapSound = () => playFile(clipUrl(TAP));

function StatCard({ color, label, value, emoji }) {
  return (
    <div className={`brutal p-3 text-center ${color}`}>
      <p className="text-xl leading-none">{emoji}</p>
      <p className="mt-1 text-2xl font-black leading-none">{value}</p>
      <p className="mt-1 text-[0.68rem] font-black text-ink/60">{label}</p>
    </div>
  );
}

function SectionRow({ color, title, done, total, unit = 'مستويات' }) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  return (
    <div className="mb-3 last:mb-0">
      <div className="mb-1 flex items-center justify-between">
        <span className="text-sm font-black">{title}</span>
        <span className="text-xs font-black text-ink/60" dir="rtl">
          {`${arabicNumber(done)} من ${arabicNumber(total)} ${unit}`}
        </span>
      </div>
      <div className="h-3 overflow-hidden rounded-full border-[3px] border-ink bg-white">
        <div className={`h-full ${color}`} style={{ width: `${Math.max(0, Math.min(100, pct))}%` }} />
      </div>
    </div>
  );
}

/* بوابة الأهل: سؤال حساب بسيط قبل ما الشاشة تفتح، عشان الطفل مايمسحش تقدّمه بالغلط */
function gateQuestion() {
  const a = 2 + Math.floor(Math.random() * 8);
  const b = 2 + Math.floor(Math.random() * 8);
  const right = a + b;
  const options = [right];
  while (options.length < 4) {
    const candidate = right + (Math.floor(Math.random() * 9) - 4);
    if (candidate > 1 && !options.includes(candidate)) options.push(candidate);
  }
  const shuffled = options
    .map((value) => ({ value, right: value === right }))
    .sort(() => Math.random() - 0.5);
  return { a, b, right, options: shuffled };
}

function ParentsGate({ onPass, onBack }) {
  const [q] = useState(gateQuestion);
  const [wrong, setWrong] = useState([]);
  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="section-title">للأهل</h2>
          <p className="section-sub">سؤال سريع قبل ما نفتح</p>
        </div>
        <BackButton onClick={onBack} />
      </div>
      <div className="brutal mb-3 bg-white p-5 text-center">
        <p className="text-lg font-black">{`كام يساوي ${arabicNumber(q.a)} + ${arabicNumber(q.b)}؟`}</p>
        <p className="mt-1 text-xs font-bold text-ink/50">ده عشان نعرف إن اللي بيفتح الكبير مش الطفل</p>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        {q.options.map((option) => (
          <button
            key={`g${option.value}`}
            type="button"
            data-right={option.right ? '1' : '0'}
            onClick={() => {
              playFile(clipUrl(TAP));
              if (option.right) {
                onPass();
              } else {
                setWrong((prev) => (prev.includes(option.value) ? prev : [...prev, option.value]));
              }
            }}
            className={`brutal-btn min-h-[4.5rem] bg-white text-3xl font-black ${
              wrong.includes(option.value) ? 'opacity-40' : ''
            }`}
          >
            {arabicNumber(option.value)}
          </button>
        ))}
      </div>
    </ScreenShell>
  );
}

export function ParentsScreen({ progress, levels, onBack, onReset, onCertificate }) {
  const [unlocked, setUnlocked] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const doneLevels = useMemo(() => levels.filter((l) => progress.completed[l.id]), [levels, progress]);

  const lettersDone = doneLevels
    .filter((l) => l.kind === 'letters')
    .reduce((n, l) => n + (l.letters ? l.letters.length : 0), 0);
  const numbersDone = doneLevels
    .filter((l) => l.kind === 'numbers')
    .reduce((n, l) => n + (l.numbers ? l.numbers.length : 0), 0);
  const maddLevels = levels.filter((l) => l.kind === 'madd');
  const maddDone = doneLevels.filter((l) => l.kind === 'madd').length;
  const letterLevels = levels.filter((l) => l.kind === 'letters');
  const numberLevels = levels.filter((l) => l.kind === 'numbers');

  const plays = progress.plays || {};
  const playedKeys = Object.keys(plays).filter((k) => ACTIVITIES[k]);
  const gamesPlayed = playedKeys.length;
  const totalPlays = playedKeys.reduce((n, k) => n + (Number(plays[k]) || 0), 0);
  const stickersDone = STICKERS.filter((item) => (progress.stickers || {})[item.id]).length;

  const lastText = useMemo(() => {
    if (!progress.lastAt) return 'لسه ما اتسجلش';
    try {
      const d = new Date(progress.lastAt);
      const h24 = d.getHours();
      const hour = h24 % 12 === 0 ? 12 : h24 % 12;
      const minutes = String(d.getMinutes()).padStart(2, '0');
      const period = h24 < 12 ? 'الصبح' : h24 < 18 ? 'بعد الظهر' : 'بالليل';
      return `${arabicNumber(d.getDate())} ${MONTHS[d.getMonth()]} — ${arabicNumber(hour)}:${arabicNumber(minutes)} ${period}`;
    } catch (e) {
      return 'لسه ما اتسجلش';
    }
  }, [progress.lastAt]);

  if (!unlocked) return <ParentsGate onPass={() => setUnlocked(true)} onBack={onBack} />;

  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <h2 className="section-title">للأهل</h2>
          <p className="section-sub">تقرير تقدّم الطفل — من غير نت ومن غير حساب</p>
        </div>
        <BackButton onClick={onBack} />
      </div>

      <div className="mb-3 grid grid-cols-2 gap-2.5">
        <StatCard color="bg-sun" emoji="⭐" label="النجوم" value={arabicNumber(progress.stars)} />
        <StatCard
          color="bg-aqua"
          emoji="🏁"
          label="مستويات خلصها"
          value={`${arabicNumber(doneLevels.length)} من ${arabicNumber(levels.length)}`}
        />
        <StatCard
          color="bg-bubble"
          emoji="🔤"
          label="حروف اتعلّمها"
          value={`${arabicNumber(lettersDone)} من ${arabicNumber(LETTERS.length)}`}
        />
        <StatCard
          color="bg-leaf"
          emoji="🔢"
          label="أرقام اتعلّمها"
          value={`${arabicNumber(numbersDone)} من ${arabicNumber(NUMBERS.length)}`}
        />
      </div>

      <button
        type="button"
        onClick={() => {
          tapSound();
          if (onCertificate) onCertificate();
        }}
        className="brutal-btn mb-3 flex w-full items-center gap-3 bg-sun px-3 py-3 text-right"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-[3px] border-ink bg-white text-lg">
          🏅
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-black">شهادة إنجاز</span>
          <span className="block text-[0.68rem] font-bold text-ink/65">اطبعها للطفل — فيها كل اللي عمله</span>
        </span>
        <span className="shrink-0 text-base">◀</span>
      </button>

      <div className="brutal mb-3 flex items-center gap-3 bg-tangerine px-3 py-2.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-[3px] border-ink bg-white text-lg">
          📅
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-black">أيام اللعب</p>
          <p className="mt-0.5 text-xs font-bold text-ink/65">
            <NumText
              text={`${daysText(streakDays(progress))} ورا بعض · إجمالي ${daysText(totalDays(progress))}`}
            />
          </p>
        </div>
      </div>

      <div className="brutal mb-3 flex items-center gap-3 bg-grape px-3 py-2.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-[3px] border-ink bg-white text-lg">
          🏅
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-black">ألبوم الستيكرات</span>
            <span className="shrink-0 text-sm font-black">
              {`${arabicNumber(stickersDone)} من ${arabicNumber(STICKERS.length)}`}
            </span>
          </div>
          <div className="mt-1.5 h-3 overflow-hidden rounded-full border-[3px] border-ink bg-white">
            <div
              className="h-full bg-sun"
              style={{ width: `${Math.round((stickersDone / STICKERS.length) * 100)}%` }}
            />
          </div>
        </div>
      </div>

      <div className="brutal mb-3 bg-white p-4">
        <p className="mb-3 text-sm font-black text-ink/55">المسارات</p>
        <SectionRow color="bg-bubble" title="الحروف" done={doneLevels.filter((l) => l.kind === 'letters').length} total={letterLevels.length} />
        <SectionRow color="bg-aqua" title="الأرقام" done={doneLevels.filter((l) => l.kind === 'numbers').length} total={numberLevels.length} />
        <SectionRow color="bg-grape" title="المد" done={maddDone} total={maddLevels.length} />
      </div>

      <div className="brutal mb-3 bg-white p-4">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-sm font-black text-ink/55">ألعاب مستقلة</p>
          <span className="pill bg-white">{`${arabicNumber(gamesPlayed)} لعبة`}</span>
        </div>
        <p className="mb-2 text-xs font-bold text-ink/50">
          {totalPlays > 0
            ? `اتلعبت ${arabicNumber(totalPlays)} مرة`
            : 'لسه ما اتلعبتش أي لعبة مستقلة'}
        </p>
        {gamesPlayed > 0 ? (
          <div className="flex flex-col gap-1.5">
            {playedKeys
              .sort((a, b) => (Number(plays[b]) || 0) - (Number(plays[a]) || 0))
              .slice(0, 6)
              .map((key) => (
                <div key={key} className="flex items-center justify-between rounded-lg border-[3px] border-ink bg-cream px-2 py-1">
                  <span className="truncate text-sm font-black">
                    {`${ACTIVITIES[key].emoji} ${ACTIVITIES[key].name}`}
                  </span>
                  <span className="shrink-0 text-xs font-black text-ink/60" dir="rtl">
                    {`${arabicNumber(Number(plays[key]) || 0)} مرة`}
                  </span>
                </div>
              ))}
          </div>
        ) : null}
      </div>

      <div className="brutal mb-3 flex items-center justify-between bg-cream px-4 py-3">
        <span className="text-sm font-black text-ink/60">آخر نشاط</span>
        <span className="text-sm font-black">{lastText}</span>
      </div>

      <div className="brutal mb-3 bg-white p-4">
        <p className="mb-1 text-sm font-black">إيه اللي بيتم حفظه؟</p>
        <p className="text-xs font-bold leading-relaxed text-ink/60">
          النجوم والمستويات اللي خلصها وأسماء الألعاب اللي جرّبها — كلها على الموبايل نفسه، ومفيش أي بيانات بتطلع من الجهاز.
        </p>
      </div>

      {confirming ? (
        <div className="brutal mb-2 bg-bubble p-4 text-center">
          <p className="mb-3 text-sm font-black">متأكد؟ ده هيمسح كل النجوم والتقدّم.</p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                tapSound();
                setConfirming(false);
                onReset();
              }}
              className="brutal-btn flex-1 bg-white py-3 text-base font-black"
            >
              أيوه امسح
            </button>
            <button
              type="button"
              onClick={() => {
                tapSound();
                setConfirming(false);
              }}
              className="brutal-btn flex-1 bg-leaf py-3 text-base font-black"
            >
              لا، سيبه
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => {
            tapSound();
            setConfirming(true);
          }}
          className="brutal-btn mb-2 w-full bg-white py-3 text-base font-black text-ink/70"
        >
          امسح التقدّم
        </button>
      )}

      <a
        href="/landing/"
        onClick={tapSound}
        className="brutal-btn block w-full bg-sun py-3 text-center text-base font-black"
      >
        عن التطبيق
      </a>
    </ScreenShell>
  );
}
