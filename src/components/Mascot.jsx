'use client';

/* بومة علّمني: الشخصية اللي بتظهر مع الطفل في القسم الإنجليزي.
   بتبقى مبسوطة لما يصيب، وبتشجّعه (مش بتزعل) لما يغلط.
   الرسم كله إيموجي زي باقي التطبيق — مفيش صور. */

const MOODS = {
  happy: { face: '🦉', line: 'أنا معاك، يلا بينا!' },
  cheer: { face: '🦉', line: 'برافو! كده تمام 👏' },
  think: { face: '🦉', line: 'قربت خالص… جرّب تاني' },
  proud: { face: '🦉', line: 'خلّصت! أنا فخور بيك ⭐' },
};

export function Mascot({ mood = 'happy', line, compact = false, className = '' }) {
  const m = MOODS[mood] || MOODS.happy;
  const text = line || m.line;

  if (compact) {
    return (
      <span className={`inline-flex items-center gap-1.5 ${className}`}>
        <span className="text-2xl leading-none" aria-hidden="true">
          {m.face}
        </span>
        <span className="text-[0.72rem] font-black text-ink/70">{text}</span>
      </span>
    );
  }

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <span
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-[3px] border-ink text-2xl shadow-hardsm ${
          mood === 'think' ? 'bg-grape' : 'bg-sun'
        }`}
        aria-hidden="true"
      >
        {m.face}
      </span>
      <span className="relative rounded-2xl border-[3px] border-ink bg-white px-3 py-2 text-[0.78rem] font-black leading-snug shadow-hardsm">
        {text}
      </span>
    </div>
  );
}
