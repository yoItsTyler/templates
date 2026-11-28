// Post-build SEO gate over out/. Node built-ins only. Usage: node scripts/check-seo.mjs
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const OUT = "out";
const ORIGIN = "https://lunevista.com";
const errors = [];
const err = (m) => errors.push(m);

if (!existsSync(OUT)) { console.error("out/ missing: run npm run build"); process.exit(1); }

const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk(OUT);
const pages = files.filter((f) => f.endsWith(".html") && !/(^|\/)404\.html$/.test(relative(OUT, f)) && !relative(OUT, f).startsWith("_"));
const pathOf = (f) => { const r = "/" + relative(OUT, f).replace(/\.html$/, "").replace(/\/index$/, ""); return r === "/index" ? "/" : r; };
const urlOf = (p) => ORIGIN + p;

const sm = existsSync(join(OUT, "sitemap.xml")) ? readFileSync(join(OUT, "sitemap.xml"), "utf8") : (err("sitemap.xml missing"), "");
const sitemap = new Set([...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
if (!existsSync(join(OUT, "robots.txt"))) err("robots.txt missing");

const titles = new Map(), descs = new Map(), known = new Set(pages.map(pathOf)), linked = new Set();
let verify = 0;
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

for (const f of pages) {
  const p = pathOf(f), html = readFileSync(f, "utf8"), at = `${p}:`;
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!title) err(`${at} no title`); else { if (decode(title).length > 60) err(`${at} title >60`); if (titles.has(title)) err(`${at} duplicate title with ${titles.get(title)}`); titles.set(title, p); }
  if (!desc) err(`${at} no description`); else { const n = decode(desc).length; if (n < 140 || n > 160) err(`${at} description length ${n}`); if (descs.has(desc)) err(`${at} duplicate description with ${descs.get(desc)}`); descs.set(desc, p); }
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) err(`${at} ${h1} h1 tags`);
  const canon = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  const want = urlOf(p === "/" ? "" : p);
  if (canon !== want) err(`${at} canonical ${canon} != ${want}`);
  if (!sitemap.has(want)) err(`${at} not in sitemap`);
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!ld.length) err(`${at} no JSON-LD`);
  for (const m of ld) { try { JSON.parse(m[1]); } catch { err(`${at} JSON-LD unparseable`); } }
  verify += (html.match(/\[VERIFY/g) || []).length;
  for (const m of html.matchAll(/<a [^>]*href="([^"#?]+)[^"]*"/g)) {
    let h = m[1];
    if (h.startsWith(ORIGIN)) h = h.slice(ORIGIN.length) || "/";
    if (!h.startsWith("/")) continue;
    const t = h.replace(/\/$/, "") || "/";
    if (known.has(t)) { if (t !== p) linked.add(t); }
    else if (!existsSync(join(OUT, h))) err(`${at} broken link ${h}`);
  }
}
for (const p of known) if (p !== "/" && !linked.has(p)) err(`${p}: orphan (no inbound links)`);
for (const u of sitemap) if (!known.has(u.slice(ORIGIN.length) || "/")) err(`sitemap entry without page: ${u}`);

console.log(`pages: ${pages.length}, sitemap: ${sitemap.size}, [VERIFY count: ${verify}`);
if (errors.length) { console.error(errors.map((e) => "FAIL " + e).join("\n")); process.exit(1); }
console.log("check:seo passed");
