import { Card } from "@/components/Card";

export function CTA() {
  return (
    <Card className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(600px_circle_at_30%_20%,rgba(56,189,248,0.25),transparent_60%)]" />
      <div className="relative">
        <h3 className="text-lg font-semibold text-white">
          یک جلسه‌ی ارزیابی کوتاه، مسیر را روشن می‌کند
        </h3>
        <p className="mt-2 text-sm leading-7 text-white/70">
          برای تعیین سطح و طراحی مسیر شخصی‌سازی‌شده، یک جلسه‌ی کوتاه هماهنگ می‌کنیم.
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-xl bg-sky-400/90 px-5 py-3 text-sm font-semibold text-black hover:bg-sky-300"
          >
            رزرو جلسه
          </a>
          <a
            href="/blog"
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
          >
            خواندن مقالات
          </a>
        </div>
      </div>
    </Card>
  );
}
