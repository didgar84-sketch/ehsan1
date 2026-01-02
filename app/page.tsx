import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/Badge";
import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { SectionTitle } from "@/components/SectionTitle";
import { CTA } from "@/components/CTA";
import { site } from "@/lib/site";
import { articles } from "@/lib/articles";
import { Check, Sparkles, Star } from "lucide-react";

export default function Page() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-60">
          <div className="absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-sky-400/10 blur-3xl" />
          <div className="absolute -bottom-24 right-1/2 h-72 w-[42rem] translate-x-1/2 rounded-full bg-fuchsia-400/10 blur-3xl" />
        </div>

        <Container className="py-14 md:py-20">
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge>
                  <span className="inline-flex items-center gap-2">
                    <Sparkles className="h-4 w-4" />
                    سایت رسمی معرفی مدرس
                  </span>
                </Badge>
                <Badge className="border-sky-400/20 bg-sky-400/10 text-sky-100">
                  <span className="inline-flex items-center gap-2">
                    <Star className="h-4 w-4" />
                    نتیجه‌محور و دقیق
                  </span>
                </Badge>
              </div>

              <h1 className="mt-6 text-3xl font-semibold tracking-tight text-white md:text-5xl">
                {site.name}
                <span className="block pt-3 text-white/70 md:text-2xl">
                  {site.tagline}
                </span>
              </h1>

              <p className="mt-6 max-w-xl leading-8 text-white/70">
                {site.description}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-xl bg-sky-400/90 px-6 py-3 text-sm font-semibold text-black hover:bg-sky-300"
                >
                  رزرو جلسه
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  دیدن خدمات
                </a>
              </div>

              <div className="mt-8 grid gap-3 text-sm text-white/70 sm:grid-cols-2">
                {[
                  "برنامه‌ریزی شخصی‌سازی‌شده",
                  "تمرین هدفمند + پیگیری",
                  "کلاس آنلاین باکیفیت",
                  "گزارش پیشرفت دوره‌ای",
                ].map((t) => (
                  <div key={t} className="inline-flex items-center gap-2">
                    <Check className="h-4 w-4 text-sky-300" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 -z-10 animate-floaty rounded-3xl bg-[linear-gradient(120deg,rgba(56,189,248,0.20),rgba(244,114,182,0.10),rgba(56,189,248,0.12))] blur-2xl" />
              <Card className="p-3">
                <div className="relative overflow-hidden rounded-2xl border border-white/10">
                  <Image
                    src="/images/profile.jpg"
                    alt="عکس پرتره"
                    width={1200}
                    height={1200}
                    priority
                    className="h-[420px] w-full object-cover md:h-[520px]"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.75))]" />
                  <div className="absolute bottom-0 right-0 left-0 p-6">
                    <div className="text-sm text-white/70">
                      «جمله‌ی کوتاهِ برند شخصی شما»
                    </div>
                    <div className="mt-2 text-xl font-semibold text-white">
                      یادگیری، وقتی زیباست که نتیجه بدهد.
                    </div>
                  </div>
                </div>
              </Card>
              <div className="mt-4 text-xs leading-6 text-white/50">
                عکس‌ها را در مسیر <code className="rounded bg-white/5 px-1 py-0.5">public/images</code> جایگزین کنید.
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-16 md:py-20">
        <Container>
          <div className="grid gap-10 md:grid-cols-2 md:gap-14">
            <div>
              <SectionTitle
                eyebrow="درباره من"
                title="یک معرفی کوتاه، شفاف و حرفه‌ای"
                desc="این متن را بعداً با بیوگرافی واقعی خودتان جایگزین کنید. بهتر است شامل سابقه، رویکرد تدریس، و مخاطب هدف باشد."
              />
              <div className="mt-8 space-y-4 text-white/70 leading-8">
                <p>
                  من به آموزش مثل یک مهندسی دقیق نگاه می‌کنم: هدف مشخص، مسیر روشن،
                  تمرین درست، و بازخورد منظم. اینجا فقط «حرف» نمی‌زنیم—پیشرفت را
                  اندازه می‌گیریم.
                </p>
                <p>
                  اگر دنبال یادگیری عمیق و نتیجه‌دار هستید (نه حفظ کردنِ کوتاه‌مدت)،
                  این مسیر برای شما ساخته شده است.
                </p>
              </div>
            </div>

            <Card className="relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(700px_circle_at_70%_20%,rgba(56,189,248,0.22),transparent_60%)]" />
              <div className="relative">
                <div className="text-sm text-white/60">حوزه‌های تدریس</div>
                <ul className="mt-4 grid gap-3 text-sm text-white/80 sm:grid-cols-2">
                  {[
                    "ریاضی",
                    "فیزیک",
                    "زبان انگلیسی",
                    "برنامه‌نویسی",
                    "روش مطالعه",
                    "آمادگی کنکور/آزمون",
                  ].map((x) => (
                    <li
                      key={x}
                      className="rounded-xl border border-white/10 bg-white/5 px-4 py-3"
                    >
                      {x}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-5">
                  <div className="text-sm font-semibold text-white">
                    وعده‌ی اصلی:
                  </div>
                  <p className="mt-2 text-sm leading-7 text-white/70">
                    مسیر یادگیری‌ات را به «سیستم» تبدیل می‌کنیم تا نتیجه قابل اتکا شود.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </Container>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-16 md:py-20">
        <Container>
          <SectionTitle
            eyebrow="خدمات"
            title="سه مدل کلاس؛ یک استاندارد: کیفیت"
            desc="خدمات را از فایل lib/site.ts به‌سادگی تغییر دهید."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {site.services.map((s) => (
              <Card key={s.title} className="relative overflow-hidden">
                <div className="absolute inset-0 opacity-60 bg-[radial-gradient(500px_circle_at_30%_20%,rgba(56,189,248,0.18),transparent_60%)]" />
                <div className="relative">
                  <div className="text-lg font-semibold text-white">
                    {s.title}
                  </div>
                  <p className="mt-3 text-sm leading-7 text-white/70">
                    {s.desc}
                  </p>
                  <div className="mt-6 text-xs text-white/50">
                    جزئیات بیشتر در جلسه ارزیابی مشخص می‌شود.
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-10">
            <CTA />
          </div>
        </Container>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 md:py-20">
        <Container>
          <SectionTitle
            eyebrow="بازخوردها"
            title="چند نظر نمونه (قابل جایگزینی با نظرات واقعی)"
            desc="برای اعتمادسازی اولیه در لانچ خوب است. بعداً با نظرهای واقعی جایگزین کنید."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {site.testimonials.map((t) => (
              <Card key={t.name}>
                <div className="text-sm leading-7 text-white/70">“{t.text}”</div>
                <div className="mt-4 text-sm font-semibold text-white">
                  {t.name}
                </div>
                <div className="text-xs text-white/50">{t.role}</div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* ARTICLES */}
      <section id="articles" className="py-16 md:py-20">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionTitle
              eyebrow="محتوا برای سئو"
              title="مقالات کوتاه و مفید"
              desc="محتوای آموزشی، موتور رشد ارگانیک است. دو مقاله نمونه آماده است."
            />
            <Link
              href="/blog"
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white hover:bg-white/10"
            >
              آرشیو مقالات
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {articles.slice(0, 2).map((a) => (
              <Link key={a.slug} href={`/blog/${a.slug}`} className="group">
                <Card className="h-full transition hover:border-white/20">
                  <div className="flex items-center justify-between gap-3 text-xs text-white/50">
                    <div>{new Date(a.date).toLocaleDateString("fa-IR")}</div>
                    <div>{a.readingTime}</div>
                  </div>
                  <div className="mt-3 text-lg font-semibold text-white group-hover:text-sky-200">
                    {a.title}
                  </div>
                  <p className="mt-3 text-sm leading-7 text-white/70">
                    {a.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {a.tags.map((t) => (
                      <Badge key={t} className="text-white/65">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 md:py-20">
        <Container>
          <SectionTitle
            eyebrow="FAQ"
            title="سؤالات پرتکرار"
            desc="این بخش هم برای کاربر خوب است هم برای سئو. پاسخ‌ها را در lib/site.ts تغییر دهید."
          />
          <div className="mt-10 grid gap-4">
            {site.faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur"
              >
                <summary className="cursor-pointer list-none text-white">
                  <span className="text-base font-semibold">{f.q}</span>
                  <span className="mt-2 block text-sm text-white/60">
                    برای دیدن پاسخ کلیک کنید
                  </span>
                </summary>
                <div className="mt-4 text-sm leading-7 text-white/70">
                  {f.a}
                </div>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-16 md:py-20">
        <Container>
          <SectionTitle
            eyebrow="تماس"
            title="برای رزرو جلسه، یک پیام کوتاه کافی است"
            desc="این فرم به‌صورت امن و بدون نیاز به سرویس خارجی طراحی شده: با ایمیل شما کار می‌کند."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Card>
              <div className="text-sm text-white/60">راه‌های ارتباط</div>
              <div className="mt-4 space-y-3 text-sm text-white/80">
                <a className="block hover:text-white" href={`mailto:${site.social.email}`}>
                  ایمیل: {site.social.email}
                </a>
                <div className="text-white/60">
                  برای لینک‌های واتساپ/تلگرام/اینستاگرام، فایل <code className="rounded bg-white/5 px-1 py-0.5">lib/site.ts</code> را تکمیل کنید.
                </div>
              </div>
              <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-5 text-sm leading-7 text-white/70">
                نکته: برای افزایش نرخ تبدیل، پیشنهاد می‌شود ساعت‌های پاسخ‌گویی یا بازه‌ی زمانی آزاد خود را اینجا اضافه کنید.
              </div>
            </Card>

            <Card>
              <div className="text-sm text-white/60">پیام سریع</div>
              <p className="mt-3 text-sm leading-7 text-white/70">
                این دکمه یک ایمیل آماده می‌سازد تا بدون دردسر پیام ارسال کنید.
              </p>
              <a
                className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-sky-400/90 px-6 py-3 text-sm font-semibold text-black hover:bg-sky-300"
                href={`mailto:${site.social.email}?subject=${encodeURIComponent("رزرو جلسه / سوال درباره کلاس")}&body=${encodeURIComponent("سلام!\n\nاسم: ...\nموضوع/درس: ...\nسطح: ...\nزمان‌های پیشنهادی: ...\n\nممنون")}`}
              >
                ارسال ایمیل
              </a>
              <div className="mt-4 text-xs leading-6 text-white/50">
                (اگر ترجیح می‌دهید فرم واقعی داشته باشید، می‌توانید بعداً Formspree/Resend اضافه کنید.)
              </div>
            </Card>
          </div>
        </Container>
      </section>
    </>
  );
}
