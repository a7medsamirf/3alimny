import { BRAND } from '@/config/brand';
import { COLORS, GAMES_TOTAL, LETTERS, MADD, NUMBERS, arabicNumber } from '@/data/curriculum';
import { InstallCta } from '@/components/InstallCta';

export const metadata = {
  title: `${BRAND.ar} — ${BRAND.tagline}`,
  description: BRAND.sub,
};

const FEATURES = [
  { emoji: '🗣️', color: 'bg-sun', title: 'صوت مصري حقيقي', text: 'كل حرف وكل رقم مسجّل بصوت عربي مصري واضح وبطيء — مش صوت روبوت.' },
  { emoji: '📚', color: 'bg-bubble', title: 'الترتيب الأبجدي', text: 'الحروف بالترتيب الأبجدي من أ لحد ي، بالمد والأرقام والألوان.' },
  { emoji: '👆', color: 'bg-leaf', title: 'ألعاب باللمس', text: `تتبّع الحرف، توصيل، ذاكرة، تلوين، عدّ، بازل، امتحان — ${arabicNumber(GAMES_TOTAL)} لعبة مختلفة.` },
  { emoji: '🏅', color: 'bg-grape', title: 'مكافآت وتقدّم', text: 'نجوم وألبوم ستيكرات بيتحفظوا على الجهاز، وشاشة للأهل بتوريهم الطفل وصل لفين.' },
  { emoji: '📴', color: 'bg-white', title: 'من غير نت', text: 'بعد أول زيارة التطبيق بيفتح ويشتغل والأصوات شغالة حتى لو النت قطع.' },
];

const INSIDE = [
  { big: arabicNumber(LETTERS.length), label: 'حرف بالتشكيل', color: 'bg-bubble' },
  { big: arabicNumber(NUMBERS.length), label: 'رقم من ٠ لـ ٢٠', color: 'bg-aqua' },
  { big: arabicNumber(MADD.length), label: 'حروف مد', color: 'bg-grape' },
  { big: arabicNumber(COLORS.length), label: 'لون بالاسم والصوت', color: 'bg-leaf' },
];

const SHOTS = [
  { src: '/shots/home.png', alt: 'الشاشة الرئيسية' },
  { src: '/shots/letter.png', alt: 'شاشة الحرف' },
  { src: '/shots/path.png', alt: 'شاشة المستويات' },
  { src: '/shots/album.png', alt: 'ألبوم الستيكرات' },
];

export default function Landing() {
  return (
    <main className="min-h-screen bg-night bg-dots px-3 py-4 text-ink sm:px-6 sm:py-6">
      <div className="mx-auto w-full max-w-5xl rounded-[28px] border-[3px] border-ink bg-cream p-4 sm:p-7">
        <header className="mb-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="brutal flex h-12 w-12 items-center justify-center rounded-xl bg-sun text-2xl font-black">
              ع
            </span>
            <div>
              <p className="text-2xl font-black leading-none">{BRAND.ar}</p>
              <p className="text-xs font-black text-ink/50" dir="ltr">{BRAND.en}</p>
            </div>
          </div>
          <a href="/" className="brutal-btn rounded-full bg-leaf px-4 py-2 text-base font-black text-white">
            افتح التطبيق
          </a>
        </header>

        <section className="mb-10">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <span className="pill pill-lg mb-4 inline-block bg-bubble text-white">لسن ٤ لـ ٦ سنين</span>
              <h1 className="mb-4 text-[2rem] font-black leading-[1.3] sm:text-5xl">{BRAND.tagline}</h1>
              <p className="mb-6 text-lg font-bold text-ink/70">{BRAND.sub}</p>
              <div className="flex flex-wrap gap-3">
                <a href="/" className="brutal-btn rounded-full bg-sun px-6 py-4 text-xl font-black">
                  يلا نبدأ ▶
                </a>
                <span className="pill pill-lg bg-white text-base">مجاني · بدون إعلانات</span>
                <InstallCta variant="big" />
              </div>
            </div>
            <div className="brutal rounded-2xl bg-white p-3">
              <img
                src="/shots/home.png"
                alt="الشاشة الرئيسية"
                className="h-[420px] w-full rounded-xl border-[3px] border-ink object-cover object-top sm:h-[520px]"
              />
            </div>
          </div>
        </section>

        <section className="mb-10">
          <div className="mb-5 flex items-end justify-between">
            <h2 className="section-title">ليه {BRAND.ar}؟</h2>
            <span className="section-sub">٥ أسباب</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <div key={f.title} className={`brutal rounded-2xl p-5 ${f.color}`}>
                <p className="text-3xl">{f.emoji}</p>
                <p className="mt-2 text-xl font-black">{f.title}</p>
                <p className="mt-1 text-base font-bold text-ink/70">{f.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {INSIDE.map((item) => (
              <div key={item.label} className={`brutal rounded-2xl p-4 text-center ${item.color}`}>
                <p className="text-4xl font-black">{item.big}</p>
                <p className="text-sm font-black text-ink/70">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <div className="mb-5 flex items-end justify-between">
            <h2 className="section-title">من جوّه التطبيق</h2>
            <span className="section-sub">شوية لقطات</span>
          </div>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
            {SHOTS.map((shot) => (
              <div key={shot.src} className="brutal rounded-2xl bg-white p-2">
                <img
                  src={shot.src}
                  alt={shot.alt}
                  className="h-[340px] w-full rounded-xl border-[3px] border-ink object-cover object-top sm:h-[420px]"
                />
              </div>
            ))}
          </div>
        </section>

        <section className="mb-8">
          <div className="brutal rounded-2xl bg-sun p-7 text-center">
            <h2 className="mb-3 text-2xl font-black sm:text-4xl">جرّبه دلوقتي</h2>
            <p className="mb-6 text-lg font-bold text-ink/75">
              بيفتح على طول من المتصفح، من غير ما تعمل حساب ومن غير إعلانات.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a href="/" className="brutal-btn inline-block rounded-full bg-white px-8 py-4 text-xl font-black">
                افتح {BRAND.ar} ▶
              </a>
              <InstallCta variant="big" />
            </div>
            <p className="mt-4 text-sm font-bold text-ink/60">
              بتثبيت التطبيق على الشاشة الرئيسية بيفتح بضغطة واحدة، والأصوات شغالة من غير نت.
            </p>
          </div>
        </section>

        <footer className="border-t-[3px] border-ink/15 pt-5 text-center">
          <p className="text-lg font-black">{BRAND.ar} · <span dir="ltr">{BRAND.en}</span></p>
          <p className="mt-1 text-sm font-bold text-ink/55">
            ماشي على ترتيب ومواضيع منهج رياض الأطفال المصري — مش تابع لأي جهة رسمية.
          </p>
        </footer>
      </div>
    </main>
  );
}
