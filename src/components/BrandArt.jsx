'use client';

/* رسومات وأيقونات SVG مخصّصة متناسقة مع هوية علّمني (حد كحلي واضح + ألوان زاهية) */

export function OwlArt({ size = 86 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 128 128"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="owlBodyGrad"
          x1="64"
          y1="22"
          x2="64"
          y2="118"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#C9874E" />
          <stop offset="100%" stopColor="#A66634" />
        </linearGradient>
        <linearGradient
          id="owlFaceGrad"
          x1="64"
          y1="34"
          x2="64"
          y2="86"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F7E8D0" />
          <stop offset="100%" stopColor="#EAD2B0" />
        </linearGradient>
        <linearGradient id="owlWingGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#B87641" />
          <stop offset="100%" stopColor="#8E5428" />
        </linearGradient>
      </defs>

      {/* الجناح الأيسر (المرفوع للترحيب في RTL) */}
      <path
        d="M27 72 C11 63 5 49 11 42 C17 36 28 47 37 61 Z"
        fill="url(#owlWingGrad)"
        stroke="#0F172A"
        strokeWidth="4"
        strokeLinejoin="round"
      />

      {/* الجناح الأيمن الخفيف */}
      <path
        d="M100 76 C113 78 117 91 110 100 C104 106 96 100 94 88 Z"
        fill="url(#owlWingGrad)"
        stroke="#0F172A"
        strokeWidth="4"
        strokeLinejoin="round"
      />

      {/* جسم البومة */}
      <ellipse
        cx="64"
        cy="86"
        rx="34"
        ry="31"
        fill="url(#owlBodyGrad)"
        stroke="#0F172A"
        strokeWidth="4.2"
      />

      {/* البطن الفاتح */}
      <ellipse
        cx="64"
        cy="95"
        rx="21"
        ry="18"
        fill="#F6E6CA"
        stroke="#0F172A"
        strokeWidth="3.2"
      />

      {/* ريشة صغيرة على البطن */}
      <path
        d="M57 94 Q64 99 71 94"
        stroke="#C6874E"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* الرأس والأذنان */}
      <path
        d="M34 38 L27 20 L46 29 C52 26 58 25 64 25 C70 25 76 26 82 29 L101 20 L94 38 C100 45 102 53 102 62 C102 79 85 88 64 88 C43 88 26 79 26 62 C26 53 28 45 34 38 Z"
        fill="url(#owlBodyGrad)"
        stroke="#0F172A"
        strokeWidth="4.2"
        strokeLinejoin="round"
      />

      {/* قناع الوجه الدافئ */}
      <ellipse cx="49" cy="59" rx="16" ry="15" fill="url(#owlFaceGrad)" />
      <ellipse cx="79" cy="59" rx="16" ry="15" fill="url(#owlFaceGrad)" />

      {/* العيون الكبيرة */}
      <circle cx="49" cy="58" r="13.5" fill="#FFFDF8" stroke="#0F172A" strokeWidth="3.6" />
      <circle cx="79" cy="58" r="13.5" fill="#FFFDF8" stroke="#0F172A" strokeWidth="3.6" />

      {/* القزحية الذهبية الدافئة */}
      <circle cx="50" cy="58.5" r="8.2" fill="#D97706" stroke="#0F172A" strokeWidth="2.2" />
      <circle cx="78" cy="58.5" r="8.2" fill="#D97706" stroke="#0F172A" strokeWidth="2.2" />

      {/* الحدقة */}
      <circle cx="50" cy="58.5" r="5" fill="#0F172A" />
      <circle cx="78" cy="58.5" r="5" fill="#0F172A" />

      {/* لمعة العيون */}
      <circle cx="53" cy="55" r="2.8" fill="#FFFFFF" />
      <circle cx="81" cy="55" r="2.8" fill="#FFFFFF" />
      <circle cx="47.5" cy="61.5" r="1.3" fill="#FFFFFF" opacity="0.85" />
      <circle cx="75.5" cy="61.5" r="1.3" fill="#FFFFFF" opacity="0.85" />

      {/* خدود وردية */}
      <ellipse cx="35" cy="70" rx="5.5" ry="3.2" fill="#FDA4AF" opacity="0.72" />
      <ellipse cx="93" cy="70" rx="5.5" ry="3.2" fill="#FDA4AF" opacity="0.72" />

      {/* المنقار المبتسم */}
      <path
        d="M64 64 L57.5 72 Q64 79 70.5 72 Z"
        fill="#FBBF24"
        stroke="#0F172A"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />

      {/* بابيون / ربطة عنق كحلي */}
      <path
        d="M64 104 L48 97 C45 96 44 100 45 104 C44 108 45 112 48 111 Z"
        fill="#1E293B"
        stroke="#0F172A"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M64 104 L80 97 C83 96 84 100 83 104 C84 108 83 112 80 111 Z"
        fill="#1E293B"
        stroke="#0F172A"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <rect
        x="59.5"
        y="99.5"
        width="9"
        height="9"
        rx="3"
        fill="#334155"
        stroke="#0F172A"
        strokeWidth="2.8"
      />
    </svg>
  );
}

