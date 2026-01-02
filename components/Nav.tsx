import Link from "next/link";
import { site } from "@/lib/site";
import { Container } from "@/components/Container";

const links = [
  { href: "#about", label: "درباره" },
  { href: "#services", label: "خدمات" },
  { href: "#articles", label: "مقالات" },
  { href: "#faq", label: "سؤالات" },
  { href: "#contact", label: "تماس" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur">
      <Container className="flex items-center justify-between py-3">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 rounded-xl px-2 py-1"
          aria-label="صفحه اصلی"
        >
          <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-xl border border-white/10 bg-white/5 shadow-soft">
            <span className="absolute inset-0 bg-[radial-gradient(250px_circle_at_30%_30%,rgba(56,189,248,0.35),transparent_60%)]" />
            <span className="relative text-sm font-semibold text-white">
              {site.name.trim() ? site.name.trim().slice(0, 1) : "د"}
            </span>
          </span>
          <div className="leading-tight">
            <div className="text-sm font-semibold text-white">
              {site.name}
            </div>
            <div className="text-xs text-white/60">{site.brand}</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-xl px-3 py-2 text-sm text-white/70 hover:bg-white/5 hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white hover:bg-white/10"
        >
          رزرو جلسه
        </a>
      </Container>
    </header>
  );
}
