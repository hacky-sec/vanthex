/* Generates the whole site in two languages:
     index.html (head block refreshed in place) and services/<slug>.html   English
     tr/index.html and tr/hizmetler/<slug>.html                             Turkish
     sitemap.xml
   Service text comes from _build/services.js, addresses and search texts from _build/site.config.js.
   Header, footer, icon sprite and the shared Turkish dictionary are taken from index.html,
   so changes made there flow into every service page on the next build.
   Usage (from the kurumsal-site folder):  node _build/build.js */
const fs = require("fs"), path = require("path");
const root = path.resolve(__dirname, "..");
const services = require("./services.js");
const index = fs.readFileSync(path.join(root, "index.html"), "utf8");

const between = (s, a, b, incl = true) => {
  const i = s.indexOf(a); if (i < 0) throw new Error("not found: " + a);
  const j = s.indexOf(b, i + a.length); if (j < 0) throw new Error("not found: " + b);
  return incl ? s.slice(i, j + b.length) : s.slice(i + a.length, j);
};
// Links in index.html are relative to the site root; service pages live one folder down.
// Only <a> links are rewritten; icon references (<use href="#...">) must stay local.
const relink = h => h.replace(/<a\b[^>]*>/g, tag => tag
  .replace(/href="services\//, 'href="')
  .replace(/(href|data-href-en|data-href-tr)="downloads\//g, '$1="../downloads/')
  .replace(/href="#top"/, 'href="../index.html"')
  .replace(/href="#([^"]+)"/, 'href="../index.html#$1"'));

const sprite = index.match(/<svg width="0" height="0"[\s\S]*?<\/defs>\s*<\/svg>/)[0];
const util = relink(index.slice(index.indexOf('<div class="util">'), index.indexOf("<header>")).trim());
const header = relink(between(index, "<header>", "</header>"));
const footer = relink(between(index, "<footer>", "</footer>"));
const baseTR = new Function("return " + between(index, "/*TR-START*/", "/*TR-END*/", false))();

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const BASE_L = require("./labels.js");
const seo = require("./seo.js");

const bySlug = Object.fromEntries(services.map(s => [s.slug, s]));
function related(s) {
  const same = services.filter(x => x.group === s.group);
  const i = same.indexOf(s);
  const picks = [];
  for (let k = 1; picks.length < 3 && k < same.length; k++) picks.push(same[(i + k) % same.length]);
  if (picks.length < 3) picks.push(bySlug["external-network"]);
  return picks;
}

function page(s) {
  const en = s.en, tr = s.tr, se = s.group === "se";
  const L = Object.assign({}, BASE_L, s.labels || {});   // per-service label overrides (e.g. training page)
  const T = Object.assign({}, baseTR);                 // Turkish dictionary for this page
  const k = (key, enText, trText) => { T[key] = esc(trText); return `data-i18n="${key}"`; };
  const lab = key => `<span ${k(key, L[key][0], L[key][1])}>${esc(L[key][0])}</span>`;
  const t = (key, a, b, tag = "span") => `<${tag} ${k(key, a, b)}>${esc(a)}</${tag}>`;
  const groupKey = se ? "se.title" : "pt.title";

  const scope = en.scope.map((it, i) => `
            <div class="scope-item"><span class="ic"><svg width="18" height="18"><use href="#i-check"/></svg></span><div>${t(`s.sc.${i}.t`, it[0], tr.scope[i][0], "h4")}${t(`s.sc.${i}.d`, it[1], tr.scope[i][1], "p")}</div></div>`).join("");
  const tag = i => s.ptes && s.ptes[i] ? `<span class="ptes-tag" lang="en">PTES · ${esc(s.ptes[i])}</span>` : "";
  const method = en.method.map((it, i) => `
            <li><div class="tl-head">${t(`s.m.${i}.t`, it[0], tr.method[i][0], "h4")}${tag(i)}</div>${t(`s.m.${i}.d`, it[1], tr.method[i][1], "p")}</li>`).join("");
  const ptesNote = s.ptes ? `
        <p class="ptes-note">${lab("l.ptes")} <a href="../index.html#process">${lab("l.ptesl")}</a></p>` : "";
  const find = en.find.map((it, i) => `
            <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l9.5 17h-19z"/><path d="M12 10v4M12 17.5h.01"/></svg>${t(`s.f.${i}`, it, tr.find[i])}</li>`).join("");
  const check = '<svg width="18" height="18"><use href="#i-check"/></svg>';
  const deliv = s.deliv
    ? s.deliv.map((d, i) => `
            <li>${check}${t(`s.dv.${i}`, d[0], d[1])}</li>`).join("")
    : ["d.0", "d.1", "d.2", "d.3"].map(d => `
            <li>${check}${lab(d)}</li>`).join("") + `
            <li>${check}${t("s.x", en.extra, tr.extra)}</li>`;
  const when = en.when.map((it, i) => `
            <li>${t(`s.w.${i}`, it, tr.when[i])}</li>`).join("");
  const faq = en.faq.map((it, i) => `
            <details><summary>${t(`s.q.${i}.q`, it[0], tr.faq[i][0])}</summary>${t(`s.q.${i}.a`, it[1], tr.faq[i][1], "p")}</details>`).join("") + (s.noRetest ? "" : `
            <details><summary>${lab("l.fq.q")}</summary><p ${k("l.fq.a", L["l.fq.a"][0], L["l.fq.a"][1])}>${esc(L["l.fq.a"][0])}</p></details>`);
  const rel = related(s).map((r, i) => `
          <a class="card${r.group === "se" ? " teal" : ""}" href="${r.slug}.html">
            <span class="ic ${r.group === "se" ? "teal" : "blue"}"><svg width="20" height="20"><use href="#${r.icon}"/></svg></span>
            ${t(`r.${i}.t`, r.en.title, r.tr.title, "h4")}
            ${t(`r.${i}.d`, r.en.short, r.tr.short, "p")}
            <span class="more"><span data-i18n="more">Learn more</span><svg width="14" height="14"><use href="#i-arrow"/></svg></span>
          </a>`).join("");


  const body = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<!--SEO-START--><!--SEO-END-->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="icon" type="image/svg+xml" href="../assets/favicon.svg">
<link rel="stylesheet" href="../assets/site.css">
</head>
<!-- Generated by _build/build.js from _build/services.js. Edit the source and rebuild instead of editing this file. -->
<body class="${se ? "se-page" : "pt-page"}">
${sprite}

${util}

${header}

<main id="top">
  <div class="page-hero">
    <canvas id="net" aria-hidden="true"></canvas>
    <div class="wrap page-hero-in">
      <nav class="crumbs" aria-label="Breadcrumb">
        <a href="../index.html">${lab("l.home")}</a><span class="sep">/</span>
        <a href="../index.html#services">${lab("l.services")}</a><span class="sep">/</span>
        ${t("s.title", en.title, tr.title)}
      </nav>
      <div class="ph-top">
        <span class="ph-icon${se ? " se" : ""}"><svg width="26" height="26"><use href="#${s.icon}"/></svg></span>
        <span class="eyebrow"><span class="dot"></span><span data-i18n="${groupKey}">${se ? "Social Engineering &amp; Awareness" : "Penetration Testing"}</span></span>
      </div>
      <h1 data-i18n="s.title">${esc(en.title)}</h1>
      <p class="lead" ${k("s.lead", en.lead, tr.lead)}>${esc(en.lead)}</p>
      <div class="cta-row">
        <a href="../index.html#contact" class="btn btn-primary"><span data-i18n="nav.cta">Request a Quote</span><svg width="18" height="18"><use href="#i-arrow"/></svg></a>
        <a href="#scope" class="btn btn-glass">${lab("l.scope")}</a>
      </div>
    </div>
  </div>

  <div class="wrap svc-layout">
    <article>
      <div class="blk" id="scope">
        <h2>${lab("l.scope")}</h2>
        <div class="scope-grid">${scope}
        </div>
      </div>
      <div class="blk" id="method">
        <h2>${lab("l.method")}</h2>${ptesNote}
        <ol class="timeline">${method}
        </ol>
      </div>
      <div class="blk" id="findings">
        <h2>${lab("l.find")}</h2>
        <p style="margin:-10px 0 18px;color:var(--muted)">${lab("l.findnote")}</p>
        <ul class="find-list">${find}
        </ul>
      </div>
      <div class="blk" id="deliverables">
        <h2>${lab("l.deliv")}</h2>
        <ul class="check-list">${deliv}
        </ul>
      </div>
      <div class="blk" id="when">
        <h2>${lab("l.when")}</h2>
        <ul class="when-list">${when}
        </ul>
      </div>
      <div class="blk faq" id="faq">
        <h2>${lab("l.faq")}</h2>${faq}
      </div>
    </article>

    <aside class="svc-side">
      <div class="facts">
        <h3>${lab("l.glance")}</h3>
        <dl>
          <div><dt>${lab("l.mode")}</dt><dd ${k("s.mode", en.mode, tr.mode)}>${esc(en.mode)}</dd></div>
          <div><dt>${lab("l.appr")}</dt><dd ${k("s.appr", en.appr, tr.appr)}>${esc(en.appr)}</dd></div>
          <div><dt>${lab("l.std")}</dt><dd ${k("s.std", en.std, tr.std)}>${esc(en.std)}</dd></div>
        </dl>
        <a href="../index.html#contact" class="btn btn-primary"><span data-i18n="nav.cta">Request a Quote</span><svg width="18" height="18"><use href="#i-arrow"/></svg></a>
        <p class="side-note">${lab("l.side")}</p>
      </div>
      <nav class="toc" aria-label="On this page">
        <h3 style="margin:0 0 6px;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)">${lab("l.onpage")}</h3>
        <a href="#scope">${lab("l.scope")}</a>
        <a href="#method">${lab("l.method")}</a>
        <a href="#findings">${lab("l.find")}</a>
        <a href="#deliverables">${lab("l.deliv")}</a>
        <a href="#when">${lab("l.when")}</a>
        <a href="#faq">${lab("l.faq")}</a>
      </nav>
    </aside>
  </div>

  <div class="wrap related">
    <h2 style="margin:0 0 22px">${lab("l.rel")}</h2>
    <div class="cards">${rel}
    </div>
  </div>

  <div class="wrap" style="padding-top:80px;padding-bottom:96px">
    <div class="band">
      <div style="position:relative;z-index:1">
        <h3 data-i18n="band.t">Not sure where to start?</h3>
        <p data-i18n="band.d">Book a free scoping call and we'll help you choose the right assessment for your risk and budget.</p>
      </div>
      <a href="../index.html#contact" class="btn btn-primary"><span data-i18n="band.cta">Book a scoping call</span><svg width="18" height="18"><use href="#i-arrow"/></svg></a>
    </div>
  </div>
</main>

${footer}

<script src="../assets/app.js"></script>
</body>
</html>
`;
  return { html: body, T };
}

const write = (rel, text) => {
  const f = path.join(root, rel.endsWith("/") || rel === "" ? rel + "index.html" : rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, text);
  console.log(path.relative(root, f).split(path.sep).join("/"));
};
const publish = (slug, html, T, s) => {
  write(seo.pathOf(slug, "en"), seo.finish(html, slug, "en", s));
  write(seo.pathOf(slug, "tr"), seo.toTurkish(html, slug, T, s));
};
publish(null, index, baseTR);
for (const s of services) { const p = page(s); publish(s.slug, p.html, p.T, s); }
write("sitemap.xml", seo.sitemap(services.map(s => s.slug)));
write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${seo.cfg.base}sitemap.xml\n`);
