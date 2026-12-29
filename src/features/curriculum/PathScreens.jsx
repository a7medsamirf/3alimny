'use client';

import { ACTIVITIES, LEVELS, arabicNumber, starsText } from '@/data/curriculum';
import { useClip } from '@/lib/audio';
import { useLang } from '@/lib/i18n';
import { nextLevelIndex } from '@/lib/progress';
import { BackButton, Celebration, NextButton, ProgressBar, ScreenShell, SpeakerButton } from '@/components/ui';
import { STICKERS, stickerCount } from '@/features/rewards/stickers';

export function PathScreen({ progress, onOpen, onBack, onStickers, levels = LEVELS }) {
  const { t } = useLang();
  return (
    <ScreenShell>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-2xl font-black leading-snug sm:text-3xl">{t('path.title')}</h2>
        <BackButton onClick={onBack} />
      </div>
      <p className="mb-4 text-base font-bold text-ink/60">{t('path.sub')}</p>

      <button
        type="button"
        onClick={onStickers}
        className="brutal-btn mb-4 flex w-full items-center gap-2.5 bg-grape p-3 text-right"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-[3px] border-ink bg-white text-lg">
          🏅
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-sm font-black">ألبوم الستيكرات</span>
          <span className="truncate text-[0.68rem] font-bold text-ink/65">
            {`فتحت ${arabicNumber(stickerCount(progress))} من ${arabicNumber(STICKERS.length)}`}
          </span>
        </span>
        <span className="mr-auto shrink-0 text-base">◀</span>
      </button>

      <div className="flex flex-col gap-4">
        {levels.map((level, i) => {
          const completed = Boolean(progress.completed[level.id]);
          const activity = ACTIVITIES[level.activity];
          return (
            <button
              key={level.id}
              type="button"
              onClick={() => onOpen(i)}
              className={`brutal-btn relative flex items-center gap-3 p-4 text-right ${
                completed ? 'bg-white' : level.color
              }`}
            >
              <span className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border-[3px] border-ink bg-white text-4xl">
                {level.emoji}
                <span className="absolute -right-2.5 -top-2.5 flex h-7 w-7 items-center justify-center rounded-full border-[3px] border-ink bg-sun text-sm font-black">
                  {arabicNumber(i + 1)}
                </span>
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="truncate text-lg font-black leading-tight">{level.title}</span>
                <span className="truncate text-[0.8rem] font-bold text-ink/75">{level.sub}</span>
                <span className="truncate text-[0.72rem] font-black text-ink/65">
                  {activity.emoji} {activity.name}
                </span>
              </span>
              <span
                className={`shrink-0 rounded-full border-[3px] border-ink px-3 py-1.5 text-sm font-black ${
                  completed ? 'bg-sun' : 'bg-white'
                }`}
              >
                {completed ? '⭐' : 'ابدأ'}
              </span>
            </button>
          );
        })}
      </div>
    </ScreenShell>
  );
}

