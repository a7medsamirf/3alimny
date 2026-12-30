'use client';

/* تجربة التثبيت: زرار ثابت + شاشة منبثقة من تحت.
   آيفون: تعليمات خطوتين بصور (زرار المشاركة ← إضافة إلى الشاشة الرئيسية). */

import { useEffect, useState } from 'react';
import { NumText } from '@/components/ui';
import { Icon } from '@/components/icons';
import { useInstall } from '@/lib/install';

export function InstallButton({ variant = 'row', onClick, onDismiss, ios }) {
  if (variant === 'big') {
    return (
      <button type="button" onClick={onClick} className="brutal-btn rounded-full bg-sun px-6 py-4 text-xl font-black">
        📲 ثبّت التطبيق
      </button>
    );
  }
  return (
    <div className="brutal-btn mt-3 flex w-full items-center gap-2.5 bg-white p-2.5 text-right">
      <button
        type="button"
        onClick={onClick}
        className="flex min-w-0 flex-1 items-center gap-2.5 text-right"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-[2.5px] border-ink bg-sun text-xl">
          📲
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-sm font-black text-ink">ثبّت التطبيق على الموبايل</span>
          <span className="truncate text-[0.68rem] font-bold text-ink/55">
            {ios ? 'زرار المشاركة ← إضافة إلى الشاشة الرئيسية' : 'بضغطة واحدة، ويفتح من غير نت'}
          </span>
        </span>
        <span className="shrink-0 rounded-full border-[2.5px] border-ink bg-leaf px-2.5 py-1 text-[0.62rem] font-black text-white">
          مجاني
        </span>
      </button>
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="إخفاء"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-ink/45 hover:bg-cream hover:text-ink"
        >
          <Icon name="close" size={16} />
        </button>
      ) : null}
    </div>
  );
}

export function InstallSheet({ open, ios, mode = 'prompt', onInstall, onClose }) {
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!open) setBusy(false);
  }, [open]);
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center" dir="rtl">
      <button type="button" aria-label="إغلاق" onClick={onClose} className="absolute inset-0 bg-ink/45" />
      <div className="relative w-full max-w-xl animate-sheet rounded-t-[26px] border-[3px] border-b-0 border-ink bg-cream p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] shadow-hardlg">
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-ink/20" />

        <div className="mb-3 flex items-start gap-2.5">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-[3px] border-ink bg-sun text-2xl shadow-hardsm">
            📲
          </span>
          <div className="min-w-0">
            <p className="text-lg font-black leading-tight">خلّي علّمني على الشاشة الرئيسية</p>
            <p className="mt-1 text-[0.72rem] font-bold leading-relaxed text-ink/60">
              بيفتح بضغطة واحدة، والأصوات والألعاب بتشتغل من غير نت.
            </p>
          </div>
        </div>

        {mode === 'prompt' ? (
          <button
            type="button"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              await onInstall();
              setBusy(false);
            }}
            className="brutal-btn mb-2.5 w-full bg-sun py-3.5 text-lg font-black disabled:opacity-70"
          >
            {busy ? 'لحظة…' : 'ثبّت التطبيق 📲'}
          </button>
        ) : ios ? (
          <div className="mb-3 flex flex-col gap-2">
            <div className="brutal flex items-center gap-2.5 bg-white p-2.5">
              <NumText text="١" className="text-sm font-black" />
              <span className="text-sm font-black">اضغط زرار المشاركة</span>
              <span className="ms-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-[3px] border-ink bg-aqua text-lg text-white">
                ⬆️
              </span>
            </div>
            <div className="brutal flex items-center gap-2.5 bg-white p-2.5">
              <NumText text="٢" className="text-sm font-black" />
              <span className="text-sm font-black">اختار «إضافة إلى الشاشة الرئيسية»</span>
              <span className="ms-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-[3px] border-ink bg-leaf text-lg text-white">
                ➕
              </span>
            </div>
            <p className="text-center text-[0.66rem] font-bold text-ink/50">تحت في سفاري — الزرار اللي شكله مربع وفيه سهم لفوق</p>
          </div>
        ) : (
          <div className="mb-3 flex flex-col gap-2">
            <div className="brutal flex items-center gap-2.5 bg-white p-2.5">
              <NumText text="١" className="text-sm font-black" />
              <span className="text-sm font-black">اضغط قائمة المتصفح</span>
              <span className="ms-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-[3px] border-ink bg-bubble text-lg text-white">
                ⋮
              </span>
            </div>
            <div className="brutal flex items-center gap-2.5 bg-white p-2.5">
              <NumText text="٢" className="text-sm font-black" />
              <span className="text-sm font-black">اختار «تثبيت التطبيق»</span>
              <span className="ms-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-[3px] border-ink bg-leaf text-lg text-white">
                📲
              </span>
            </div>
            <p className="text-center text-[0.66rem] font-bold text-ink/50">على الكمبيوتر: أيقونة التثبيت في شريط العنوان</p>
          </div>
        )}

        <button type="button" onClick={onClose} className="w-full rounded-full border-[3px] border-ink bg-white py-2.5 text-sm font-black shadow-hardsm transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none">
          مش دلوقتي
        </button>
      </div>
    </div>
  );
}

/* منبثق التثبيت + زرار ثابت، بحالة واحدة مشتركة */
export function useInstallUi() {
  const install = useInstall();
  const [open, setOpen] = useState(false);

  const openSheet = () => setOpen(true);
  const closeSheet = () => {
    setOpen(false);
    install.dismiss();
  };
  const runInstall = async () => {
    const result = await install.promptInstall();
    if (result === 'accepted' || result === 'error') setOpen(false);
    return result;
  };

  return { ...install, open, openSheet, closeSheet, runInstall };
}
