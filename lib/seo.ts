import type { Metadata } from "next";
import { SITE_NAME, SITE_URL, getRoute, trail } from "./site";

export interface FaqItem {
  q: string;
  a: string;
}

export const OG_IMAGE = { url: `${SITE_URL}/og.png`, width: 1200, height: 630, alt: `${SITE_NAME}: custom software and SaaS development` };

export const ORG_ID = `${SITE_URL}/#organization`;
export const SITE_ID = `${SITE_URL}/#website`;

/** Absolute URL for a registered path; home is the bare origin (Next strips the trailing slash from canonicals). */
export const absoluteUrl = (path: string): string => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

export function pageMetadata(path: string): Metadata {
  const { title, description } = getRoute(path);
  const url = absoluteUrl(path);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: { type: "website", siteName: SITE_NAME, title, description, url, locale: "en_US", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

/** Serialise JSON-LD for a <script> tag; escapes "<" so content can never close the tag. */
export const jsonLdString = (data: unknown): string => JSON.stringify(data).replace(/</g, "\\u003c");

const organization = {
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORG_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  description: "Louisville, Kentucky software studio building custom SaaS products and business software for US companies.",
  address: { "@type": "PostalAddress", addressLocality: "Louisville", addressRegion: "KY", addressCountry: "US" },
  areaServed: { "@type": "Country", name: "United States" },
  founder: [{ "@type": "Person", name: "Tyler Samuelson" }], // Quinn Fessler omitted until [VERIFY: is Quinn still a co-founder]
};

const website = { "@type": "WebSite", "@id": SITE_ID, url: `${SITE_URL}/`, name: SITE_NAME, publisher: { "@id": ORG_ID } };

export function pageJsonLd(path: string, opts: { faqs?: FaqItem[] } = {}) {
  const r = getRoute(path);
  const url = absoluteUrl(path);
  const graph: Record<string, unknown>[] = [
    organization,
    website,
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: r.title, description: r.description, isPartOf: { "@id": SITE_ID }, about: { "@id": ORG_ID } },
  ];
  if (path !== "/") {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: trail(path).map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.label, item: absoluteUrl(t.path) })),
    });
  }
  if (r.service) {
    graph.push({ "@type": "Service", "@id": `${url}#service`, name: r.h1, description: r.description, url, provider: { "@id": ORG_ID }, areaServed: { "@type": "Country", name: "United States" } });
  }
  if (opts.faqs?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: opts.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