export function ProgressScreen({ progress, onBack, onOpen, levels = LEVELS }) {
  const { t } = useLang();
  const idx = nextLevelIndex(progress);
  const done = levels.filter((l) => progress.completed[l.id]).length;
  const next = idx >= 0 ? levels[idx] : null;

  return (
    <ScreenShell>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-2xl font-black leading-snug sm:text-3xl">{t('progress.title')}</h2>
        <BackButton onClick={onBack} />
      </div>

      <div className="mb-5 grid grid-cols-2 gap-4">
        <div className="brutal bg-sun p-4 text-center">
          <p className="text-sm font-black text-ink/60">{t('progress.stars')}</p>
          <p className="text-3xl font-black">⭐ {arabicNumber(progress.stars)}</p>
        </div>
        <div className="brutal bg-aqua p-4 text-center">
          <p className="text-sm font-black text-ink/60">{t('progress.levels')}</p>
          <p className="text-3xl font-black">{arabicNumber(done)} من {arabicNumber(levels.length)}</p>
        </div>
      </div>

      <div className="brutal mb-5 bg-white p-5">
        <p className="mb-1 text-sm font-black text-ink/55">{t('progress.next')}</p>
        <p className="text-2xl font-black">{next ? next.title : t('progress.all')}</p>
        {next ? <p className="text-base font-bold text-ink/65">{next.sub}</p> : null}
      </div>

      <div className="brutal mb-5 bg-white p-4">
        <p className="mb-3 text-sm font-black text-ink/55">{t('progress.coming')}</p>
        <div className="flex flex-col gap-3">
          {levels.map((level) => {
            const completed = Boolean(progress.completed[level.id]);
            return (
              <div key={level.id} className="flex items-center gap-3">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center border-[3px] border-ink text-base font-black ${
                    completed ? 'bg-leaf' : 'bg-sun'
                  }`}
                >
                  {completed ? '✓' : '▶'}
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-base font-black">{level.title}</span>
                  <span className="truncate text-sm font-bold text-ink/50">
                    {ACTIVITIES[level.activity].name}
                  </span>
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {next ? <NextButton onClick={() => onOpen(idx)} label={`افتح ${next.title} ▶`} /> : null}
    </ScreenShell>
  );
}

function LessonShell({ title, emoji, color, step, total, onBack, children }) {
  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border-[3px] border-ink text-sm ${color}`}>
            {emoji}
          </span>
          <h2 className="truncate text-lg font-black leading-tight">{title}</h2>
        </div>
        <BackButton onClick={onBack} />
      </div>
      <ProgressBar step={step} total={total} color="bg-bubble" />
      {children}
    </ScreenShell>
  );
}

export function LetterLesson({ item, color, step, total, onNext, onBack }) {
  const clip = useClip(item.audio);
  const word = useClip(item.wordAudio);
  return (
    <LessonShell title={`حرف ${item.name}`} emoji="🔠" color={color} step={step} total={total} onBack={onBack}>
      <button type="button" onClick={clip.play} className={`brutal-btn mb-3 w-full ${color} py-4`}>
        <span className="block text-[6.5rem] font-black leading-none">{item.l}</span>
      </button>

      <div className="brutal mb-3 flex items-center justify-between gap-3 bg-white p-3">
        <div className="text-right">
          <p className="text-xs font-black text-ink/50">اسمه</p>
          <p className="text-xl font-black">{item.name}</p>
        </div>
        <SpeakerButton name={item.audio} label="اسمع" size="sm" />
      </div>

      <button type="button" onClick={word.play} className="brutal mb-4 w-full bg-white p-3">
        <div className="flex items-center justify-center gap-3">
          <span className="text-5xl leading-none">{item.emoji}</span>
          <span className="text-2xl font-black">{item.word}</span>
        </div>
      </button>

      <NextButton onClick={onNext} label={step >= total ? 'يلا نلعب ▶' : 'التالي ▶'} />
    </LessonShell>
  );
}

export function NumberLesson({ item, color, step, total, onNext, onBack }) {
  const clip = useClip(item.audio);
  const dots = Array.from({ length: Math.min(item.n, 20) });
  return (
    <LessonShell title={`رقم ${item.word}`} emoji="🔢" color={color} step={step} total={total} onBack={onBack}>
      <button type="button" onClick={clip.play} className={`brutal-btn mb-3 w-full ${color} py-4`}>
        <span className="block text-[6rem] font-black leading-none">{arabicNumber(item.n)}</span>
      </button>

      <div className="brutal mb-3 flex items-center justify-between gap-3 bg-white p-3">
        <div className="text-right">
          <p className="text-xs font-black text-ink/50">اسمه</p>
          <p className="text-xl font-black">{item.word}</p>
        </div>
        <SpeakerButton name={item.audio} label="اسمع" size="sm" />
      </div>

      <div className="brutal mb-4 bg-white p-3">
        <p className="mb-2 text-center text-xs font-black text-ink/50">عدّ</p>
        <div className="flex flex-wrap items-center justify-center gap-1">
          {dots.map((_, i) => (
            <span key={`d${i}`} className="h-5 w-5 rounded-full border-[3px] border-ink bg-sun" />
          ))}
        </div>
      </div>

      <NextButton onClick={onNext} label={step >= total ? 'يلا نلعب ▶' : 'التالي ▶'} />
    </LessonShell>
  );
}

export function MaddLesson({ item, color, step, total, onNext, onBack }) {
  const clip = useClip(item.audio);
  return (
    <LessonShell title={`مد حرف ${item.letter}`} emoji="🎵" color={color} step={step} total={total} onBack={onBack}>
      <button type="button" onClick={clip.play} className={`brutal-btn mb-3 w-full ${color} py-5`}>
        <span className="block text-5xl font-black leading-tight">{item.forms.join(' · ')}</span>
      </button>
      <div className="brutal mb-4 bg-white p-4">
        <p className="mb-2 text-center text-sm font-black text-ink/55">بالألف والواو والياء</p>
        <div className="flex items-center justify-center gap-3">
          {item.forms.map((f) => (
            <span key={f} className="rounded-xl border-[3px] border-ink bg-cream px-3 py-2 text-2xl font-black">
              {f}
            </span>
          ))}
        </div>
      </div>
      <NextButton onClick={onNext} label={step >= total ? 'يلا نلعب ▶' : 'التالي ▶'} />
    </LessonShell>
  );
}

export function DoneScreen({ level, earned, nextLevel, onNext, onPath }) {
  return (
    <ScreenShell>
      <Celebration
        title={`خلصت ${level.title}`}
        subtitle={`جمعت ${starsText(earned)}`}
        emoji={level.emoji || '🏆'}
        stars={earned}
        nextLabel={nextLevel ? 'المستوى اللي بعده' : undefined}
        onNext={nextLevel ? onNext : undefined}
        backLabel="رجعني لرحلتي"
        onBack={onPath}
      />
    </ScreenShell>
  );
}

export function MiniDoneScreen({ title, earned, onAgain, onBack }) {
  return (
    <ScreenShell>
      <Celebration
        title={`خلصت ${title}`}
        subtitle={`جمعت ${starsText(earned)}`}
        emoji="🌟"
        stars={earned}
        nextLabel="العب تاني"
        onNext={onAgain}
        backLabel="رجوع"
        onBack={onBack}
      />
    </ScreenShell>
  );
}
