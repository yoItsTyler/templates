import { describe, expect, it } from "vitest";
import { absoluteUrl, jsonLdString, pageJsonLd, pageMetadata } from "./seo";
import { routes } from "./site";

describe("pageMetadata", () => {
  it.each(routes.map((r) => r.path))("%s has valid shape", (path) => {
    const m = pageMetadata(path);
    const title = (m.title as { absolute: string }).absolute;
    expect(title.length).toBeLessThanOrEqual(60);
    expect(m.description!.length).toBeGreaterThanOrEqual(140);
    expect(m.description!.length).toBeLessThanOrEqual(160);
    expect(m.alternates?.canonical).toBe(absoluteUrl(path));
    expect(String(m.alternates?.canonical)).toMatch(/^https:\/\/lunevista\.com(\/|$)/);
    expect(m.robots).toMatchObject({ index: true });
    expect(m.openGraph).toMatchObject({ url: absoluteUrl(path) });
    expect(m.twitter).toMatchObject({ card: "summary_large_image" });
  });
  it("has unique titles and descriptions", () => {
    expect(new Set(routes.map((r) => r.title)).size).toBe(routes.length);
    expect(new Set(routes.map((r) => r.description)).size).toBe(routes.length);
  });
});

describe("pageJsonLd", () => {
  const types = (g: ReturnType<typeof pageJsonLd>) => g["@graph"].map((n) => n["@type"]);
  it("home has no breadcrumb; inner pages do", () => {
    expect(types(pageJsonLd("/"))).not.toContain("BreadcrumbList");
    expect(types(pageJsonLd("/pricing"))).toContain("BreadcrumbList");
  });
  it("adds Service on service pages and FAQPage only with faqs", () => {
    expect(types(pageJsonLd("/services/care-plans"))).toContain("Service");
    expect(types(pageJsonLd("/pricing"))).not.toContain("FAQPage");
    expect(types(pageJsonLd("/pricing", { faqs: [{ q: "Q?", a: "A." }] }))).toContain("FAQPage");
  });
  it("escapes < so script tags cannot be closed", () => {
    const s = jsonLdString(pageJsonLd("/pricing", { faqs: [{ q: "x", a: "</script><b>" }] }));
    expect(s).not.toContain("<");
    expect(JSON.parse(s)["@graph"].at(-1).mainEntity[0].acceptedAnswer.text).toBe("</script><b>");
  });
});
