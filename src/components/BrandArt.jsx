'use client';

/* رسومات وأيقونات SVG مخصّصة متناسقة مع هوية علّمني (حد كحلي واضح + ألوان زاهية) */

export function OwlArt({ size = 82 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <path
        d="M84 68 C100 58 112 46 108 38 C103 33 93 42 84 55 Z"
        fill="#A46B39"
        stroke="#14224A"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M36 68 C22 66 18 78 24 90 C30 96 38 88 40 76 Z"
        fill="#A46B39"
        stroke="#14224A"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <ellipse cx="60" cy="84" rx="31" ry="30" fill="#B97B45" stroke="#14224A" strokeWidth="4" />
      <ellipse cx="60" cy="90" rx="20" ry="20" fill="#F2E2C4" stroke="#14224A" strokeWidth="3" />
      <path
        d="M32 34 L26 16 L44 26 C49 23 54 22 60 22 C66 22 71 23 76 26 L94 16 L88 34 C93 40 96 47 96 55 C96 71 80 80 60 80 C40 80 24 71 24 55 C24 47 27 40 32 34 Z"
        fill="#C6874E"
        stroke="#14224A"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <circle cx="46" cy="52" r="14" fill="#FFFFFF" stroke="#14224A" strokeWidth="3.5" />
      <circle cx="74" cy="52" r="14" fill="#FFFFFF" stroke="#14224A" strokeWidth="3.5" />
      <circle cx="47" cy="52" r="7" fill="#14224A" />
      <circle cx="73" cy="52" r="7" fill="#14224A" />
      <circle cx="49.5" cy="49.5" r="2.5" fill="#FFFFFF" />
      <circle cx="75.5" cy="49.5" r="2.5" fill="#FFFFFF" />
      <path d="M60 57 L53 66 L60 72 L67 66 Z" fill="#F59E0B" stroke="#14224A" strokeWidth="3" strokeLinejoin="round" />
      <path d="M60 81 L46 75 L46 87 Z" fill="#334155" stroke="#14224A" strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M60 81 L74 75 L74 87 Z" fill="#334155" stroke="#14224A" strokeWidth="2.8" strokeLinejoin="round" />
      <circle cx="60" cy="81" r="4" fill="#14224A" />
    </svg>
  );
}

export function AppleArt() {
  return (
    <svg width="46" height="46" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M32 18 C32 11 36 7 40 6" stroke="#14224A" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M33 15 C38 8 47 9 49 14 C44 19 37 19 33 15 Z" fill="#22C55E" stroke="#14224A" strokeWidth="3" strokeLinejoin="round" />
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
      <ellipse cx="20" cy="27" rx="3" ry="5" transform="rotate(-25 20 27)" fill="#FFFFFF" opacity="0.5" />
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
      <span className="absolute -right-1.5 -top-2 text-xs leading-none text-sun" aria-hidden="true">
        ✦
      </span>
      <span className="absolute -bottom-1 -left-1.5 text-[0.65rem] leading-none text-sun" aria-hidden="true">
        ✦
      </span>
    </span>
  );
}

/* كارت قسم موحّد لشاشات العربي والإنجليزي */
export function FeatureTile({ color, art, title, sub, tag, onClick }) {
  return (
    <button type="button" onClick={onClick} className={`tile ${color} min-h-[10.8rem]`}>
      <span className="pill absolute right-2 top-2 border-[2.5px] bg-white px-2.5 py-0.5 text-[0.65rem]">
        {tag}
      </span>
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
