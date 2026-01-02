import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { Card } from "@/components/Card";
import { Badge } from "@/components/Badge";
import { articles } from "@/lib/articles";
import { site } from "@/lib/site";

type Props = { params: { slug: string } };

function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const a = getArticle(params.slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.description,
    alternates: { canonical: `/blog/${a.slug}` },
    openGraph: {
      title: `${a.title} | ${site.name}`,
      description: a.description,
      type: "article",
    },
  };
}

export default function ArticlePage({ params }: Props) {
  const a = getArticle(params.slug);
  if (!a) return notFound();

  // Article JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    datePublished: a.date,
    dateModified: a.date,
    author: { "@type": "Person", name: site.name },
    publisher: { "@type": "Person", name: site.name },
    inLanguage: site.locale,
  };

  return (
    <Container className="py-16">
      <Card className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(700px_circle_at_30%_0%,rgba(56,189,248,0.18),transparent_60%)]" />
        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-white/50">
            <div>{new Date(a.date).toLocaleDateString("fa-IR")}</div>
            <div>{a.readingTime}</div>
          </div>

          <h1 className="mt-4 text-2xl font-semibold tracking-tight text-white md:text-3xl">
            {a.title}
          </h1>
          <p className="mt-4 text-sm leading-8 text-white/70">
            {a.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {a.tags.map((t) => (
              <Badge key={t} className="text-white/65">
                {t}
              </Badge>
            ))}
          </div>

          <div className="mt-8 space-y-4 text-white/75 leading-8">
            <p>{a.content.intro}</p>
            <ul className="list-disc pr-6 space-y-2">
              {a.content.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <p>{a.content.outro}</p>
          </div>
        </div>
      </Card>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </Container>
  );
}
