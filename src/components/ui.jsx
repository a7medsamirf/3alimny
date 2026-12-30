'use client';

import { useEffect, useMemo, useState } from 'react';
import { playCelebrate, useClip, useMute } from '@/lib/audio';
import { BRAND } from '@/config/brand';
import { LANGS, useLang } from '@/lib/i18n';
import { arabicNumber } from '@/data/curriculum';
import { Icon } from '@/components/icons';

export function ScreenShell({ children }) {
  return <div className="pb-1">{children}</div>;
}

/* بادج صغير في الهيدر: متوازن للمس وموحّد في كل الشاشات */
const HEADER_PILL =
  'flex h-9 items-center justify-center gap-1.5 rounded-full border-[2.5px] border-ink bg-white px-3 text-[0.72rem] font-black leading-none text-ink transition-transform active:translate-y-[1px]';

function LangSwitch() {
  const { lang, setLang, t } = useLang();
  const next = LANGS.find((l) => l.code !== lang) || LANGS[0];
  return (
    <button
      type="button"
      disabled={!next.ready}
      onClick={() => (next.ready ? setLang(next.code) : null)}
      title={next.ready ? next.name : `${next.name} — ${t('lang.soon')}`}
      className={`${HEADER_PILL} min-w-[2.5rem] px-2.5 ${next.ready ? 'bg-white text-ink' : 'bg-white text-ink/70'}`}
    >
      <span dir="ltr">{next.short}</span>
    </button>
  );
}

function MuteButton() {
  const { muted, toggle } = useMute();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={muted ? 'تشغيل الصوت' : 'كتم الصوت'}
      title={muted ? 'تشغيل الصوت' : 'كتم الصوت'}
      className={`flex h-9 w-9 items-center justify-center rounded-full border-[2.5px] border-ink transition-transform active:translate-y-[1px] ${
        muted ? 'bg-bubble text-white' : 'bg-leaf text-ink'
      }`}
    >
      <Icon name={muted ? 'soundOff' : 'sound'} size={17} />
    </button>
  );
}

export function TopBar({ onParents }) {
  const { t } = useLang();
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl border-[2.5px] border-ink bg-sun text-lg font-black leading-none text-ink shadow-hardsm">
          ع
        </span>
        <span className="text-xl font-black leading-none text-ink">{BRAND.ar}</span>
      </div>
      <div className="flex items-center gap-1.5">
        <LangSwitch />
        <MuteButton />
        <button type="button" onClick={onParents} className={HEADER_PILL}>
          <Icon name="lock" size={14} />
          <span>{t('top.parents')}</span>
        </button>
      </div>
    </div>
  );
}

export function BackButton({ onClick, label }) {
  const { t } = useLang();
  const text = label || t('common.back');
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border-[3px] border-ink bg-white px-3.5 py-1.5 text-sm font-black shadow-hardsm transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
      aria-label={text}
    >
      <Icon name="back" size={18} />
      <span>{text}</span>
    </button>
  );
}

export function StarBadge({ stars }) {
  return (
    <span className="pill-lg bg-sun text-ink">
      <span>⭐</span>
      <span>{arabicNumber(stars)}</span>
    </span>
  );
}

export function SectionTitle({ title, sub, action }) {
  return (
    <div className="mb-2.5 mt-5 flex items-end justify-between gap-2">
      <div>
        <h2 className="section-title">{title}</h2>
        {sub ? <p className="section-sub mt-0.5">{sub}</p> : null}
      </div>
      {action || null}
    </div>
  );
}

export function NextButton({ onClick, label = 'التالي ▶', color = 'bg-leaf' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`brutal-btn w-full ${color} px-4 py-4 text-xl font-black text-white`}
    >
      {label}
    </button>
  );
}

export function SpeakerButton({ name, label = 'اسمع', size = 'lg', hideIfMissing = false }) {
  const { status, play } = useClip(name);
  const missing = status === 'missing';
  if (missing && hideIfMissing) return null;
  const pad = size === 'sm' ? 'px-3 py-1.5 text-sm' : 'px-4 py-2.5 text-base';
  return (
    <button
      type="button"
      onClick={play}
      className={`flex items-center justify-center gap-1.5 rounded-full border-[3px] border-ink bg-white font-black shadow-hardsm transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${pad} ${
        missing ? 'opacity-50' : ''
      }`}
    >
      <span>{missing ? '🔇' : '🔊'}</span>
      <span>{missing ? 'مش متاح' : label}</span>
    </button>
  );
}


