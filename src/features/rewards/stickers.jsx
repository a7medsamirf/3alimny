'use client';

/* ألبوم الستيكرات: مكافآت دائمة بتفضل مع الطفل على الجهاز.
   كل ستيكر ليه شرط واحد واضح، والمقفول بيقول للطفل ناقصه إيه بالظبط —
   عشان الطفل يعرف هو رايح على إيه، مش بيخمّن. */

import { useEffect } from 'react';
import { clipUrl, playCelebrate, playFile, playPraise } from '@/lib/audio';
import { GAMES_TOTAL, LEVELS, arabicNumber } from '@/data/curriculum';
import { streakDays } from '@/features/rewards/daily';
import { BackButton, NumText, ScreenShell } from '@/components/ui';

const TAP = 'ui/tap';
const tapSound = () => playFile(clipUrl(TAP));

export const LEVELS_TOTAL = LEVELS.length;
const LETTER_LEVELS = LEVELS.filter((l) => l.kind === 'letters').map((l) => l.id);

const playedList = (p) => Object.keys(p.plays || {}).filter((k) => (Number(p.plays[k]) || 0) > 0);
const totalPlays = (p) => playedList(p).reduce((sum, k) => sum + (Number(p.plays[k]) || 0), 0);
const doneLevels = (p) => Object.keys(p.completed || {}).filter((k) => p.completed[k]);
const lettersDone = (p) => LETTER_LEVELS.filter((k) => p.completed && p.completed[k]).length;

/* «نجمة واحدة / نجمتين / ٣ نجوم» */
function moreStars(n) {
  if (n <= 0) return 'نجمة';
  if (n === 1) return 'نجمة واحدة';
  if (n === 2) return 'نجمتين';
  return `${arabicNumber(n)} نجوم`;
}

/* «لعبة واحدة / لعبتين / ٤ ألعاب» */
function moreGames(n) {
  if (n <= 0) return 'لعبة';
  if (n === 1) return 'لعبة واحدة';
  if (n === 2) return 'لعبتين';
  if (n <= 10) return `${arabicNumber(n)} ألعاب`;
  return `${arabicNumber(n)} لعبة`;
}

function moreLevels(n) {
  if (n <= 0) return 'مستوى';
  if (n === 1) return 'مستوى واحد';
  if (n === 2) return 'مستويين';
  return `${arabicNumber(n)} مستويات`;
}

/* «وستيكر تاني / وستيكرين كمان / و٤ ستيكرات كمان» */
function andStickers(n) {
  if (n <= 0) return '';
  if (n === 1) return 'وفيه ستيكر تاني مستنيك في الألبوم';
  if (n === 2) return 'وفيه ستيكرين تانيين مستنيينك في الألبوم';
  if (n <= 10) return `وفيه ${arabicNumber(n)} ستيكرات تانية مستنياك في الألبوم`;
  return `وفيه ${arabicNumber(n)} ستيكر تاني مستنيك في الألبوم`;
}

function moreDays(n) {
  if (n <= 0) return 'يوم';
  if (n === 1) return 'يوم واحد';
  if (n === 2) return 'يومين';
  if (n <= 10) return `${arabicNumber(n)} أيام`;
  return `${arabicNumber(n)} يوم`;
}

export const STICKERS = [
  {
    id: 'first-step',
    emoji: '🎈',
    name: 'أول خطوة',
    color: 'bg-sun',
    test: (p) => totalPlays(p) >= 1,
    hint: () => 'العب أول لعبة',
  },
  {
    id: 'stars-5',
    emoji: '⭐',
    name: 'بداية النجوم',
    color: 'bg-sun',
    test: (p) => (Number(p.stars) || 0) >= 5,
    hint: (p) => `كمان ${moreStars(5 - (Number(p.stars) || 0))}`,
  },
  {
    id: 'stars-25',
    emoji: '🌟',
    name: 'نجم لامع',
    color: 'bg-tangerine',
    test: (p) => (Number(p.stars) || 0) >= 25,
    hint: (p) => `كمان ${moreStars(25 - (Number(p.stars) || 0))}`,
  },
  {
    id: 'stars-60',
    emoji: '🏅',
    name: 'بطل النجوم',
    color: 'bg-grape',
    test: (p) => (Number(p.stars) || 0) >= 60,
    hint: (p) => `كمان ${moreStars(60 - (Number(p.stars) || 0))}`,
  },
  {
    id: 'level-one',
    emoji: '🎓',
    name: 'أول مستوى',
    color: 'bg-leaf',
    test: (p) => doneLevels(p).length >= 1,
    hint: () => 'خلّص أول مستوى',
  },
  {
    id: 'letters-path',
    emoji: '📚',
    name: 'مستويات الحروف',
    color: 'bg-bubble',
    test: (p) => lettersDone(p) >= LETTER_LEVELS.length,
    hint: (p) => `كمان ${moreLevels(LETTER_LEVELS.length - lettersDone(p))}`,
  },
  {
    id: 'all-levels',
    emoji: '🏆',
    name: 'كل المستويات',
    color: 'bg-sun',
    test: (p) => doneLevels(p).length >= LEVELS_TOTAL,
    hint: (p) => `كمان ${moreLevels(LEVELS_TOTAL - doneLevels(p).length)}`,
  },
  {
    id: 'games-6',
    emoji: '🎲',
    name: 'يلا نلعب',
    color: 'bg-aqua',
    test: (p) => playedList(p).length >= 6,
    hint: (p) => `كمان ${moreGames(6 - playedList(p).length)}`,
  },
  {
    id: 'games-all',
    emoji: '🎮',
    name: 'كل الألعاب',
    color: 'bg-leaf',
    test: (p) => playedList(p).length >= GAMES_TOTAL,
    hint: (p) => `كمان ${moreGames(GAMES_TOTAL - playedList(p).length)}`,
  },
  {
    id: 'puzzle',
    emoji: '🧩',
    name: 'البازل',
    color: 'bg-bubble',
    test: (p) => (Number(p.plays && p.plays.puzzle) || 0) >= 1,
    hint: () => 'العب البازل',
  },
  {
    id: 'music',
    emoji: '🎹',
    name: 'الآلة الموسيقية',
    color: 'bg-grape',
    test: (p) => (Number(p.plays && p.plays.music) || 0) >= 1,
    hint: () => 'العب الآلة الموسيقية',
  },
  {
    id: 'week-streak',
    emoji: '📅',
    name: 'أسبوع ورا بعض',
    color: 'bg-sun',
    test: (p) => streakDays(p) >= 7,
    hint: (p) => `كمان ${moreDays(7 - streakDays(p))}`,
  },
  {
    id: 'quiz',
    emoji: '🎯',
    name: 'امتحان صغير',
    color: 'bg-tangerine',
    test: (p) => (Number(p.plays && p.plays.quiz) || 0) >= 1,
    hint: () => 'خلّص امتحان صغير',
  },
];

