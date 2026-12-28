import { BRAND } from '../brand';

export const metadata = {
  title: `${BRAND.ar} — ${BRAND.tagline}`,
  description: BRAND.sub,
};

const FEATURES = [
  { emoji: '🗣️', color: 'bg-sun', title: 'صوت مصري حقيقي', text: 'كل حرف وكل رقم مسجّل بصوت عربي مصري واضح وبطيء — مش صوت روبوت.' },
  { emoji: '📚', color: 'bg-bubble', title: 'منهج الوزارة', text: 'ترتيب الحروف زي منهج رياض الأطفال المصري، من أ لحد ر، بالمد والأرقام.' },
  { emoji: '👆', color: 'bg-leaf', title: 'أنشطة باللمس', text: 'تتبع الحرف، توصيل، ذاكرة، تلوين، عدّ، ترتيب، وغيرهم — 13 نشاط مختلف.' },
  { emoji: '📴', color: 'bg-grape', title: 'من غير نت', text: 'كل حاجة جوّه التطبيق. يشتغل في أي مكان، ومن غير إعلانات.' },
];

const INSIDE = [
  { big: '28', label: 'حرف بالتشكيل', color: 'bg-bubble' },
  { big: '21', label: 'رقم من 0 لـ 20', color: 'bg-aqua' },
  { big: '6', label: 'حروف مد', color: 'bg-grape' },
  { big: '13', label: 'نشاط للمس', color: 'bg-leaf' },
];

const SHOTS = [
  { src: '/shots/home.png', alt: 'الشاشة الرئيسية' },
  { src: '/shots/letter.png', alt: 'شاشة الحرف' },
  { src: '/shots/path.png', alt: 'شاشة المستويات' },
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
              <span className="pill pill-lg mb-4 inline-block bg-bubble text-white">لسن 4 لـ 6 سنين</span>
              <h1 className="mb-4 text-[2rem] font-black leading-[1.3] sm:text-5xl">{BRAND.tagline}</h1>
              <p className="mb-6 text-lg font-bold text-ink/70">{BRAND.sub}</p>
              <div className="flex flex-wrap gap-3">
                <a href="/" className="brutal-btn rounded-full bg-sun px-6 py-4 text-xl font-black">
                  يلا نبدأ ▶
                </a>
                <span className="pill pill-lg bg-white text-base">مجاني · بدون إعلانات</span>
              </div>
            </div>
            <div className="brutal rounded-2xl bg-white p-3">
              <img src="/shots/home.png" alt="الشاشة الرئيسية" className="w-full rounded-xl border-[3px] border-ink" />
            </div>
          </div>
        </section>

        <section className="mb-10">
          <div className="mb-5 flex items-end justify-between">
            <h2 className="section-title">ليه {BRAND.ar}؟</h2>
            <span className="section-sub">4 أسباب</span>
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
          <div className="grid gap-5 sm:grid-cols-3">
            {SHOTS.map((shot) => (
              <div key={shot.src} className="brutal rounded-2xl bg-white p-2">
                <img src={shot.src} alt={shot.alt} className="w-full rounded-xl border-[3px] border-ink" />
              </div>
            ))}
          </div>
        </section>

        <section className="mb-8">
          <div className="brutal rounded-2xl bg-sun p-7 text-center">
            <h2 className="mb-3 text-2xl font-black sm:text-4xl">جرّبه دلوقتي</h2>
            <p className="mb-6 text-lg font-bold text-ink/75">
              بيفتح على طول من المتصفح، ومن غير ما تعمل حساب.
            </p>
            <a href="/" className="brutal-btn inline-block rounded-full bg-white px-8 py-4 text-xl font-black">
              افتح {BRAND.ar} ▶
            </a>
          </div>
        </section>

        <footer className="border-t-[3px] border-ink/15 pt-5 text-center">
          <p className="text-lg font-black">{BRAND.ar} · <span dir="ltr">{BRAND.en}</span></p>
          <p className="mt-1 text-sm font-bold text-ink/55">اتعمل لرياض الأطفال المصرية.</p>
        </footer>
      </div>
    </main>
  );
}
