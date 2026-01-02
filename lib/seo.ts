import { site } from "@/lib/site";
import { getBaseUrl } from "@/lib/url";

export function personJsonLd() {
  const baseUrl = getBaseUrl();
  const sameAs = Object.values(site.social).filter(Boolean).filter((v) => v.startsWith("http"));

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: baseUrl,
    jobTitle: site.person.jobTitle,
    description: site.description,
    sameAs,
    knowsAbout: site.person.knowsAbout,
    address: site.person.address,
  };
}

export function websiteJsonLd() {
  const baseUrl = getBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${site.name} | ${site.tagline}`,
    url: baseUrl,
    inLanguage: site.locale,
  };
}