export function AppleArt() {
  return (
    <svg width="46" height="46" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M32 18 C32 11 36 7 40 6" stroke="#14224A" strokeWidth="3.5" strokeLinecap="round" />
      <path
        d="M33 15 C38 8 47 9 49 14 C44 19 37 19 33 15 Z"
        fill="#22C55E"
        stroke="#14224A"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M32 20 C24 14 11 19 11 34 C11 49 22 57 32 54 C42 57 53 49 53 34 C53 19 40 14 32 20 Z"
        fill="#EF4444"
        stroke="#14224A"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <circle cx="25" cy="34" r="2.6" fill="#14224A" />
      <circle cx="39" cy="34" r="2.6" fill="#14224A" />
      <path d="M27 41 Q32 45 37 41" stroke="#14224A" strokeWidth="2.8" strokeLinecap="round" />
      <ellipse
        cx="20"
        cy="27"
        rx="3"
        ry="5"
        transform="rotate(-25 20 27)"
        fill="#FFFFFF"
        opacity="0.5"
      />
    </svg>
  );
}

export function GamepadArt() {
  return (
    <svg width="48" height="48" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path
        d="M20 20 H44 C51 20 56 26 57 36 L58 43 C59 48 54 51 50 49 L42 44 H22 L14 49 C10 51 5 48 6 43 L7 36 C8 26 13 20 20 20 Z"
        fill="#6D5BD0"
        stroke="#14224A"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path d="M18 32 H26 M22 28 V36" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="43" cy="29" r="2.5" fill="#FFD233" />
      <circle cx="47" cy="34" r="2.5" fill="#FF6B6B" />
      <circle cx="39" cy="34" r="2.5" fill="#4ADE80" />
      <circle cx="43" cy="38" r="2.5" fill="#60A5FA" />
    </svg>
  );
}

export function NumberOneArt() {
  return (
    <svg width="36" height="44" viewBox="0 0 40 52" fill="none" aria-hidden="true">
      <path
        d="M11 16 L22 6 H28 V46 H19 V18 L11 23 Z"
        fill="#3B82F6"
        stroke="#14224A"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SparkleBadge({ children }) {
  return (
    <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-[3px] border-ink bg-white text-[1.65rem] font-black text-ink shadow-hardsm">
      {children}
      <span
        className="absolute -right-1.5 -top-2 text-xs leading-none text-sun"
        aria-hidden="true"
      >
        ✦
      </span>
      <span
        className="absolute -bottom-1 -left-1.5 text-[0.65rem] leading-none text-sun"
        aria-hidden="true"
      >
        ✦
      </span>
    </span>
  );
}

/* كارت قسم موحّد لشاشات العربي والإنجليزي */
export function FeatureTile({ color, art, title, sub, tag, onClick }) {
  return (
    <button type="button" onClick={onClick} className={`tile ${color} min-h-[10.8rem]`}>
{/*       <span className="pill absolute right-2 top-2 border-[2.5px] bg-white px-2.5 py-0.5 text-[0.65rem] ">
        {tag}
      </span> */}
      <span className="flex flex-1 items-center justify-center pb-2 pt-7">
        <span className="flex h-[4.4rem] w-[4.4rem] items-center justify-center rounded-2xl border-[3px] border-ink bg-white text-3xl font-black text-ink shadow-hardsm">
          {art}
        </span>
      </span>
      <span className="tile-band py-2.5">
        <span className="block text-[1.05rem] font-black text-ink">{title}</span>
        <span className="mt-0.5 block text-[0.68rem] font-bold text-ink/60">{sub}</span>
      </span>
    </button>
  );
}