/* أي رقم في نص صغير بيتحط في بادج غامق — عشان ٥ ما تتقريش ٠ */
export function NumText({ text, className = '' }) {
  const parts = String(text).split(/([\u0660-\u0669]+)/g);
  return (
    <span className={className}>
      {parts.map((part, i) =>
        /^[\u0660-\u0669]+$/.test(part) ? (
          <span
            key={`n${i}`}
            className="mx-0.5 inline-flex min-w-[1.1rem] items-center justify-center rounded-md border-[2px] border-ink bg-ink px-1 align-middle text-[0.72rem] font-black leading-[1.3] text-cream"
          >
            {part}
          </span>
        ) : (
          <span key={`t${i}`}>{part}</span>
        )
      )}
    </span>
  );
}

export function ProgressBar({ step, total, counterStep, color = 'bg-leaf', label }) {
  return (
    <div className="mb-3 flex items-center gap-2">
      <div className="h-3.5 flex-1 overflow-hidden rounded-full border-[3px] border-ink bg-white">
        <div
          className={`h-full ${color}`}
          style={{ width: `${Math.max(0, Math.min(100, Math.round((step / total) * 100)))}%` }}
        />
      </div>
      {label ? (
        <span className="whitespace-nowrap text-xs font-black text-ink/60" dir="rtl">
          {label}
        </span>
      ) : (
        <span className="flex shrink-0 items-center gap-1 text-xs font-black text-ink/60" dir="ltr">
          <span>{arabicNumber(typeof counterStep === 'number' ? counterStep : step)}</span>
          <span>/</span>
          <span>{arabicNumber(total)}</span>
        </span>
      )}
    </div>
  );
}

export function ActivityShell({ title, emoji, step, total, progressLabel, onBack, children }) {
  return (
    <ScreenShell>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border-[3px] border-ink bg-bubble text-sm shadow-hardsm">
            {emoji}
          </span>
          <h2 className="text-lg font-black leading-tight">{title}</h2>
        </div>
        <BackButton onClick={onBack} />
      </div>
      {total ? (
        <ProgressBar
          step={Math.max(0, (step || 0) - 1)}
          counterStep={step || 0}
          total={total}
          color="bg-bubble"
          label={progressLabel}
        />
      ) : null}
      {children}
    </ScreenShell>
  );
}

export function Toast({ kind, text }) {
  if (!kind) return <div className="mt-4 h-12" />;
  return (
    <div
      className={`brutal mt-4 animate-pop px-4 py-2.5 text-center text-xl font-black ${
        kind === 'good' ? 'bg-leaf text-white' : 'bg-bubble text-white'
      }`}
    >
      {text}
    </div>
  );
}

/* ---------------------------------------------------- احتفال نهاية المستوى
   مكوّن واحد مشترك: انفجار كونفيتي من نص الشاشة، وبعده لوحة بالنجوم واسم المستوى.
   بيتركّب في أي شاشة خلص فيها نشاط — مش نسخة في كل لعبة. */

const PARTY_COLORS = [
  '#FFD233', '#FF6B6B', '#3E6FC4', '#17A97C', '#FF9E3D', '#B4A4EE',
  '#F06BA8', '#8B5CF6', '#21A55B', '#E23B3B', '#5BD3F5', '#FFD93D',
];

const SHAPES = ['square', 'rect', 'ribbon', 'star', 'dot', 'rect', 'square', 'ribbon'];

function makeParticles(count) {
  const out = [];
  for (let i = 0; i < count; i += 1) {
    /* كل قصاصة بتطير في اتجاه وسرعة مختلفين، ونسبة منهم بتطلع لفوق
       عشان الانفجار ياخد الشاشة كلها مش النص بس */
    const dx = (Math.random() - 0.5) * 132;
    const dy = (Math.random() - 0.55) * 112;
    out.push({
      id: i,
      shape: SHAPES[i % SHAPES.length],
      color: PARTY_COLORS[i % PARTY_COLORS.length],
      size: 8 + Math.round(Math.random() * 12),
      dx: `${dx.toFixed(1)}vw`,
      dy: `${dy.toFixed(1)}vh`,
      rotMid: `${Math.round((Math.random() - 0.5) * 700)}deg`,
      rotEnd: `${Math.round((Math.random() - 0.5) * 1400)}deg`,
      dur: `${(2.2 + Math.random() * 1.5).toFixed(2)}s`,
      delay: `${(Math.random() * 0.42).toFixed(2)}s`,
    });
  }
  return out;
}

