import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Card } from "@/components/Card";
import { Badge } from "@/components/Badge";
import { SectionTitle } from "@/components/SectionTitle";
import { articles } from "@/lib/articles";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "مقالات",
  description: `مقالات کوتاه و کاربردی برای یادگیری بهتر — ${site.name}.`,
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <Container className="py-16">
      <SectionTitle
        eyebrow="وبلاگ"
        title="مقالات کوتاه و دقیق"
        desc="محتوا برای سئو مثل سوخت برای موتور است. اینجا سوختِ تمیز داریم."
      />

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {articles.map((a) => (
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
  );
}