/* الستيكرات اللي اتفتحت من غير ما تتسجّل لسه (أول مرة بعد تحديث مثلًا) */
export function unlockedIds(progress) {
  return STICKERS.filter((s) => {
    try {
      return Boolean(s.test(progress));
    } catch (e) {
      return false;
    }
  }).map((s) => s.id);
}

export function stickerCount(progress) {
  const saved = progress.stickers || {};
  return STICKERS.filter((s) => saved[s.id]).length;
}

/* --------------------------------------------------------------- الألبوم */

export function StickerAlbum({ progress, onBack }) {
  const saved = progress.stickers || {};
  const opened = stickerCount(progress);

  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <h2 className="section-title">ألبوم الستيكرات</h2>
          <p className="section-sub">كل ستيكر بيفتح لما تخلّص حاجة</p>
        </div>
        <BackButton onClick={onBack} />
      </div>

      <div className="brutal mb-3 bg-cream px-3 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-black">
            <NumText text={`فتحت ${arabicNumber(opened)} من ${arabicNumber(STICKERS.length)}`} />
          </span>
          <span className="text-lg leading-none">🏅</span>
        </div>
        <div className="mt-2 h-3.5 w-full overflow-hidden rounded-full border-[3px] border-ink bg-white">
          <div
            className="h-full bg-leaf"
            style={{ width: `${Math.round((opened / STICKERS.length) * 100)}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {STICKERS.map((sticker) => {
          const isOpen = Boolean(saved[sticker.id]);
          return (
            <button
              key={sticker.id}
              type="button"
              onClick={() => {
                if (isOpen) playPraise();
                else tapSound();
              }}
              className={`flex h-[7.4rem] flex-col items-center justify-start gap-1 rounded-2xl border-[3px] border-ink p-2 text-center transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
                isOpen ? `${sticker.color} shadow-hard` : 'border-dashed bg-white/60 shadow-none'
              }`}
            >
              <span
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-[3px] text-3xl leading-none ${
                  isOpen ? 'border-ink bg-white' : 'border-dashed border-ink/30 bg-white/50 opacity-40 grayscale'
                }`}
              >
                {sticker.emoji}
              </span>
              {isOpen ? (
                <span className="mt-0.5 text-[0.62rem] font-black leading-[1.2]">{sticker.name}</span>
              ) : (
                <>
                  <span className="text-sm leading-none">🔒</span>
                  <NumText text={sticker.hint(progress)} className="text-[0.62rem] font-bold leading-[1.45] text-ink/65" />
                </>
              )}
            </button>
          );
        })}
      </div>

      <p className="mt-3 text-center text-[0.68rem] font-bold text-ink/45" hidden>
        الستيكرات بتتحفظ على الجهاز — مش هتضيع لما تقفل التطبيق
      </p>
    </ScreenShell>
  );
}

/* --------------------------------------------- احتفال الستيكر الجديد */

export function StickerPopup({ sticker, extra = 0, onClose }) {
  useEffect(() => {
    playCelebrate();
  }, []);

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-night/85 px-4" dir="rtl">
      <div className="brutal panel-rise w-full max-w-sm bg-cream p-5 text-center">
        <span className="pill bg-sun">ستيكر جديد</span>
        <p className="mt-3 text-7xl leading-none">{sticker.emoji}</p>
        <p className="mt-2 text-2xl font-black">{sticker.name}</p>
        <p className="mt-1 text-sm font-bold text-ink/60">
          {extra > 0 ? andStickers(extra) : 'دخل الألبوم — ارجع شوفه في أي وقت'}
        </p>
        <button
          type="button"
          onClick={() => {
            tapSound();
            onClose();
          }}
          className="brutal-btn mt-4 w-full bg-leaf px-4 py-3 text-base font-black"
        >
          تمام ✅
        </button>
      </div>
    </div>
  );
}
