/* Checks every generated page:  node _build/check.js   (run after build.js; exit code 1 on any problem) */
const fs = require("fs"), path = require("path");
const { cfg, pathOf } = require("./seo.js");
const root = path.resolve(__dirname, "..");
const slugs = [null, ...require("./services.js").map(s => s.slug)];
const errors = [], titles = new Map(), descs = new Map();
const file = rel => path.join(root, rel === "" || rel.endsWith("/") ? rel + "index.html" : rel);
const read = rel => fs.readFileSync(file(rel), "utf8");
const one = (h, re) => [...h.matchAll(re)].map(m => m[1]);
const decode = s => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"');
const texts = h => new Map([...h.matchAll(/<([a-z0-9]+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>([\s\S]*?)<\/\1>/g)].map(m => [m[2], m[3].trim()]));
const sameOk = new Set();

for (const slug of slugs) for (const lang of ["en", "tr"]) {
  const rel = pathOf(slug, lang), h = read(rel), bad = m => errors.push(`${rel || "index.html"}: ${m}`);
  if (one(h, /<html lang="([^"]+)"/g)[0] !== lang) bad("html lang");
  const title = one(h, /<title>([^<]*)<\/title>/g), desc = one(h, /<meta name="description" content="([^"]*)"/g);
  if (title.length !== 1 || desc.length !== 1) bad("title/description sayısı");
  if (titles.has(title[0])) bad("başlık tekrar ediyor: " + titles.get(title[0])); titles.set(title[0], rel);
  if (descs.has(desc[0])) bad("açıklama tekrar ediyor: " + descs.get(desc[0])); descs.set(desc[0], rel);
  if (decode(desc[0]).length > 160) bad(`açıklama uzun (${decode(desc[0]).length})`);
  if (decode(title[0]).length > 72) bad(`başlık uzun (${decode(title[0]).length})`);
  if ((h.match(/<h1\b/g) || []).length !== 1) bad("h1 sayısı");
  if (one(h, /<link rel="canonical" href="([^"]+)"/g).join() !== cfg.base + rel) bad("canonical");
  const alt = Object.fromEntries([...h.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map(m => [m[1], m[2]]));
  if (alt.en !== cfg.base + pathOf(slug, "en") || alt.tr !== cfg.base + pathOf(slug, "tr") || alt["x-default"] !== alt.en) bad("hreflang");
  try { JSON.parse(one(h, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)[0]); } catch (e) { bad("yapısal veri: " + e.message); }

  // links, stylesheets, scripts: the target file and the #section must exist
  const tags = [...h.matchAll(/<(?:a|link|script|img)\b[^>]*>/g)].map(m => m[0]);
  for (const tag of tags) for (const u of one(tag, / (?:href|src)="([^"]*)"/g)) {
    if (/^https?:/.test(u)) { if (u.startsWith(cfg.base) && !fs.existsSync(file(u.slice(cfg.base.length)))) bad("eksik dosya " + u); continue; }
    if (u === "#") continue;                                   // placeholder links (social accounts, privacy texts)
    const [p, hash] = u.split("#");
    const target = p === "" ? file(rel) : path.resolve(path.dirname(file(rel)), p);
    const f = p.endsWith("/") ? path.join(target, "index.html") : target;
    if (!fs.existsSync(f)) { bad("kırık bağlantı " + u); continue; }
    if (hash && !new RegExp(`id="${hash}"`).test(fs.readFileSync(f, "utf8"))) bad("bölüm yok " + u);
    // a normal link must stay in the page's language
    if (tag.startsWith("<a") && !/data-lang=/.test(tag) && f.endsWith(".html") && !fs.readFileSync(f, "utf8").includes(`<html lang="${lang}"`)) bad("dil değiştiren bağlantı " + u);
  }
  for (const id of new Set(one(h, /<use href="#([^"]+)"/g))) if (!h.includes(`id="${id}"`)) bad("tanımsız ikon " + id);
  const pdf = one(h, / href="([^"]*\.pdf)"/g);
  if (!pdf.length || pdf.some(u => !u.endsWith(lang === "tr" ? "_TR.pdf" : "_EN.pdf"))) bad("katalog dili " + pdf.join(", "));

  if (lang === "tr") {
    const en = texts(read(pathOf(slug, "en")));
    for (const [k, v] of texts(h)) if (en.get(k) === v && /[a-z]{4}/.test(v)) sameOk.add(`${k}: ${v}`);
    const visible = h.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ");
    for (const w of [" the ", " and ", " your ", " with "]) if (visible.includes(w)) bad("İngilizce metin kalmış: …" + visible.slice(visible.indexOf(w) - 40, visible.indexOf(w) + 40).replace(/\s+/g, " "));
  }
}
const locs = one(fs.readFileSync(path.join(root, "sitemap.xml"), "utf8"), /<loc>([^<]+)<\/loc>/g);
if (locs.length !== slugs.length * 2 || locs.some(u => !fs.existsSync(file(u.slice(cfg.base.length))))) errors.push("sitemap.xml: adres listesi hatalı");

console.log("iki dilde aynı kalan metinler:", [...sameOk].join(" | ") || "yok");
if (errors.length) { console.error(errors.length + " sorun:\n  " + errors.join("\n  ")); process.exit(1); }
console.log(`tamam: ${slugs.length * 2} sayfa, ${locs.length} sitemap adresi`);