function ConfettiPiece({ p }) {
  const vars = {
    '--dx': p.dx,
    '--dy': p.dy,
    '--rot-mid': p.rotMid,
    '--rot-end': p.rotEnd,
    '--dur': p.dur,
    '--delay': p.delay,
  };
  const base = 'confetti-piece absolute left-0 top-0';
  if (p.shape === 'star') {
    return (
      <span className={base} style={vars}>
        <svg width={p.size * 1.8} height={p.size * 1.8} viewBox="0 0 20 20" aria-hidden="true">
          <polygon
            points="10,1 12.6,7.2 19,7.6 14,11.7 15.6,18 10,14.4 4.4,18 6,11.7 1,7.6 7.4,7.2"
            fill={p.color}
            stroke="#0E1730"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    );
  }
  if (p.shape === 'dot') {
    return (
      <span
        className={base}
        style={{ ...vars, width: p.size * 0.6, height: p.size * 0.6, backgroundColor: p.color, borderRadius: 999, border: '2px solid #0E1730' }}
      />
    );
  }
  if (p.shape === 'ribbon') {
    return (
      <span
        className={base}
        style={{
          ...vars,
          width: Math.max(4, p.size * 0.35),
          height: p.size * 2.3,
          backgroundColor: p.color,
          borderRadius: 999,
          border: '2px solid #0E1730',
        }}
      />
    );
  }
  if (p.shape === 'rect') {
    return (
      <span
        className={base}
        style={{
          ...vars,
          width: Math.max(5, p.size * 0.65),
          height: p.size * 1.7,
          backgroundColor: p.color,
          borderRadius: 3,
          border: '2px solid #0E1730',
        }}
      />
    );
  }
  return (
    <span
      className={base}
      style={{ ...vars, width: p.size, height: p.size, backgroundColor: p.color, borderRadius: 4, border: '2px solid #0E1730' }}
    />
  );
}

export function Celebration({
  title,
  subtitle,
  emoji = '🏆',
  stars = 3,
  nextLabel,
  onNext,
  backLabel = 'رجوع',
  onBack,
}) {
  const particles = useMemo(() => makeParticles(260), []);
  const mood = useMemo(() => {
    const moods = [
      { emoji: '🏆', title: 'مبروك! 🎉' },
      { emoji: '🎉', title: 'برافو عليك! 🌟' },
      { emoji: '🥳', title: 'عملتها! 🎊' },
      { emoji: '🌟', title: 'تمام كده! ✨' },
    ];
    return moods[Math.floor(Math.random() * moods.length)];
  }, []);
  const [phase, setPhase] = useState('burst');
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    playCelebrate();
    const timer = setTimeout(() => setPhase('panel'), 1350);
    return () => clearTimeout(timer);
  }, []);

  if (closed) return null;

  return (
    <div
      className="fixed inset-x-0 top-0 z-30 overflow-hidden bg-night/85"
      style={{ bottom: 'calc(6.2rem + env(safe-area-inset-bottom))' }}
      dir="rtl"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-0 w-0">
          {particles.map((p) => (
            <ConfettiPiece key={p.id} p={p} />
          ))}
        </div>
      </div>

      {phase === 'panel' ? (
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <div className="brutal panel-rise relative w-full max-w-sm bg-cream p-5 text-center">
            <button
              type="button"
              onClick={() => setClosed(true)}
              aria-label="اقفل الاحتفال"
              className="brutal-btn-sm absolute left-3 top-3 flex h-9 w-9 items-center justify-center bg-white text-lg font-black"
            >
              ✕
            </button>

            <p className="text-6xl leading-none">{mood.emoji || emoji}</p>
            <p className="mt-2 text-2xl font-black">{mood.title}</p>
            <p className="mt-1 text-base font-black text-ink/70">{title}</p>
            {subtitle ? <p className="mt-0.5 text-xs font-bold text-ink/50">{subtitle}</p> : null}

            <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
              {Array.from({ length: Math.max(1, Math.min(10, stars)) }).map((_, i) => (
                <span
                  key={`st${i}`}
                  className="star-pop text-3xl leading-none"
                  style={{ animationDelay: `${240 + i * 120}ms` }}
                >
                  ⭐
                </span>
              ))}
              {stars > 10 ? (
                <span className="rounded-full border-[3px] border-ink bg-white px-2 py-1 text-sm font-black">
                  {`+${arabicNumber(stars - 10)}`}
                </span>
              ) : null}
            </div>

            <div className="mt-4 flex flex-col gap-2">
              {nextLabel && onNext ? (
                <button type="button" onClick={onNext} className="brutal-btn bg-sun py-3 text-base font-black">
                  {nextLabel} ▶
                </button>
              ) : null}
              <button type="button" onClick={onBack} className="brutal-btn bg-white py-3 text-base font-black">
                {backLabel}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
