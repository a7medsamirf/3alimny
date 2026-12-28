'use client';

import { useClip } from './audio';
import { BRAND } from './brand';
import { LANGS, useLang } from './i18n';

export function ScreenShell({ children }) {
  return <div className="pb-1">{children}</div>;
}

function LangSwitch() {
  const { lang, setLang, t } = useLang();
  return (
    <div className="flex items-center gap-0.5 rounded-full border-[3px] border-ink bg-white p-0.5 shadow-hardsm">
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          disabled={!l.ready}
          onClick={() => (l.ready ? setLang(l.code) : null)}
          title={l.ready ? l.name : `${l.name} — ${t('lang.soon')}`}
          className={`rounded-full px-2 py-0.5 text-[0.66rem] font-black leading-tight ${
            lang === l.code ? 'bg-night text-white' : l.ready ? 'text-ink' : 'text-ink/35'
          }`}
        >
          {l.short}
        </button>
      ))}
    </div>
  );
}

export function TopBar({ stars, onParents }) {
  const { t } = useLang();
  return (
    <div className="flex items-center justify-between gap-2">
      <a
        href="/landing/"
        onClick={onParents}
        className="flex items-center gap-2 rounded-full border-[3px] border-ink bg-night px-3 py-1.5 shadow-hardsm"
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-md border-2 border-sun bg-sun text-[0.6rem] font-black text-ink">
          ع
        </span>
        <span className="text-sm font-black text-white">{BRAND.ar}</span>
      </a>
      <div className="flex items-center gap-1.5">
        <LangSwitch />
        <span className="pill bg-sun text-ink">⭐ {stars}</span>
        <a href="/landing/" className="pill bg-white text-ink">{t('top.parents')}</a>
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
      className="flex shrink-0 items-center gap-1.5 rounded-full border-[3px] border-ink bg-white px-3 py-1.5 text-sm font-black shadow-hardsm transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
      aria-label={text}
    >
      <span className="text-base leading-none">→</span>
      <span>{text}</span>
    </button>
  );
}

export function StarBadge({ stars }) {
  return (
    <span className="pill-lg bg-sun text-ink">
      <span>⭐</span>
      <span>{stars}</span>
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

export function ProgressBar({ step, total, color = 'bg-leaf', label, counter }) {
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
        <span className="text-xs font-black text-ink/60" dir="ltr">
          {counter || `${step} / ${total}`}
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
          total={total}
          color="bg-bubble"
          label={progressLabel}
          counter={step ? `${step} / ${total}` : undefined}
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
