import { Container } from "@/components/Container";
import { site } from "@/lib/site";
import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10">
      <Container className="py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="text-white/90">
              <span className="font-semibold">{site.name}</span>{" "}
              <span className="text-white/60">— {site.tagline}</span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-7 text-white/60">
              {site.description}
            </p>
          </div>

          <div className="text-sm text-white/70">
            <div className="mb-3 font-semibold text-white">لینک‌های مهم</div>
            <ul className="space-y-2">
              <li>
                <Link className="hover:text-white" href="/privacy">
                  حریم خصوصی
                </Link>
              </li>
              <li>
                <Link className="hover:text-white" href="/terms">
                  شرایط استفاده
                </Link>
              </li>
              <li>
                <Link className="hover:text-white" href="/blog">
                  مقالات
                </Link>
              </li>
            </ul>
          </div>

          <div className="text-sm text-white/70">
            <div className="mb-3 font-semibold text-white">تماس</div>
            <ul className="space-y-2">
              <li>
                <a className="hover:text-white" href={`mailto:${site.social.email}`}>
                  {site.social.email}
                </a>
              </li>
              {site.social.telegram ? (
                <li>
                  <a className="hover:text-white" href={site.social.telegram}>
                    تلگرام
                  </a>
                </li>
              ) : null}
              {site.social.instagram ? (
                <li>
                  <a className="hover:text-white" href={site.social.instagram}>
                    اینستاگرام
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row md:items-center">
          <div>© {year} {site.name}. همه حقوق محفوظ است.</div>
          <div className="text-white/40">
            ساخته‌شده با Next.js + Tailwind
          </div>
        </div>
      </Container>
    </footer>
  );
}
